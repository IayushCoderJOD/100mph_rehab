import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { IconButton } from '@/components/common';
import { ExerciseRow, NotesTable } from '@/components/session';
import { Button, Screen, SegmentedControl, Text } from '@/components/ui';
import { formatShortDate } from '@/data';
import { useI18n } from '@/i18n';
import { useDismiss } from '@/navigation/useDismiss';
import { LOG_WINDOW_DAYS, usePlan } from '@/plan/PlanProvider';
import { useTheme } from '@/theme';

type Mode = 'guided' | 'log';

export default function SessionScreen() {
  const router = useRouter();
  const dismiss = useDismiss();
  const { theme } = useTheme();
  const { t, localize } = useI18n();
  const { todayIso, dayFor, canLog, logSession, unlogSession } = usePlan();
  const { date } = useLocalSearchParams<{ date?: string }>();

  // No date param means today, so the home screen's primary action is unchanged.
  const targetIso = date ?? todayIso;
  const day = dayFor(targetIso);
  const plan = day.plan;
  const notes = day.notes;

  const isToday = targetIso === todayIso;
  const isFuture = targetIso > todayIso;
  const alreadyDone = day.status === 'completed';
  // A past day inside the window can still be logged — people forget, and a
  // session that happened should count. Only the future is read-only.
  const loggable = canLog(targetIso) && !alreadyDone;
  // A tick made by mistake can be taken back inside the same window.
  const undoable = alreadyDone && canLog(targetIso);

  const [mode, setMode] = useState<Mode>('guided');
  const [running, setRunning] = useState(false);
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const finish = async () => {
    if (saving) return;
    setSaving(true);
    setError(null);
    const result = await logSession({
      date: targetIso,
      completedExerciseIds: running ? doneIds : [],
      source: running ? 'guided' : 'logged',
    });
    setSaving(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    dismiss();
  };

  const undo = async () => {
    if (saving) return;
    setSaving(true);
    setError(null);
    const result = await unlogSession(targetIso);
    setSaving(false);
    if (!result.ok) setError(result.error);
  };

  const toggle = (id: string) =>
    setDoneIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const dayName = t.days.long[day.day_of_week];
  const dayLabel = `${dayName} · ${formatShortDate(targetIso)}`;

  // Carry the date into the guide so the prescription shown is the one this
  // day asks for, not whatever today happens to prescribe.
  const openGuide = (exerciseId: string) =>
    router.push(isToday ? `/exercise/${exerciseId}` : `/exercise/${exerciseId}?date=${targetIso}`);

  if (plan.length === 0 && notes.length === 0) {
    return (
      <Screen>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text variant="label" color="textSecondary" style={styles.kicker}>
              {dayLabel}
            </Text>
          </View>
          <IconButton name="close" variant="plain" onPress={dismiss} />
        </View>
        <View style={styles.empty}>
          <Text variant="title" align="center">
            {day.rest_text?.title || (isToday ? t.session.nothingToday : t.session.restDay)}
          </Text>
          <Text variant="subtitle" color="textSecondary" align="center" style={styles.emptyNote}>
            {day.rest_text?.message || t.session.restNote}
          </Text>
        </View>
      </Screen>
    );
  }

  const completedCount = doneIds.length;
  const progress = completedCount / plan.length;

  const kicker = running ? t.session.inProgress : isToday ? t.session.todaysSession : dayLabel;
  const title = t.session.title(dayName);

  const readOnlyNote = alreadyDone
    ? t.session.completedNote
    : isFuture
      ? t.session.futureNote
      : t.session.tooOldNote(LOG_WINDOW_DAYS);

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text variant="label" color="textSecondary" style={styles.kicker}>
            {kicker}
          </Text>
          <Text variant="title">{title}</Text>
        </View>
        <IconButton name="close" variant="plain" onPress={dismiss} />
      </View>

      {running ? (
        <View style={styles.progressBlock}>
          <View style={[styles.track, { backgroundColor: theme.colors.surfaceAlt }]}>
            <View
              style={[
                styles.fill,
                { width: `${Math.round(progress * 100)}%`, backgroundColor: theme.colors.accent },
              ]}
            />
          </View>
          <Text variant="caption" color="textSecondary" style={styles.meta}>
            {t.session.progress(completedCount, plan.length)}
          </Text>
        </View>
      ) : (
        <Text variant="caption" color="textSecondary" style={styles.meta}>
          {t.common.dayContents(plan.length, notes.length)}
          {!isToday && loggable ? t.session.notLogged : ''}
        </Text>
      )}

      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {plan.map(({ exercise, prescription }, index) => (
          <ExerciseRow
            key={exercise.id}
            position={index + 1}
            name={localize.exercise(exercise).name}
            prescription={localize.prescription(prescription)}
            done={doneIds.includes(exercise.id)}
            onToggle={running ? () => toggle(exercise.id) : undefined}
            onGuide={() => openGuide(exercise.id)}
          />
        ))}
        {notes.length > 0 ? (
          <View style={[styles.notes, plan.length > 0 && styles.notesAfterList]}>
            <Text variant="label" color="textSecondary" style={styles.kicker}>
              {t.notes.title}
            </Text>
            <NotesTable rows={notes} />
          </View>
        ) : null}
      </ScrollView>

      <View style={[styles.footer, { borderTopColor: theme.colors.border }]}>
        {error ? (
          <Text variant="caption" color="danger" align="center">
            {error}
          </Text>
        ) : null}

        {!loggable ? (
          <>
            <Text variant="caption" color="textMuted" align="center" style={styles.modeNote}>
              {readOnlyNote}
            </Text>
            {undoable ? (
              <Button label={t.session.undo} variant="ghost" loading={saving} onPress={() => void undo()} />
            ) : null}
          </>
        ) : running ? (
          <Button
            label={completedCount === plan.length ? t.session.finish : t.session.finishEarly}
            variant={completedCount === plan.length ? 'primary' : 'secondary'}
            loading={saving}
            onPress={() => void finish()}
          />
        ) : plan.length === 0 ? (
          // Only notes: nothing to tick off one by one, so no guided mode.
          <>
            <Text variant="caption" color="textMuted" align="center" style={styles.modeNote}>
              {isToday ? t.session.logTodayNote : t.session.logPastNote(dayName)}
            </Text>
            <Button
              label={isToday ? t.session.logComplete : t.session.logDayComplete(dayName)}
              loading={saving}
              onPress={() => void finish()}
            />
          </>
        ) : (
          <>
            <SegmentedControl<Mode>
              segments={[
                { label: t.session.guided, value: 'guided' },
                { label: t.session.logOnly, value: 'log' },
              ]}
              value={mode}
              onChange={setMode}
            />
            <Text variant="caption" color="textMuted" align="center" style={styles.modeNote}>
              {mode === 'guided'
                ? t.session.guidedNote
                : isToday
                  ? t.session.logTodayNote
                  : t.session.logPastNote(dayName)}
            </Text>
            <Button
              label={
                mode === 'guided'
                  ? t.session.startWorkout
                  : isToday
                    ? t.session.logComplete
                    : t.session.logDayComplete(dayName)
              }
              loading={saving && mode === 'log'}
              onPress={mode === 'guided' ? () => setRunning(true) : () => void finish()}
            />
          </>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 12 },
  headerText: { flex: 1, gap: 2 },
  kicker: { textTransform: 'uppercase', letterSpacing: 1.2 },
  meta: { marginTop: 10 },
  progressBlock: { marginTop: 16, gap: 8 },
  track: { height: 4, borderRadius: 2, overflow: 'hidden' },
  fill: { height: 4, borderRadius: 2 },
  list: { flex: 1, marginTop: 20 },
  listContent: { gap: 10, paddingBottom: 20 },
  footer: { borderTopWidth: 1, paddingTop: 18, gap: 14 },
  modeNote: { paddingHorizontal: 12 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  emptyNote: { paddingHorizontal: 24 },
  notes: { gap: 10 },
  notesAfterList: { marginTop: 10 },
});
