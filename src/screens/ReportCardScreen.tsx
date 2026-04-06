import { useEffect, useState } from 'react';

import { ScreenContainer } from '../components/ScreenContainer';
import { getMockReportEntries } from '../services/mockReportService';
import type { ReportEntry } from '../types/models';
import {
  DisciplineName,
  ErrorBanner,
  LoadingCard,
  LoadingText,
  MetricCard,
  MetricGrid,
  MetricLabel,
  MetricValue,
  ReportCardSurface,
  ReportHeader,
  StatusBadge,
} from './ReportCardScreen.styles';

export function ReportCardScreen() {
  const [entries, setEntries] = useState<ReportEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadEntries() {
      try {
        setIsLoading(true);
        const response = await getMockReportEntries();

        if (isMounted) {
          setEntries(response);
        }
      } catch {
        if (isMounted) {
          setError('Nao foi possivel carregar o boletim simulado.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadEntries();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <ScreenContainer
      subtitle="Consulte o desempenho academico por disciplina com visualizacao objetiva de notas, media e situacao final."
      title="Boletim Academico"
    >
      {isLoading ? (
        <LoadingCard>
          <LoadingText>Carregando dados simulados...</LoadingText>
        </LoadingCard>
      ) : null}

      {error ? <ErrorBanner>{error}</ErrorBanner> : null}

      {!isLoading &&
        !error &&
        entries.map((entry) => (
          <ReportCardSurface key={entry.id}>
            <ReportHeader>
              <DisciplineName>{entry.discipline}</DisciplineName>
              <StatusBadge status={entry.status}>{entry.status}</StatusBadge>
            </ReportHeader>

            <MetricGrid>
              <MetricCard>
                <MetricLabel>Nota 1</MetricLabel>
                <MetricValue>{entry.grade1.toFixed(1)}</MetricValue>
              </MetricCard>
              <MetricCard>
                <MetricLabel>Nota 2</MetricLabel>
                <MetricValue>{entry.grade2.toFixed(1)}</MetricValue>
              </MetricCard>
              <MetricCard>
                <MetricLabel>Media</MetricLabel>
                <MetricValue>{entry.average.toFixed(1)}</MetricValue>
              </MetricCard>
              <MetricCard>
                <MetricLabel>Situacao</MetricLabel>
                <MetricValue>{entry.status}</MetricValue>
              </MetricCard>
            </MetricGrid>
          </ReportCardSurface>
        ))}
    </ScreenContainer>
  );
}
