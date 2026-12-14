import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { DayNote } from '@/data';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme';
import { Button } from '../ui/Button';
import { Text } from '../ui/Text';

/**
 * Each column keeps at least its basis and shares any spare width by its grow,
 * so the sheet fills a wide screen and scrolls sideways on a phone. Widths are
 * worked out here rather than left to flex: a text input's own default width
 * would otherwise stretch every column.
 */
const COLUMNS: { key: keyof DayNote; basis: number; grow: number; maxLength: number }[] = [
  { key: 'activity', basis: 120, grow: 1.2, maxLength: 60 },
  { key: 'duration', basis: 88, grow: 0.8, maxLength: 40 },
  { key: 'intensity', basis: 110, grow: 1, maxLength: 60 },
  { key: 'note', basis: 170, grow: 1.6, maxLength: 200 },
];
const GAP = 8;
const REMOVE_WIDTH = 24;
const FIXED = REMOVE_WIDTH + GAP * COLUMNS.length + COLUMNS.reduce((sum, column) => sum + column.basis, 0);
const TOTAL_GROW = COLUMNS.reduce((sum, column) => sum + column.grow, 0);

const PLACEHOLDER = {
  activity: 'activityPlaceholder',
  duration: 'durationPlaceholder',
  intensity: 'intensityPlaceholder',
  note: 'notePlaceholder',
} as const;

type NotesEditorProps = {
  rows: DayNote[];
  onChangeCell: (index: number, column: keyof DayNote, value: string) => void;
  onRemove: (index: number) => void;
  onAdd: () => void;
  /** False once the day holds as many rows as the server takes. */
  canAdd: boolean;
  maxRows: number;
};

/** The day's notes as a small sheet the coach types straight into. */
export function NotesEditor({ rows, onChangeCell, onRemove, onAdd, canAdd, maxRows }: NotesEditorProps) {
  const { theme } = useTheme();
  const { t } = useI18n();
  const gutter = theme.spacing(5);
  const [available, setAvailable] = useState(0);
  const spare = Math.max(0, available - FIXED);
  const widthOf = (column: (typeof COLUMNS)[number]) => column.basis + (spare * column.grow) / TOTAL_GROW;

  return (
    <View style={styles.wrap} onLayout={(event) => setAvailable(event.nativeEvent.layout.width)}>
      <Text variant="heading">{t.notes.title}</Text>
      <Text variant="caption" color="textSecondary" style={styles.hint}>
        {t.notes.hint}
      </Text>

      {rows.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          style={{ marginHorizontal: -gutter }}
          contentContainerStyle={[styles.sheetScroll, { paddingHorizontal: gutter }]}
        >
          <View style={styles.sheet}>
            <View style={styles.row}>
              {COLUMNS.map((column) => (
                <Text
                  key={column.key}
                  variant="caption"
                  color="textMuted"
                  numberOfLines={1}
                  style={[styles.headCell, { width: widthOf(column) }]}
                >
                  {t.notes[column.key]}
                </Text>
              ))}
              <View style={styles.removeCell} />
            </View>

            {rows.map((row, index) => (
              <View key={index} style={styles.row}>
                {COLUMNS.map((column) => (
                  <Cell
                    key={column.key}
                    value={row[column.key]}
                    onChangeText={(value) => onChangeCell(index, column.key, value)}
                    placeholder={t.notes[PLACEHOLDER[column.key]]}
                    accessibilityLabel={t.notes.cellA11y(t.notes[column.key], index + 1)}
                    maxLength={column.maxLength}
                    width={widthOf(column)}
                    strong={column.key === 'activity'}
                  />
                ))}
                <Pressable
                  onPress={() => onRemove(index)}
                  hitSlop={6}
                  accessibilityRole="button"
                  accessibilityLabel={t.notes.removeRow(index + 1)}
                  style={styles.removeCell}
                >
                  <Ionicons name="close-circle-outline" size={20} color={theme.colors.textMuted} />
                </Pressable>
              </View>
            ))}
          </View>
        </ScrollView>
      ) : null}

      <Button label={t.notes.addRow} variant="secondary" disabled={!canAdd} onPress={onAdd} style={styles.add} />
      {!canAdd ? (
        <Text variant="caption" color="textMuted" align="center" style={styles.limit}>
          {t.notes.limit(maxRows)}
        </Text>
      ) : null}
    </View>
  );
}

function Cell({
  value,
  onChangeText,
  placeholder,
  accessibilityLabel,
  maxLength,
  width,
  strong,
}: {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  accessibilityLabel: string;
  maxLength: number;
  width: number;
  strong: boolean;
}) {
  const { theme } = useTheme();
  const { fonts } = useI18n();
  const [focused, setFocused] = useState(false);

  return (
    <View
      style={[
        styles.cell,
        {
          width,
          backgroundColor: theme.colors.inputBackground,
          borderColor: focused ? theme.colors.accentBorder : theme.colors.border,
          borderRadius: theme.radius.sm,
        },
      ]}
    >
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textMuted}
        accessibilityLabel={accessibilityLabel}
        maxLength={maxLength}
        autoCapitalize="sentences"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
          styles.input,
          { color: theme.colors.textPrimary, fontFamily: strong ? fonts.semibold : fonts.medium },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 28 },
  hint: { marginTop: 4 },
  sheetScroll: { flexGrow: 1 },
  sheet: { gap: GAP, marginTop: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: GAP },
  headCell: { flexShrink: 0, textTransform: 'uppercase', letterSpacing: 0.6, paddingHorizontal: 2 },
  cell: { flexShrink: 0, borderWidth: 1, height: 42, paddingHorizontal: 10, justifyContent: 'center' },
  input: { fontSize: 14, height: '100%', width: '100%', minWidth: 0 },
  removeCell: { width: REMOVE_WIDTH, alignItems: 'center' },
  add: { marginTop: 14 },
  limit: { marginTop: 8 },
});
