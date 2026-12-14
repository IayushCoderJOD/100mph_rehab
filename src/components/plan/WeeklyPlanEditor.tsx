import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import {
  MAX_NOTES_PER_DAY,
  PlanDraft,
  addExercises,
  addNote,
  applyRoutine,
  clearDay,
  copyDay,
  dayHasWork,
  hasRestText,
  moveLine,
  removeLine,
  removeNote,
  resolveLines,
  setNoteCell,
  setPrescription,
  setRestText,
  trainingDayCount,
} from '@/admin/planDraft';
import { DayOfWeek, Exercise, Routine, WEEK_DAYS, nameFromExerciseId } from '@/data';
import { isPublished } from '@/exercises';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Text } from '../ui/Text';
import { ExercisePicker } from './ExercisePicker';
import { NotesEditor } from './NotesEditor';
import { RestDayEditor } from './RestDayEditor';

type WeeklyPlanEditorProps = {
  draft: PlanDraft;
  onChange: (next: PlanDraft) => void;
  exercises: Exercise[];
  routines: Routine[];
};

type Sheet = null | 'add' | 'routine' | 'copy';

/**
 * The coach's week builder: pick a day, put exercises on it, say how much of
 * each, add notes for work with no video, or write what a rest day says.
 * Purely controlled — the screen owns the draft and the save button, so the
 * same editor serves account creation and a later edit without knowing which
 * it is in.
 */
