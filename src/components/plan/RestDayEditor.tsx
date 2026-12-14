import { Pressable, StyleSheet, View } from 'react-native';
import { RestDayText } from '@/data';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme';
import { TextField } from '../form/TextField';
import { Text } from '../ui/Text';

type RestDayEditorProps = {
  value: RestDayText;
  onChange: (next: RestDayText) => void;
};

/**
 * What the client reads on this rest day. A preset fills both boxes as a
 * starting point; "Rest" empties them, which means the app's own rest text.
 */
export function RestDayEditor({ value, onChange }: RestDayEditorProps) {
  const { theme } = useTheme();
  const { t } = useI18n();
  const copy = t.weekEditor.restText;

  const presets: { label: string; text: RestDayText }[] = [
    { label: copy.plain, text: { title: '', message: '' } },
    { label: copy.activeRecovery, text: { title: copy.activeRecoveryTitle, message: copy.activeRecoveryMessage } },
    { label: copy.followUp, text: { title: copy.followUpTitle, message: copy.followUpMessage } },
  ];

  return (
    <View style={styles.wrap}>
      <Text variant="label" color="textSecondary">
        {copy.label}
      </Text>

      <View style={styles.presets}>
        {presets.map(({ label, text }) => {
          const on = value.title.trim() === text.title && value.message.trim() === text.message;
          return (
            <Pressable
              key={label}
              onPress={() => onChange(text)}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              style={({ pressed }) => [
                styles.preset,
                {
                  backgroundColor: on ? theme.colors.accentSoft : theme.colors.surface,
                  borderColor: on ? theme.colors.accentBorder : theme.colors.border,
                  borderRadius: theme.radius.pill,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Text variant="caption" color={on ? 'accentText' : 'textSecondary'}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <TextField
        value={value.title}
        onChangeText={(title) => onChange({ ...value, title })}
        placeholder={copy.titlePlaceholder}
        accessibilityLabel={copy.titleA11y}
        autoCapitalize="sentences"
        maxLength={60}
      />
      <TextField
        value={value.message}
        onChangeText={(message) => onChange({ ...value, message })}
        placeholder={copy.messagePlaceholder}
        accessibilityLabel={copy.messageA11y}
        autoCapitalize="sentences"
        multiline
        minHeight={96}
        maxLength={300}
      />

      <Text variant="caption" color="textMuted">
        {copy.note}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignSelf: 'stretch', gap: 10 },
  presets: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 2 },
  preset: { borderWidth: 1, paddingHorizontal: 14, paddingVertical: 8 },
});
