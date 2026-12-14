import { StyleSheet, View } from 'react-native';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Text } from '../ui/Text';
import { SessionStats } from './SessionStats';

type SessionSummaryCardProps = {
  /** Small line above the name, e.g. "Today's Workout". */
  kicker?: string;
  sessionName: string;
  exerciseCount: number;
  /** Rows of work with no video, such as a run. */
  noteCount?: number;
  durationMin: number;
  actionLabel?: string;
  onStart?: () => void;
};

/**
 * What today asks of you, in one box: the flow, how much of it there is, and
 * the way in. Knows nothing about which program it belongs to.
 */
export function SessionSummaryCard({
  kicker,
  sessionName,
  exerciseCount,
  noteCount = 0,
  durationMin,
  actionLabel,
  onStart,
}: SessionSummaryCardProps) {
  const { theme } = useTheme();
  const { t } = useI18n();

  return (
    <Card variant="alt" style={styles.card}>
      <Text variant="label" color="textSecondary" align="center" style={styles.kicker}>
        {kicker ?? t.home.todaysWorkout}
      </Text>
      <Text variant="title" align="center" style={styles.name}>
        {sessionName}
      </Text>

      <View style={[styles.rule, { backgroundColor: theme.colors.border }]} />

      <SessionStats
        stats={[
          ...(exerciseCount > 0 ? [{ value: `${exerciseCount}`, label: t.sessionSummary.exercises }] : []),
          ...(noteCount > 0 ? [{ value: `${noteCount}`, label: t.sessionSummary.notes }] : []),
          // The estimate only knows exercises; a 30-minute run would make it wrong.
          ...(exerciseCount > 0 && noteCount === 0
            ? [{ value: t.sessionSummary.minutes(durationMin), label: t.sessionSummary.duration }]
            : []),
        ]}
      />

      <View style={[styles.rule, { backgroundColor: theme.colors.border }]} />

      <Button label={actionLabel ?? t.sessionSummary.start} onPress={onStart} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { paddingVertical: 28 },
  kicker: { textTransform: 'uppercase', letterSpacing: 1.4 },
  name: { marginTop: 6 },
  rule: { height: 1, marginVertical: 22 },
});
