import { Redirect } from 'expo-router';

import { useAuth } from '../src/hooks/useAuth';
import { ReportCardScreen } from '../src/screens/ReportCardScreen';

export default function ReportCardRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return <ReportCardScreen />;
}
