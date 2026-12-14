import { Pressable, StyleSheet, View } from 'react-native';
import { WEEK_DAYS, WeeklyPlan, nameFromExerciseId, notesOn, planIsEmpty, restTextOn } from '@/data';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme';
import { Card } from '../ui/Card';
import { Text } from '../ui/Text';

type WeekOverviewProps = {
  plan: WeeklyPlan | null;
  onPress?: () => void;
};

/**
 * A client's week at a glance for the coach: which days train, and on what,
 * and what a rest day says when the coach wrote it. Read-only; tapping it
 * opens the editor.
 */
export function WeekOverview({ plan, onPress }: WeekOverviewProps) {
  const { theme } = useTheme();
  const { t, localize } = useI18n();
  const isEmpty = planIsEmpty(plan);

  return (
    <Pressable onPress={onPress} disabled={!onPress} accessibilityRole={onPress ? 'button' : undefined}>
      <Card style={styles.card}>
        {isEmpty ? (
          <Text variant="caption" color="textSecondary" align="center" style={styles.empty}>
            {t.weekOverview.empty}
          </Text>
        ) : (
          WEEK_DAYS.map((day, index) => {
            const lines = [...(plan?.days[day] ?? [])].sort((a, b) => a.sort_order - b.sort_order);
            const names = [
              ...lines.map((line) =>
                line.exercise
                  ? localize.exercise(line.exercise).name
                  : t.weekOverview.removed(nameFromExerciseId(line.exercise_id))
              ),
              ...notesOn(plan, day).map((row) => row.activity),
            ];
            const restTitle = names.length === 0 ? restTextOn(plan, day)?.title.trim() || null : null;
            return (
              <View
                key={day}
                style={[
                  styles.row,
                  index > 0 && { borderTopWidth: 1, borderTopColor: theme.colors.border },
                ]}
              >
                <View style={styles.day}>
                  <Text variant="bodyStrong" color={names.length === 0 ? 'textMuted' : 'textPrimary'}>
                    {t.days.short[day]}
                  </Text>
                </View>
                <Text
                  variant="caption"
                  color={names.length === 0 ? 'textMuted' : 'textSecondary'}
                  numberOfLines={2}
                  style={styles.names}
                  accessibilityLabel={t.weekOverview.dayA11y(
                    t.days.long[day],
                    restTitle ?? names.join(t.common.listSeparator)
                  )}
                >
                  {names.length === 0 ? (restTitle ?? t.weekOverview.rest) : names.join(' · ')}
                </Text>
                {names.length > 0 ? (
                  <Text variant="caption" color="textMuted">
                    {names.length}
                  </Text>
                ) : null}
              </View>
            );
          })
        )}
        {plan?.updated_by_name ? (
          <Text variant="caption" color="textMuted" style={styles.footer}>
            {t.weekOverview.lastWrittenBy(plan.updated_by_name)}
          </Text>
        ) : null}
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { paddingVertical: 4 },
  empty: { paddingVertical: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  day: { width: 40 },
  names: { flex: 1 },
  footer: { paddingTop: 10, paddingBottom: 8 },
});
