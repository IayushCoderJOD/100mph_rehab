import { Redirect } from 'expo-router';

/** The library is a tab now. Kept for bookmarks to its old address. */
export default function OldLibraryRoute() {
  return <Redirect href="/(tabs)/library" />;
}
