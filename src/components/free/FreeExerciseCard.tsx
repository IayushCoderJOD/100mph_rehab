import { Pressable, StyleSheet, View } from 'react-native';
import { Exercise, categoriesOf } from '@/data';
import { useHover } from '@/hooks/useHover';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme';
import { MediaThumb } from '../learn/MediaThumb';
import { Text } from '../ui/Text';

export function FreeExerciseCard({ exercise: stored, onPress }: { exercise: Exercise; onPress: () => void }) {
  const { theme } = useTheme();
  const { t, localize } = useI18n();
  const { hovered, hoverProps } = useHover();
  const exercise = localize.exercise(stored);

  return (
    <Pressable
      {...hoverProps}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={exercise.name}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: hovered ? theme.colors.surfaceAlt : theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.md,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={styles.thumb}>
        <MediaThumb
          thumbnailUrl={exercise.thumbnail_url}
          videoUrl={exercise.video_url}
          durationSec={null}
          aspectRatio={16 / 10}
          playSize={30}
        />
      </View>
      <View style={styles.body}>
        <Text variant="bodyStrong" numberOfLines={2}>
          {exercise.name}
        </Text>
        <Text variant="caption" color="textSecondary" numberOfLines={2}>
          {categoriesOf(stored)
            .map((category) => t.categories[category] ?? category)
            .join(', ')}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, borderWidth: 1, padding: 10 },
  thumb: { width: 116 },
  body: { flex: 1, gap: 3 },
});
