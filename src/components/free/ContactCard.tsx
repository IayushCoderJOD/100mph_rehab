import { Ionicons } from '@expo/vector-icons';
import { Linking, StyleSheet, View } from 'react-native';
import { contactLinks } from '@/config/brand';
import { useI18n } from '@/i18n';
import { SettingsRow } from '../settings/SettingsRow';
import { Card } from '../ui/Card';
import { Text } from '../ui/Text';

const shownLinks = contactLinks.filter((link) => link.url);

/** Where a visitor goes when general exercises are not enough. */
export function ContactCard() {
  const { t } = useI18n();
  const copy = t.freePage;

  if (shownLinks.length === 0) return null;

  return (
    <Card style={styles.card}>
      <Text variant="heading">{copy.contactTitle}</Text>
      <Text variant="body" color="textSecondary" style={styles.note}>
        {copy.contactNote}
      </Text>
      <View style={styles.links}>
        {shownLinks.map((link) => (
          <SettingsRow
            key={link.id}
            icon={link.icon as keyof typeof Ionicons.glyphMap}
            title={copy.contact[link.id]}
            external
            onPress={() => {
              Linking.openURL(link.url).catch(() => {});
            }}
          />
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginTop: 32 },
  note: { marginTop: 6, lineHeight: 22 },
  links: { marginTop: 10 },
});
