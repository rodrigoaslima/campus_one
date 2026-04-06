import { useState } from 'react';
import { Alert } from 'react-native';

import { AppButton } from '../components/AppButton';
import { AppTextInput } from '../components/AppTextInput';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAcademicData } from '../hooks/useAcademicData';
import type { StudentRecord } from '../types/models';
import { FormHelper, FormSection, SuccessBanner } from './FormScreen.styles';

type StudentErrors = Partial<Record<keyof StudentRecord, string>>;

const initialForm: StudentRecord = {
  name: '',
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
  const { addStudent } = useAcademicData();
  const [form, setForm] = useState<StudentRecord>(initialForm);
  const [errors, setErrors] = useState<StudentErrors>({});
  const [feedback, setFeedback] = useState('');

  function updateField(field: keyof StudentRecord, value: string) {
    if (feedback) {
      setFeedback('');
    }

    setForm((current) => ({ ...current, [field]: value }));
  }

  function validateForm() {
    const nextErrors: StudentErrors = {};

    Object.entries(form).forEach(([field, value]) => {
      if (!value.trim()) {
        nextErrors[field as keyof StudentRecord] = 'Campo obrigatorio.';
      }
    });

    if (form.email && !form.email.includes('@')) {
      nextErrors.email = 'Informe um email valido.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit() {
    if (!validateForm()) {
      return;
    }

    addStudent(form);
    setFeedback('Aluno cadastrado com sucesso no estado temporario do aplicativo.');
    setForm(initialForm);
    setErrors({});
    Alert.alert('Cadastro realizado', 'Os dados do aluno foram armazenados temporariamente.');
  }

  return (
    <ScreenContainer
      subtitle="Gerencie o registro academico dos estudantes com validacao de dados e preenchimento assistido."
      title="Cadastro de Alunos"
    >
      <FormSection>
        <FormHelper>
          Cadastre e atualize os principais dados academicos e de contato dos estudantes vinculados a unidade.
        </FormHelper>

        <AppTextInput
          error={errors.name}
          label="Nome"
          onChangeText={(value) => updateField('name', value)}
          placeholder="Nome completo do aluno"
          value={form.name}
        />
        <AppTextInput
          error={errors.registration}
          label="Matricula"
          onChangeText={(value) => updateField('registration', value)}
          placeholder="20260001"
          value={form.registration}
        />
        <AppTextInput
          error={errors.course}
          label="Curso"
          onChangeText={(value) => updateField('course', value)}
          placeholder="Desenvolvimento de Software Multiplataforma"
          value={form.course}
        />
        <AppTextInput
          autoCapitalize="none"
          error={errors.email}
          keyboardType="email-address"
          label="Email"
          onChangeText={(value) => updateField('email', value)}
          placeholder="aluno@faculdade.com"
          value={form.email}
        />
        <AppTextInput
          error={errors.phone}
          keyboardType="phone-pad"
          label="Telefone"
          onChangeText={(value) => updateField('phone', value)}
          placeholder="(11) 99999-9999"
          value={form.phone}
        />
        <AppTextInput
          error={errors.cep}
          keyboardType="numeric"
          label="CEP"
          onChangeText={(value) => updateField('cep', value)}
          placeholder="00000-000"
          value={form.cep}
        />
        <AppTextInput
          error={errors.address}
          label="Endereco"
          onChangeText={(value) => updateField('address', value)}
          placeholder="Rua, numero e complemento"
          value={form.address}
        />
        <AppTextInput
          error={errors.city}
          label="Cidade"
          onChangeText={(value) => updateField('city', value)}
          placeholder="Sao Paulo"
          value={form.city}
        />
        <AppTextInput
          autoCapitalize="characters"
          error={errors.state}
          label="Estado"
          onChangeText={(value) => updateField('state', value)}
          placeholder="SP"
          value={form.state}
        />

        {feedback ? <SuccessBanner>{feedback}</SuccessBanner> : null}

        <AppButton label="Salvar cadastro" onPress={handleSubmit} />
      </FormSection>
    </ScreenContainer>
  );
}
