import { StyleSheet, Switch, View } from 'react-native';
import { useTheme } from '@/theme';
import { Text } from '../ui/Text';

export function SwitchRow({
  title,
  caption,
  value,
  onValueChange,
  disabled = false,
}: {
  title: string;
  caption: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
}) {
  const { theme } = useTheme();
  return (
    <View style={styles.switchRow}>
      <View style={styles.switchText}>
        <Text variant="bodyStrong">{title}</Text>
        <Text variant="caption" color="textSecondary">
          {caption}
        </Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        trackColor={{ true: theme.colors.accent, false: theme.colors.borderStrong }}
        accessibilityLabel={title}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  switchText: { flex: 1, gap: 2 },
});
