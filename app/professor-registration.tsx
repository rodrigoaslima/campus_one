import { Redirect } from 'expo-router';

import { useAuth } from '../src/hooks/useAuth';
import { ProfessorRegistrationScreen } from '../src/screens/ProfessorRegistrationScreen';

export default function ProfessorRegistrationRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return <ProfessorRegistrationScreen />;
}
