import { Redirect, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useAuth } from '@/auth/AuthProvider';
import { LanguageSelect } from '@/components/common';
import { ContactCard, FreeExerciseCard } from '@/components/free';
import { Button, Card, Loader, Logo, Screen, Text } from '@/components/ui';
import { useFreePage } from '@/freepage/useFreePage';
import { useI18n } from '@/i18n';
import { useDismiss } from '@/navigation/useDismiss';

/** The exercises anyone can watch. Reached from sign-in, or straight from a shared link. */
export default function FreePageScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { t } = useI18n();
  const { page, error, reload } = useFreePage();
  const copy = t.freePage;
  const appEntry = isAuthenticated ? '/(tabs)' : '/(auth)/login';
  const leave = useDismiss(appEntry);

  if (page && !page.published) return <Redirect href={appEntry} />;

  return (
    <Screen scroll>
      <View style={styles.top}>
        <Logo height={40} />
        <View style={styles.spacer} />
        <LanguageSelect variant="icon" />
        <Button
          label={isAuthenticated ? copy.backToApp : t.login.logIn}
          variant="secondary"
          fullWidth={false}
          onPress={leave}
        />
      </View>

      {page ? (
        <>
          <View style={styles.head}>
            <Text variant="label" color="accentText" style={styles.badge}>
              {copy.badge}
            </Text>
            <Text variant="display" accessibilityRole="header">
              {page.title}
            </Text>
            {page.intro ? (
              <Text variant="subtitle" color="textSecondary">
                {page.intro}
              </Text>
            ) : null}
          </View>

          <View style={styles.list}>
            {page.exercises.map((exercise) => (
              <FreeExerciseCard
                key={exercise.id}
                exercise={exercise}
                onPress={() => router.push(`/free/${exercise.id}`)}
              />
            ))}
          </View>

          <ContactCard />

          <Text variant="caption" color="textMuted" style={styles.disclaimer}>
            {copy.disclaimer}
          </Text>
        </>
      ) : error ? (
        <Card style={styles.failed}>
          <Text variant="heading" align="center">
            {copy.loadFailed}
          </Text>
          <Text variant="caption" color="textSecondary" align="center">
            {error}
          </Text>
          <Button label={t.common.tryAgain} variant="secondary" onPress={() => void reload()} style={styles.retry} />
        </Card>
      ) : (
        <Loader />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 12 },
  spacer: { flex: 1 },
  head: { marginTop: 32, gap: 8 },
  badge: { letterSpacing: 1.4 },
  list: { marginTop: 24, gap: 10 },
  disclaimer: { marginTop: 24, lineHeight: 19 },
  failed: { marginTop: 40, gap: 6 },
  retry: { marginTop: 14 },
});
