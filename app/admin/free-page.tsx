import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { RequirePermission } from '@/access';
import { ApiError, FreePageSettings, adminApi, messageFor } from '@/api';
import { IconButton, PageHeader } from '@/components/common';
import { SwitchRow, TextField } from '@/components/form';
import { ExercisePicker } from '@/components/plan';
import { Button, Card, Loader, Screen, Text } from '@/components/ui';
import { isPublished, useExerciseLibrary } from '@/exercises';
import { useI18n } from '@/i18n';
import { useDismiss } from '@/navigation/useDismiss';
import { useTheme } from '@/theme';

type Form = { published: boolean; title: string; intro: string; exerciseIds: string[] };

function formFrom(settings: FreePageSettings): Form {
  return {
    published: settings.published,
    title: settings.title ?? '',
    intro: settings.intro ?? '',
    exerciseIds: settings.exercise_ids,
  };
}

/** Names the page visitors see without an account, picks what is on it, and turns it on. */
function FreePageEditor() {
  const router = useRouter();
  const { theme } = useTheme();
  const { t, localize } = useI18n();
  const dismiss = useDismiss('/(tabs)/settings');
  const library = useExerciseLibrary();
  const copy = t.freePageEditor;

  const [saved, setSaved] = useState<Form | null>(null);
  const [form, setForm] = useState<Form | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [picking, setPicking] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoadError(null);
    try {
      const loaded = formFrom(await adminApi.freePage());
      setSaved(loaded);
      setForm(loaded);
    } catch (err) {
      setLoadError(err instanceof ApiError && err.status === 404 ? copy.olderApi : messageFor(err));
    }
  }, [copy.olderApi]);

  useEffect(() => {
    void load();
    // Once, on opening. Switching language must not throw away what is typed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!form || !saved) {
    return (
      <Screen scroll>
        <PageHeader title={copy.title} subtitle={copy.subtitle} onBack={dismiss} />
        {loadError ? (
          <Card style={styles.section}>
            <Text variant="caption" color="textSecondary" align="center">
              {loadError}
            </Text>
            <Button label={t.common.tryAgain} variant="secondary" onPress={() => void load()} style={styles.retry} />
          </Card>
        ) : (
          <Loader />
        )}
      </Screen>
    );
  }

  const change = (patch: Partial<Form>) => {
    setNotice(null);
    setForm((current) => (current ? { ...current, ...patch } : current));
  };

  const move = (index: number, by: number) => {
    const next = [...form.exerciseIds];
    [next[index], next[index + by]] = [next[index + by], next[index]];
    change({ exerciseIds: next });
  };

  const dirty = JSON.stringify(form) !== JSON.stringify(saved);
  const hasWatchable = form.exerciseIds.some((id) => {
    const exercise = library.find(id);
    return !!exercise && isPublished(exercise);
  });
  const problems: string[] = [];
  if (form.published && !form.title.trim()) problems.push(copy.needName);
  if (form.published && !library.loading && !hasWatchable) problems.push(copy.needExercise);

  const save = async () => {
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const next = formFrom(
        await adminApi.saveFreePage({
          published: form.published,
          title: form.title.trim() || null,
          intro: form.intro.trim() || null,
          exercise_ids: form.exerciseIds,
        })
      );
      setSaved(next);
      setForm(next);
      setNotice(next.published ? copy.savedOn : copy.savedOff);
    } catch (err) {
      setError(messageFor(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen scroll keyboardAvoiding>
      <PageHeader title={copy.title} subtitle={copy.subtitle} onBack={dismiss} />

      <Card style={styles.section}>
        <SwitchRow
          title={copy.show}
          caption={form.published ? copy.showOn : copy.showOff}
          value={form.published}
          onValueChange={(published) => change({ published })}
          disabled={saving}
        />
      </Card>

      <View style={styles.form}>
        <TextField
          label={copy.name}
          value={form.title}
          onChangeText={(title) => change({ title })}
          placeholder={copy.namePlaceholder}
          // It is also the label of the button on sign-in, so it has to fit a phone.
          maxLength={30}
          autoCapitalize="words"
        />
        <TextField
          label={copy.intro}
          value={form.intro}
          onChangeText={(intro) => change({ intro })}
          placeholder={copy.introPlaceholder}
          maxLength={300}
          autoCapitalize="sentences"
          multiline
          minHeight={80}
        />
      </View>

      <Text variant="heading" style={styles.heading}>
        {copy.exercises(form.exerciseIds.length)}
      </Text>
      {form.exerciseIds.length === 0 ? (
        <Text variant="caption" color="textSecondary" style={styles.none}>
          {copy.none}
        </Text>
      ) : null}
      <View style={styles.list}>
        {form.exerciseIds.map((id, index) => {
          const stored = library.find(id);
          const name = stored ? localize.exercise(stored).name : id;
          const shown = !!stored && isPublished(stored);
          return (
            <View
              key={id}
              style={[
                styles.row,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border,
                  borderRadius: theme.radius.md,
                },
              ]}
            >
              <View style={styles.rowBody}>
                <Text variant="bodyStrong" numberOfLines={1}>
                  {name}
                </Text>
                {shown || library.loading ? null : (
                  <Text variant="caption" color="danger">
                    {copy.notShown}
                  </Text>
                )}
              </View>
              <IconButton
                name="arrow-up"
                variant="plain"
                size={18}
                disabled={index === 0}
                accessibilityLabel={copy.moveUp(name)}
                onPress={() => move(index, -1)}
              />
              <IconButton
                name="arrow-down"
                variant="plain"
                size={18}
                disabled={index === form.exerciseIds.length - 1}
                accessibilityLabel={copy.moveDown(name)}
                onPress={() => move(index, 1)}
              />
              <IconButton
                name="close"
                variant="plain"
                size={18}
                accessibilityLabel={copy.remove(name)}
                onPress={() => change({ exerciseIds: form.exerciseIds.filter((other) => other !== id) })}
              />
            </View>
          );
        })}
      </View>
      <Button label={copy.add} variant="secondary" onPress={() => setPicking(true)} style={styles.add} />

      <View style={styles.messages}>
        {problems.map((problem) => (
          <Text key={problem} variant="caption" color="danger">
            {problem}
          </Text>
        ))}
        {error ? (
          <Text variant="caption" color="danger">
            {error}
          </Text>
        ) : null}
        {notice ? (
          <Text variant="caption" color="accentText">
            {notice}
          </Text>
        ) : null}
      </View>

      <Button
        label={copy.save}
        disabled={!dirty || problems.length > 0}
        loading={saving}
        onPress={() => void save()}
        style={styles.save}
      />
      {saved.published && !dirty ? (
        <Button label={copy.view} variant="ghost" onPress={() => router.push('/free')} style={styles.view} />
      ) : null}

      <ExercisePicker
        visible={picking}
        exercises={library.published}
        lockedIds={form.exerciseIds}
        onConfirm={(ids) => {
          change({ exerciseIds: [...form.exerciseIds, ...ids] });
          setPicking(false);
        }}
        onClose={() => setPicking(false)}
      />
    </Screen>
  );
}

export default function FreePageEditorRoute() {
  return (
    <RequirePermission permission="clients.assign_exercise" fallback="/(tabs)/clients">
      <FreePageEditor />
    </RequirePermission>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 20 },
  retry: { marginTop: 14 },
  form: { marginTop: 24, gap: 18 },
  heading: { marginTop: 32 },
  none: { marginTop: 6 },
  list: { marginTop: 14, gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, paddingLeft: 14, paddingVertical: 4 },
  rowBody: { flex: 1, gap: 2 },
  add: { marginTop: 14 },
  messages: { marginTop: 20, gap: 4 },
  save: { marginTop: 14 },
  view: { marginTop: 12 },
});
