import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

import { AppButton } from '../components/AppButton';
import { AppTextInput } from '../components/AppTextInput';
import { ScreenContainer } from '../components/ScreenContainer';
import { api } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import type { ProfessorRecord } from '../types/models';
import {
  ActionRow,
  DataCard,
  DataMeta,
  DataTitle,
  ErrorBanner,
  FormHelper,
  FormSection,
  SuccessBanner,
} from './FormScreen.styles';

const initialForm: ProfessorRecord = {
  name: '',
  senha: '',
  degree: '',
  specialty: '',
  teachingExperience: '',
  email: '',
};

export function ProfessorRegistrationScreen() {
  const { token, user } = useAuth();
  const [form, setForm] = useState<ProfessorRecord>(initialForm);
  const [professors, setProfessors] = useState<ProfessorRecord[]>([]);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function loadProfessors() {
    if (!token) {
      return;
    }

    try {
      const response = await api.listProfessors(token);
      setProfessors(response.professores);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Nao foi possivel carregar professores.');
    }
  }

  useEffect(() => {
    loadProfessors();
  }, [token]);

  function updateField(field: keyof ProfessorRecord, value: string) {
    setFeedback('');
    setError('');
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit() {
    if (!token || user?.role !== 'administrador') {
      setError('Somente administrador pode cadastrar professor.');
      return;
    }

    if (!form.name.trim() || !form.email.trim() || !form.senha?.trim()) {
      setError('Nome, email e senha sao obrigatorios.');
      return;
    }

    try {
      setIsLoading(true);
      await api.createProfessor(token, form);
      setFeedback('Professor cadastrado com sucesso.');
      setForm(initialForm);
      await loadProfessors();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Nao foi possivel cadastrar professor.');
    } finally {
      setIsLoading(false);
    }
  }

  async function toggleAccess(professor: ProfessorRecord) {
    if (!token || !professor.usuario_id) {
      return;
    }

    try {
      await api.setUserActive(token, professor.usuario_id, !professor.ativo);
      await loadProfessors();
    } catch (accessError) {
      setError(accessError instanceof Error ? accessError.message : 'Nao foi possivel alterar acesso.');
    }
  }

  async function removeProfessor(professor: ProfessorRecord) {
    if (!token || !professor.id) {
      return;
    }

    Alert.alert('Remover professor', 'Deseja remover este professor?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          try {
            await api.deleteProfessor(token, Number(professor.id));
            await loadProfessors();
          } catch (removeError) {
            setError(removeError instanceof Error ? removeError.message : 'Nao foi possivel remover professor.');
          }
        },
      },
    ]);
  }

  return (
    <ScreenContainer
      subtitle="Cadastre professores, consulte registros e bloqueie ou remova acessos."
      title="Gerenciar Professores"
    >
      <FormSection>
        <FormHelper>Esta tela e exclusiva do administrador.</FormHelper>

        <AppTextInput label="Nome" onChangeText={(value) => updateField('name', value)} value={form.name} />
        <AppTextInput autoCapitalize="none" keyboardType="email-address" label="Email" onChangeText={(value) => updateField('email', value)} value={form.email} />
        <AppTextInput label="Senha inicial" onChangeText={(value) => updateField('senha', value)} secureTextEntry value={form.senha} />
        <AppTextInput label="Titulacao" onChangeText={(value) => updateField('degree', value)} value={form.degree} />
        <AppTextInput label="Area de atuacao" onChangeText={(value) => updateField('specialty', value)} value={form.specialty} />
        <AppTextInput label="Tempo de docencia" onChangeText={(value) => updateField('teachingExperience', value)} value={form.teachingExperience} />

        {feedback ? <SuccessBanner>{feedback}</SuccessBanner> : null}
        {error ? <ErrorBanner>{error}</ErrorBanner> : null}

        <AppButton disabled={isLoading} label={isLoading ? 'Salvando...' : 'Salvar professor'} onPress={handleSubmit} />
      </FormSection>

      {professors.map((professor) => (
        <DataCard key={professor.id}>
          <DataTitle>{professor.nome || professor.name}</DataTitle>
          <DataMeta>Email: {professor.email}</DataMeta>
          <DataMeta>
            Area: {professor.area || professor.specialty || 'Nao informada'} | Titulacao: {professor.titulacao || professor.degree || 'Nao informada'}
          </DataMeta>
          <DataMeta>Status: {professor.ativo ? 'Ativo' : 'Bloqueado'}</DataMeta>
          <ActionRow>
            <AppButton
              label={professor.ativo ? 'Bloquear acesso' : 'Desbloquear acesso'}
              onPress={() => toggleAccess(professor)}
              variant="secondary"
            />
            <AppButton label="Remover" onPress={() => removeProfessor(professor)} variant="ghost" />
          </ActionRow>
        </DataCard>
      ))}
    </ScreenContainer>
  );
}
