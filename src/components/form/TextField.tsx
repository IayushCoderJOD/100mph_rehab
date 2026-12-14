import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  KeyboardTypeOptions,
  Pressable,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme';
import { Text } from '../ui/Text';

type TextFieldProps = {
  label?: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  secure?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: TextInputProps['autoCapitalize'];
  autoComplete?: TextInputProps['autoComplete'];
  autoFocus?: boolean;
  multiline?: boolean;
  /** Only read when multiline; the field grows from here. */
  minHeight?: number;
  maxLength?: number;
  /** For a field with no visible label. */
  accessibilityLabel?: string;
};

export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  secure = false,
  keyboardType,
  autoCapitalize = 'none',
  autoComplete,
  autoFocus,
  multiline = false,
  minHeight = 110,
  maxLength,
  accessibilityLabel,
}: TextFieldProps) {
  const { theme } = useTheme();
  const { fonts } = useI18n();
  const [hidden, setHidden] = useState(secure);
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.wrap}>
      {label ? (
        <Text variant="label" color="textSecondary" style={styles.label}>
          {label}
        </Text>
      ) : null}
      <View
        style={[
          styles.field,
          {
            backgroundColor: theme.colors.inputBackground,
            // The focus ring is drawn here, on the rounded wrapper, rather than
            // left to the browser: react-native-web puts the real <input>
            // inside this View, so a UA outline lands inset within the border
            // and squares off its corners. Doing it ourselves also means the
            // keyboard-focused field looks the same on all three platforms.
            borderColor: focused ? theme.colors.accentBorder : theme.colors.border,
            borderRadius: theme.radius.md,
          },
          multiline && { height: undefined, minHeight, alignItems: 'flex-start', paddingVertical: 14 },
        ]}
      >
        <TextInput
          style={[
            styles.input,
            { color: theme.colors.textPrimary, fontFamily: fonts.medium },
            multiline && styles.multiline,
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textMuted}
          secureTextEntry={hidden}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          multiline={multiline}
          maxLength={maxLength}
          accessibilityLabel={accessibilityLabel}
          textAlignVertical={multiline ? 'top' : 'center'}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {secure ? (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={10} style={styles.eye}>
            <Ionicons
              name={hidden ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={theme.colors.textMuted}
            />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  label: {},
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 58,
    borderWidth: 1,
    paddingHorizontal: 18,
  },
  input: { flex: 1, height: '100%', fontSize: 16 },
  multiline: { height: 'auto', minHeight: 80, lineHeight: 22 },
  eye: { paddingLeft: 10 },
});
