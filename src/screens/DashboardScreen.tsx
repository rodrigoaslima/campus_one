import { useEffect, useState } from 'react';

import { AppButton } from '../components/AppButton';
import { MenuCard } from '../components/MenuCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAcademicData } from '../hooks/useAcademicData';
import { useAuth } from '../hooks/useAuth';
import {
  SummaryCard,
  SummaryGrid,
  SummaryLabel,
  SummaryValue,
  WelcomePanel,
  WelcomePanelMeta,
  WelcomePanelTitle,
} from './DashboardScreen.styles';

type Props = {
  navigate: (
    screen:
      | 'Dashboard'
      | 'StudentRegistration'
      | 'ProfessorRegistration'
      | 'SubjectRegistration'
      | 'ReportCard'
  ) => void;
};

export function DashboardScreen({ navigate }: Props) {
  const { logout, user } = useAuth();
  const { professors, students, subjects } = useAcademicData();
  const [welcomeMessage, setWelcomeMessage] = useState('');

  useEffect(() => {
    setWelcomeMessage(
      user
        ? `Ola, ${user.name}. Acompanhe as informacoes academicas e acesse os modulos administrativos da plataforma.`
        : 'Acesse os modulos academicos e administrativos da plataforma.'
    );
  }, [user]);

  return (
    <ScreenContainer includeTopInset subtitle={welcomeMessage} title="Dashboard Academico">
      <WelcomePanel>
        <WelcomePanelTitle>Centro de operacoes academicas</WelcomePanelTitle>
        <WelcomePanelMeta>
          Gerencie cadastros, acompanhe registros institucionais e consulte informacoes academicas em um unico ambiente.
        </WelcomePanelMeta>
      </WelcomePanel>

      <SummaryGrid>
        <SummaryCard>
          <SummaryValue>{students.length}</SummaryValue>
          <SummaryLabel>Alunos</SummaryLabel>
        </SummaryCard>
        <SummaryCard>
          <SummaryValue>{professors.length}</SummaryValue>
          <SummaryLabel>Professores</SummaryLabel>
        </SummaryCard>
        <SummaryCard>
          <SummaryValue>{subjects.length}</SummaryValue>
          <SummaryLabel>Disciplinas</SummaryLabel>
        </SummaryCard>
      </SummaryGrid>

      <MenuCard
        badge="01"
        description="Consulte e registre informacoes cadastrais dos alunos para acompanhamento academico."
        onPress={() => navigate('StudentRegistration')}
        title="Cadastro de Alunos"
      />
      <MenuCard
        badge="02"
        description="Mantenha atualizados os dados institucionais do corpo docente."
        onPress={() => navigate('ProfessorRegistration')}
        title="Cadastro de Professores"
      />
      <MenuCard
        badge="03"
        description="Estruture a oferta de disciplinas por curso, semestre e docencia responsavel."
        onPress={() => navigate('SubjectRegistration')}
        title="Cadastro de Disciplinas"
      />
      <MenuCard
        badge="04"
        description="Acompanhe notas, medias e situacao academica por disciplina."
        onPress={() => navigate('ReportCard')}
        title="Consulta de Boletim"
      />

      <AppButton label="Sair" onPress={logout} variant="ghost" />
    </ScreenContainer>
  );
}
