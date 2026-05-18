import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

import { AppButton } from '../components/AppButton';
import { AppTextInput } from '../components/AppTextInput';
import { ScreenContainer } from '../components/ScreenContainer';
import { fetchAddressByCep, fetchCitiesByState, fetchStates } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import type { UserRole } from '../types/models';
import {
  ActionRow,
  DataMeta,
  ErrorBanner,
  FormHelper,
  FormSection,
  OptionButton,
  OptionText,
  SuccessBanner,
} from './FormScreen.styles';

type Props = {
  onDone: () => void;
};

const roleLabels: Record<UserRole, string> = {
  administrador: 'Administrador',
  professor: 'Professor',
  aluno: 'Aluno',
};

export function RegisterScreen({ onDone }: Props) {
  const { register } = useAuth();
  const [role, setRole] = useState<UserRole>('aluno');
  const [form, setForm] = useState({
    nome: '',
    email: '',
    senha: '',
    matricula: '',
    curso: '',
    telefone: '',
    cep: '',
    endereco: '',
    cidade: '',
    estado: '',
    titulacao: '',
    area: '',
    tempo_docencia: '',
  });
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statesSummary, setStatesSummary] = useState('');
  const [citiesSummary, setCitiesSummary] = useState('');

  function updateField(field: keyof typeof form, value: string) {
    setFeedback('');
    setError('');
    setForm((current) => ({ ...current, [field]: value }));
  }

  useEffect(() => {
    const cleanCep = form.cep.replace(/\D/g, '');

    if (cleanCep.length !== 8) {
      return;
    }

    fetchAddressByCep(cleanCep)
      .then((address) => {
        setForm((current) => ({
          ...current,
          endereco: address.logradouro || current.endereco,
          cidade: address.localidade || current.cidade,
          estado: address.uf || current.estado,
        }));
      })
      .catch(() => setError('CEP nao encontrado na ViaCEP.'));
  }, [form.cep]);

  async function loadStatesAndCities() {
    try {
      const states = await fetchStates();
      setStatesSummary(
        `IBGE carregou ${states.length} estados. Exemplos: ${states
          .slice(0, 5)
          .map((item) => item.sigla)
          .join(', ')}.`
      );

      if (form.estado.trim()) {
        const cities = await fetchCitiesByState(form.estado.trim());
        setCitiesSummary(
          `IBGE carregou ${cities.length} cidades para ${form.estado.toUpperCase()}.`
        );
      }
    } catch {
      setError('Nao foi possivel carregar estados/cidades do IBGE.');
    }
  }

  async function handleSubmit() {
    if (!form.nome.trim() || !form.email.trim() || !form.senha.trim()) {
      setError('Nome, email e senha sao obrigatorios.');
      return;
    }

    if (role === 'aluno' && (!form.matricula.trim() || !form.curso.trim())) {
      setError('Matricula e curso sao obrigatorios para aluno.');
      return;
    }

    try {
      setIsSubmitting(true);
      await register({
        ...form,
        role,
      });
      setFeedback('Cadastro criado com sucesso.');
      Alert.alert('Cadastro criado', 'Conta criada com sucesso.');
      onDone();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Nao foi possivel cadastrar.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ScreenContainer
      includeTopInset
      subtitle="Crie o primeiro acesso ou cadastre uma nova conta com perfil definido."
      title="Cadastro de Usuario"
    >
      <FormSection>
        <FormHelper>Escolha a role da conta. Essa tela fica aberta para permitir o primeiro cadastro.</FormHelper>

        <ActionRow>
          {(['aluno', 'professor', 'administrador'] as UserRole[]).map((item) => (
            <OptionButton key={item} $active={role === item} onPress={() => setRole(item)}>
              <OptionText $active={role === item}>{roleLabels[item]}</OptionText>
            </OptionButton>
          ))}
        </ActionRow>

        <AppTextInput label="Nome" onChangeText={(value) => updateField('nome', value)} value={form.nome} />
        <AppTextInput
          autoCapitalize="none"
          keyboardType="email-address"
          label="Email"
          onChangeText={(value) => updateField('email', value)}
          value={form.email}
        />
        <AppTextInput
          label="Senha"
          onChangeText={(value) => updateField('senha', value)}
          secureTextEntry
          value={form.senha}
        />

        {role === 'aluno' ? (
          <>
            <AppTextInput label="Matricula" onChangeText={(value) => updateField('matricula', value)} value={form.matricula} />
            <AppTextInput label="Curso" onChangeText={(value) => updateField('curso', value)} value={form.curso} />
            <AppTextInput label="Telefone" onChangeText={(value) => updateField('telefone', value)} value={form.telefone} />
            <AppTextInput keyboardType="numeric" label="CEP" onChangeText={(value) => updateField('cep', value)} value={form.cep} />
            <AppTextInput label="Endereco" onChangeText={(value) => updateField('endereco', value)} value={form.endereco} />
            <AppTextInput label="Cidade" onChangeText={(value) => updateField('cidade', value)} value={form.cidade} />
            <AppTextInput autoCapitalize="characters" label="Estado" onChangeText={(value) => updateField('estado', value)} value={form.estado} />
            <AppButton label="Carregar estados/cidades IBGE" onPress={loadStatesAndCities} variant="secondary" />
            {statesSummary ? <DataMeta>{statesSummary}</DataMeta> : null}
            {citiesSummary ? <DataMeta>{citiesSummary}</DataMeta> : null}
          </>
        ) : null}

        {role === 'professor' ? (
          <>
            <AppTextInput label="Titulacao" onChangeText={(value) => updateField('titulacao', value)} value={form.titulacao} />
            <AppTextInput label="Area" onChangeText={(value) => updateField('area', value)} value={form.area} />
            <AppTextInput label="Tempo de docencia" onChangeText={(value) => updateField('tempo_docencia', value)} value={form.tempo_docencia} />
          </>
        ) : null}

        {feedback ? <SuccessBanner>{feedback}</SuccessBanner> : null}
        {error ? <ErrorBanner>{error}</ErrorBanner> : null}

        <AppButton
          disabled={isSubmitting}
          label={isSubmitting ? 'Cadastrando...' : 'Criar conta'}
          onPress={handleSubmit}
        />
      </FormSection>
    </ScreenContainer>
  );
}
