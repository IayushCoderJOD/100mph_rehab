import { StyleSheet, View } from 'react-native';
import { DayNote } from '@/data';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme';
import { Text } from '../ui/Text';

const COLUMNS: { key: keyof DayNote; flex: number }[] = [
  { key: 'activity', flex: 1.1 },
  { key: 'duration', flex: 1 },
  { key: 'intensity', flex: 1.1 },
  { key: 'note', flex: 1.4 },
];

type NotesTableProps = {
  rows: DayNote[];
  /** Draws its own box; turn off when it already sits inside a card. */
  framed?: boolean;
};

/**
 * A day's notes from the physio, as a table. A column nobody filled in is left
 * out, so "Running · 20 min" does not drag two empty columns across a phone.
 */
export function NotesTable({ rows, framed = true }: NotesTableProps) {
  const { theme } = useTheme();
  const { t } = useI18n();
  const columns = COLUMNS.filter(({ key }) => key === 'activity' || rows.some((row) => row[key]?.trim()));

  return (
    <View
      style={
        framed && [
          styles.frame,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: theme.radius.md,
          },
        ]
      }
    >
      <View style={[styles.row, styles.head, { borderBottomColor: theme.colors.border }]}>
        {columns.map(({ key, flex }) => (
          <Text key={key} variant="caption" color="textMuted" numberOfLines={1} style={[styles.cell, { flex }]}>
            {t.notes[key]}
          </Text>
        ))}
      </View>
      {rows.map((row, index) => (
        <View
          key={index}
          style={[styles.row, index > 0 && { borderTopWidth: 1, borderTopColor: theme.colors.border }]}
        >
          {columns.map(({ key, flex }) =>
            key === 'activity' ? (
              <Text key={key} variant="bodyStrong" style={[styles.cell, { flex }]}>
                {row.activity}
              </Text>
            ) : (
              <Text key={key} variant="label" color="textSecondary" style={[styles.cell, { flex }]}>
                {row[key]?.trim() || '—'}
              </Text>
            )
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { borderWidth: 1, paddingHorizontal: 14 },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, paddingVertical: 12 },
  head: { borderBottomWidth: 1, paddingVertical: 10 },
  cell: { minWidth: 0 },
});
