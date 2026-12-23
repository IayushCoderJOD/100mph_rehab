import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { IconButton } from '@/components/common';
import { ContactCard } from '@/components/free';
import { ExerciseGuide } from '@/components/session';
import { Loader, Screen, Text } from '@/components/ui';
import { useFreePage } from '@/freepage/useFreePage';
import { useI18n } from '@/i18n';
import { useDismiss } from '@/navigation/useDismiss';

/** One free exercise. Reads from the page itself: the guide members use needs an account. */
export default function FreeExerciseScreen() {
  const dismiss = useDismiss('/free');
  const { t } = useI18n();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { page, error } = useFreePage();
  const exercise = page?.exercises.find((e) => e.id === id);

  return (
    <Screen scroll>
      <View style={styles.header}>
        <IconButton name="chevron-back" variant="plain" onPress={dismiss} style={styles.back} />
      </View>

      {exercise ? (
        <>
          <ExerciseGuide exercise={exercise} method={exercise.suggested_sets ?? undefined} />
          <ContactCard />
          <Text variant="caption" color="textMuted" style={styles.disclaimer}>
            {t.freePage.disclaimer}
          </Text>
        </>
      ) : page || error ? (
        <Text variant="heading" align="center" style={styles.missing}>
          {page ? t.freePage.gone : t.freePage.loadFailed}
        </Text>
      ) : (
        <Loader />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', paddingTop: 8, paddingBottom: 8 },
  back: { marginLeft: -12 },
  disclaimer: { marginTop: 24, lineHeight: 19 },
  missing: { marginTop: 80 },
});
