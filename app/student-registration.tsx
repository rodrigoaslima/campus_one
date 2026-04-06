import { Redirect } from 'expo-router';

import { StudentRegistrationScreen } from '../src/screens/StudentRegistrationScreen';
import { useAuth } from '../src/hooks/useAuth';

export default function StudentRegistrationRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return <StudentRegistrationScreen />;
}
