import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

import { AppButton } from '../components/AppButton';
import { AppTextInput } from '../components/AppTextInput';
import { ScreenContainer } from '../components/ScreenContainer';
import { api, fetchAddressByCep, fetchCitiesByState, fetchStates } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import type { StudentRecord } from '../types/models';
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

const initialForm: StudentRecord = {
  name: '',
  senha: '',
  registration: '',
  course: '',
  email: '',
  phone: '',
  cep: '',
  address: '',
  city: '',
  state: '',
};

export function StudentRegistrationScreen() {
  const { token, user } = useAuth();
  const [form, setForm] = useState<StudentRecord>(initialForm);
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [ibgeInfo, setIbgeInfo] = useState('');

  async function loadStudents() {
    if (!token) {
      return;
    }

    try {
      const response = await api.listStudents(token);
      setStudents(response.alunos);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Nao foi possivel carregar alunos.');
    }
  }

  useEffect(() => {
    loadStudents();
  }, [token]);

  function updateField(field: keyof StudentRecord, value: string) {
    setFeedback('');
    setError('');
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function fillAddress() {
    try {
      const address = await fetchAddressByCep(form.cep);
      setForm((current) => ({
        ...current,
        address: address.logradouro,
        city: address.localidade,
        state: address.uf,
      }));
      setFeedback('Endereco preenchido pela ViaCEP.');
    } catch (addressError) {
      setError(addressError instanceof Error ? addressError.message : 'CEP invalido.');
    }
  }

  async function loadIbge() {
    try {
      const states = await fetchStates();
      let message = `IBGE: ${states.length} estados carregados.`;

      if (form.state.trim()) {
        const cities = await fetchCitiesByState(form.state.trim());
        message += ` ${cities.length} cidades carregadas para ${form.state.toUpperCase()}.`;
      }

      setIbgeInfo(message);
    } catch {
      setError('Nao foi possivel carregar dados do IBGE.');
    }
  }

  async function handleSubmit() {
    if (!token || user?.role !== 'administrador') {
      setError('Somente administrador pode cadastrar aluno.');
      return;
    }

    if (!form.name.trim() || !form.email.trim() || !form.senha?.trim() || !form.registration.trim() || !form.course.trim()) {
      setError('Nome, email, senha, matricula e curso sao obrigatorios.');
      return;
    }

    try {
      setIsLoading(true);
      await api.createStudent(token, form);
      setFeedback('Aluno cadastrado com sucesso.');
      setForm(initialForm);
      await loadStudents();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Nao foi possivel cadastrar aluno.');
    } finally {
      setIsLoading(false);
    }
  }

  async function toggleAccess(student: StudentRecord) {
    if (!token || !student.usuario_id) {
      return;
    }

    try {
      await api.setUserActive(token, student.usuario_id, !student.ativo);
      await loadStudents();
    } catch (accessError) {
      setError(accessError instanceof Error ? accessError.message : 'Nao foi possivel alterar acesso.');
    }
  }

  async function removeStudent(student: StudentRecord) {
    if (!token || !student.id) {
      return;
    }

    Alert.alert('Remover aluno', 'Deseja remover este aluno?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          try {
            await api.deleteStudent(token, Number(student.id));
            await loadStudents();
          } catch (removeError) {
            setError(removeError instanceof Error ? removeError.message : 'Nao foi possivel remover aluno.');
          }
        },
      },
    ]);
  }

  return (
    <ScreenContainer
      subtitle="Cadastre alunos, consulte registros e bloqueie ou remova acessos."
      title="Gerenciar Alunos"
    >
      <FormSection>
        <FormHelper>Esta tela e exclusiva do administrador. O CEP usa ViaCEP e estados/cidades usam IBGE.</FormHelper>

        <AppTextInput label="Nome" onChangeText={(value) => updateField('name', value)} value={form.name} />
        <AppTextInput autoCapitalize="none" keyboardType="email-address" label="Email" onChangeText={(value) => updateField('email', value)} value={form.email} />
        <AppTextInput label="Senha inicial" onChangeText={(value) => updateField('senha', value)} secureTextEntry value={form.senha} />
        <AppTextInput label="Matricula" onChangeText={(value) => updateField('registration', value)} value={form.registration} />
        <AppTextInput label="Curso" onChangeText={(value) => updateField('course', value)} value={form.course} />
        <AppTextInput label="Telefone" onChangeText={(value) => updateField('phone', value)} value={form.phone} />
        <AppTextInput keyboardType="numeric" label="CEP" onChangeText={(value) => updateField('cep', value)} value={form.cep} />
        <ActionRow>
          <AppButton label="Buscar ViaCEP" onPress={fillAddress} variant="secondary" />
          <AppButton label="Carregar IBGE" onPress={loadIbge} variant="ghost" />
        </ActionRow>
        <AppTextInput label="Endereco" onChangeText={(value) => updateField('address', value)} value={form.address} />
        <AppTextInput label="Cidade" onChangeText={(value) => updateField('city', value)} value={form.city} />
        <AppTextInput autoCapitalize="characters" label="Estado" onChangeText={(value) => updateField('state', value)} value={form.state} />

        {ibgeInfo ? <DataMeta>{ibgeInfo}</DataMeta> : null}
        {feedback ? <SuccessBanner>{feedback}</SuccessBanner> : null}
        {error ? <ErrorBanner>{error}</ErrorBanner> : null}

        <AppButton disabled={isLoading} label={isLoading ? 'Salvando...' : 'Salvar aluno'} onPress={handleSubmit} />
      </FormSection>

      {students.map((student) => (
        <DataCard key={student.id}>
          <DataTitle>{student.nome || student.name}</DataTitle>
          <DataMeta>
            Matricula: {student.matricula || student.registration} | Curso: {student.curso || student.course}
          </DataMeta>
          <DataMeta>Email: {student.email}</DataMeta>
          <DataMeta>Status: {student.ativo ? 'Ativo' : 'Bloqueado'}</DataMeta>
          <ActionRow>
            <AppButton
              label={student.ativo ? 'Bloquear acesso' : 'Desbloquear acesso'}
              onPress={() => toggleAccess(student)}
              variant="secondary"
            />
            <AppButton label="Remover" onPress={() => removeStudent(student)} variant="ghost" />
          </ActionRow>
        </DataCard>
      ))}
    </ScreenContainer>
  );
}