export function WeeklyPlanEditor({ draft, onChange, exercises, routines }: WeeklyPlanEditorProps) {
  const { theme } = useTheme();
  const { t, localize, fonts } = useI18n();
  const [day, setDay] = useState<DayOfWeek>(WEEK_DAYS[0]);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [copyTargets, setCopyTargets] = useState<DayOfWeek[]>([]);
  const dayName = t.days.long[day];

  const lines = useMemo(() => resolveLines(draft.days[day], exercises), [draft, day, exercises]);
  const notes = draft.notes[day];
  // An added row hides the rest box at once, before anything is typed into it.
  const isRest = lines.length === 0 && notes.length === 0;
  // Every movement resolves a line already on the week; only filmed, visible
  // ones can be added.
  const publishable = useMemo(() => exercises.filter(isPublished), [exercises]);
  // A routine is a starting point, not a promise: a movement an admin has
  // since hidden is left out of it rather than put back on someone's week.
  const usableRoutines = useMemo(() => {
    const ids = new Set(publishable.map((exercise) => exercise.id));
    return routines
      .map((routine) => ({ ...routine, exercises: routine.exercises.filter((line) => ids.has(line.exercise_id)) }))
      .filter((routine) => routine.exercises.length > 0);
  }, [routines, publishable]);
  const trainingDays = trainingDayCount(draft);

  return (
    <View style={styles.wrap}>
      {/* ---- The week: one tab per day, a count where there is work ---- */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -theme.spacing(5) }}
        contentContainerStyle={[styles.days, { paddingHorizontal: theme.spacing(5) }]}
      >
        {WEEK_DAYS.map((d) => {
          const active = d === day;
          const count = draft.days[d].length + draft.notes[d].length;
          const hasGone = draft.days[d].some((line) => line.gone);
          return (
            <Pressable
              key={d}
              onPress={() => setDay(d)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={t.weekEditor.dayA11y(
                t.days.long[d],
                count === 0 && hasRestText(draft, d)
                  ? draft.rest[d].title.trim() || t.weekEditor.restDay
                  : t.common.dayContents(draft.days[d].length, draft.notes[d].length)
              )}
              style={({ pressed }) => [
                styles.dayTab,
                {
                  backgroundColor: active ? theme.colors.accentSoft : theme.colors.surface,
                  borderColor: active ? theme.colors.accentBorder : theme.colors.border,
                  borderRadius: theme.radius.md,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Text variant="caption" color={active ? 'accentText' : 'textSecondary'}>
                {t.days.short[d]}
              </Text>
              {count === 0 && hasRestText(draft, d) ? (
                // A rest day with its own words, e.g. a follow-up day.
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={18}
                  color={theme.colors.textMuted}
                  style={styles.restMark}
                />
              ) : (
                <Text variant="bodyStrong" color={hasGone ? 'danger' : count === 0 ? 'textMuted' : 'textPrimary'}>
                  {count === 0 ? '—' : count}
                </Text>
              )}
            </Pressable>
          );
        })}
      </ScrollView>

      <Text variant="caption" color="textSecondary" style={styles.weekNote}>
        {trainingDays === 0 ? t.weekEditor.noDays : t.common.daySplit(trainingDays)}
      </Text>

      {/* ---- The selected day ---- */}
      <View style={styles.dayHead}>
        <Text variant="heading" style={styles.dayTitle}>
          {dayName}
        </Text>
        {!isRest ? (
          <Pressable onPress={() => onChange(clearDay(draft, day))} hitSlop={8} accessibilityRole="button">
            <Text variant="caption" color="textSecondary">
              {t.weekEditor.makeRest}
            </Text>
          </Pressable>
        ) : null}
      </View>

      {isRest ? (
        <Card variant="alt" style={styles.rest}>
          <Ionicons name="moon-outline" size={22} color={theme.colors.textMuted} />
          <Text variant="bodyStrong" align="center" style={styles.restTitle}>
            {t.weekEditor.restDay}
          </Text>
          <Text variant="caption" color="textSecondary" align="center">
            {t.weekEditor.restNote(dayName)}
          </Text>
          <View style={[styles.restRule, { backgroundColor: theme.colors.border }]} />
          <RestDayEditor value={draft.rest[day]} onChange={(text) => onChange(setRestText(draft, day, text))} />
        </Card>
      ) : lines.length === 0 ? null : (
        <View style={styles.lines}>
          {lines.map(({ line, exercise: stored }, index) => {
            const exercise = stored ? localize.exercise(stored) : null;
            return (
              <View
                key={`${line.exercise_id}-${index}`}
                style={[
                  styles.line,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: line.gone
                      ? theme.colors.danger
                      : line.prescription.trim()
                        ? theme.colors.border
                        : theme.colors.accentBorder,
                    borderRadius: theme.radius.md,
                  },
                ]}
              >
                <View style={styles.lineTop}>
                  <View
                    style={[
                      styles.position,
                      { borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceAlt },
                    ]}
                  >
                    <Text variant="caption" color="textSecondary">
                      {index + 1}
                    </Text>
                  </View>
                  <View style={styles.lineBody}>
                    <Text variant="bodyStrong" color={line.gone ? 'danger' : 'textPrimary'} numberOfLines={1}>
                      {line.gone ? nameFromExerciseId(line.exercise_id) : (exercise?.name ?? t.weekEditor.unknown)}
                    </Text>
                    <Text variant="caption" color="textSecondary" numberOfLines={line.gone ? 2 : 1}>
                      {line.gone ? t.weekEditor.goneNote : (exercise?.focus ?? line.exercise_id)}
                    </Text>
                  </View>
                  <View style={styles.lineActions}>
                    <Pressable
                      onPress={() => onChange(moveLine(draft, day, index, -1))}
                      disabled={index === 0}
                      hitSlop={6}
                      accessibilityRole="button"
                      accessibilityLabel={t.weekEditor.moveUp}
                      style={{ opacity: index === 0 ? 0.3 : 1 }}
                    >
                      <Ionicons name="chevron-up" size={18} color={theme.colors.textSecondary} />
                    </Pressable>
                    <Pressable
                      onPress={() => onChange(moveLine(draft, day, index, 1))}
                      disabled={index === lines.length - 1}
                      hitSlop={6}
                      accessibilityRole="button"
                      accessibilityLabel={t.weekEditor.moveDown}
                      style={{ opacity: index === lines.length - 1 ? 0.3 : 1 }}
                    >
                      <Ionicons name="chevron-down" size={18} color={theme.colors.textSecondary} />
                    </Pressable>
                    <Pressable
                      onPress={() => onChange(removeLine(draft, day, index))}
                      hitSlop={6}
                      accessibilityRole="button"
                      accessibilityLabel={t.weekEditor.remove}
                    >
                      <Ionicons name="close-circle-outline" size={20} color={theme.colors.textMuted} />
                    </Pressable>
                  </View>
                </View>

                <View
                  style={[
                    styles.prescription,
                    {
                      backgroundColor: theme.colors.inputBackground,
                      borderColor: theme.colors.border,
                      borderRadius: theme.radius.sm,
                    },
                  ]}
                >
                  <TextInput
                    value={line.prescription}
                    onChangeText={(text) => onChange(setPrescription(draft, day, index, text))}
                    placeholder={t.weekEditor.prescriptionPlaceholder}
                    placeholderTextColor={theme.colors.textMuted}
                    style={[styles.prescriptionInput, { color: theme.colors.textPrimary, fontFamily: fonts.medium }]}
                    maxLength={200}
                  />
                </View>
              </View>
            );
          })}
        </View>
      )}

      <View style={styles.actions}>
        <Button label={t.weekEditor.add} onPress={() => setSheet('add')} />
        <View style={styles.secondaryActions}>
          <Button
            label={t.weekEditor.fromRoutine}
            variant="secondary"
            onPress={() => setSheet('routine')}
            style={styles.half}
          />
          <Button
            label={t.weekEditor.copy}
            variant="secondary"
            disabled={isRest && !hasRestText(draft, day)}
            onPress={() => {
              setCopyTargets([]);
              setSheet('copy');
            }}
            style={styles.half}
          />
        </View>
      </View>

      <ExercisePicker
        visible={sheet === 'add'}
        exercises={publishable}
        lockedIds={draft.days[day].map((line) => line.exercise_id)}
        title={t.weekEditor.addTo(dayName)}
        onClose={() => setSheet(null)}
        onConfirm={(ids) => {
          onChange(addExercises(draft, day, ids, routines, exercises));
          setSheet(null);
        }}
      />

      {/* ---- Routine sheet: a starting point for the day ---- */}
      {sheet === 'routine' ? (
        <Card style={styles.sheet}>
          <View style={styles.sheetHead}>
            <Text variant="heading">{t.weekEditor.startFrom(dayName)}</Text>
            <Pressable onPress={() => setSheet(null)} hitSlop={10} accessibilityRole="button">
              <Ionicons name="close" size={22} color={theme.colors.textSecondary} />
            </Pressable>
          </View>
          <Text variant="caption" color="textSecondary" style={styles.sheetNote}>
            {t.weekEditor.routineNote}
          </Text>
          <View style={styles.routines}>
            {usableRoutines.map((routine) => (
              <Pressable
                key={routine.id}
                onPress={() => {
                  onChange(applyRoutine(draft, day, routine));
                  setSheet(null);
                }}
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.routine,
                  {
                    backgroundColor: theme.colors.surfaceAlt,
                    borderColor: theme.colors.border,
                    borderRadius: theme.radius.md,
                    opacity: pressed ? 0.85 : 1,
                  },
                ]}
              >
                <Ionicons
                  name={routine.icon as keyof typeof Ionicons.glyphMap}
                  size={20}
                  color={theme.colors.accent}
                />
                <View style={styles.routineBody}>
                  <Text variant="bodyStrong">{localize.routine(routine).name}</Text>
                  <Text variant="caption" color="textSecondary" numberOfLines={2}>
                    {localize.routine(routine).description}
                  </Text>
                  <Text variant="caption" color="textMuted">
                    {t.weekEditor.routineMeta(routine.exercises.length, routine.approx_duration_min)}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </Card>
      ) : null}

      {/* ---- Copy sheet: the same day elsewhere in the week ---- */}
      {sheet === 'copy' ? (
        <Card style={styles.sheet}>
          <View style={styles.sheetHead}>
            <Text variant="heading">{t.weekEditor.copyTitle(dayName)}</Text>
            <Pressable onPress={() => setSheet(null)} hitSlop={10} accessibilityRole="button">
              <Ionicons name="close" size={22} color={theme.colors.textSecondary} />
            </Pressable>
          </View>
          <View style={styles.copyDays}>
            {WEEK_DAYS.filter((d) => d !== day).map((d) => {
              const on = copyTargets.includes(d);
              return (
                <Pressable
                  key={d}
                  onPress={() =>
                    setCopyTargets((prev) => (on ? prev.filter((x) => x !== d) : [...prev, d]))
                  }
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: on }}
                  style={[
                    styles.copyDay,
                    {
                      backgroundColor: on ? theme.colors.accentSoft : theme.colors.surfaceAlt,
                      borderColor: on ? theme.colors.accentBorder : theme.colors.border,
                      borderRadius: theme.radius.pill,
                    },
                  ]}
                >
                  <Text variant="caption" color={on ? 'accentText' : 'textSecondary'}>
                    {t.days.short[d]}
                    {dayHasWork(draft, d) || hasRestText(draft, d) ? ' •' : ''}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <Text variant="caption" color="textMuted" style={styles.sheetNote}>
            {t.weekEditor.copyNote}
          </Text>
          <Button
            label={copyTargets.length === 0 ? t.weekEditor.chooseDays : t.weekEditor.copyTo(copyTargets.length)}
            disabled={copyTargets.length === 0}
            onPress={() => {
              onChange(copyDay(draft, day, copyTargets));
              setSheet(null);
            }}
            style={styles.sheetAction}
          />
        </Card>
      ) : null}

      {/* ---- Notes: work with no video, a row each ---- */}
      <NotesEditor
        rows={notes}
        onChangeCell={(index, column, value) => onChange(setNoteCell(draft, day, index, column, value))}
        onRemove={(index) => onChange(removeNote(draft, day, index))}
        onAdd={() => onChange(addNote(draft, day))}
        canAdd={notes.length < MAX_NOTES_PER_DAY}
        maxRows={MAX_NOTES_PER_DAY}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 0 },
  days: { gap: 8, paddingVertical: 2 },
  dayTab: { width: 54, alignItems: 'center', gap: 4, borderWidth: 1, paddingVertical: 10 },
  weekNote: { marginTop: 12 },
  dayHead: { flexDirection: 'row', alignItems: 'center', marginTop: 24, marginBottom: 12, gap: 12 },
  dayTitle: { flex: 1 },
  rest: { alignItems: 'center', paddingVertical: 28, gap: 6 },
  restTitle: { marginTop: 4 },
  restRule: { alignSelf: 'stretch', height: 1, marginTop: 14, marginBottom: 10 },
  restMark: { height: 22, lineHeight: 22 },
  lines: { gap: 10 },
  line: { borderWidth: 1, padding: 12, gap: 10 },
  lineTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  position: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lineBody: { flex: 1, gap: 2 },
  lineActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  prescription: { borderWidth: 1, paddingHorizontal: 12, height: 44, justifyContent: 'center' },
  prescriptionInput: { fontSize: 14, height: '100%' },
  actions: { marginTop: 16, gap: 10 },
  secondaryActions: { flexDirection: 'row', gap: 10 },
  half: { flex: 1 },
  sheet: { marginTop: 16 },
  sheetHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sheetNote: { marginTop: 6 },
  routines: { gap: 10, marginTop: 14 },
  routine: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, borderWidth: 1, padding: 14 },
  routineBody: { flex: 1, gap: 3 },
  copyDays: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  copyDay: { borderWidth: 1, paddingHorizontal: 14, paddingVertical: 8 },
  sheetAction: { marginTop: 14 },
});
