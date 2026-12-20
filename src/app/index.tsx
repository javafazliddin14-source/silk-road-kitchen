import { Redirect } from 'expo-router';

// The app always starts on the Home tab.
export default function Index() {
  return <Redirect href="/home" />;
}
