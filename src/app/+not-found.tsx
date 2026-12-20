import { Redirect } from 'expo-router';

// Any unknown address opens the Home tab.
export default function NotFound() {
  return <Redirect href="/home" />;
}
