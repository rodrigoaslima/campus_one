import { Redirect } from 'expo-router';

import { useAuth } from '../src/hooks/useAuth';
import { SubjectRegistrationScreen } from '../src/screens/SubjectRegistrationScreen';

export default function SubjectRegistrationRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return <SubjectRegistrationScreen />;
}
