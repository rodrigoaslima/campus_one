import { useState } from 'react';
import { Alert } from 'react-native';

import { AppButton } from '../components/AppButton';
import { AppTextInput } from '../components/AppTextInput';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAcademicData } from '../hooks/useAcademicData';
import type { ProfessorRecord } from '../types/models';
import { FormHelper, FormSection, SuccessBanner } from './FormScreen.styles';

type ProfessorErrors = Partial<Record<keyof ProfessorRecord, string>>;

const initialForm: ProfessorRecord = {
  name: '',
  degree: '',
  specialty: '',
  teachingExperience: '',
  email: '',
};

export function ProfessorRegistrationScreen() {
  const { addProfessor } = useAcademicData();
  const [form, setForm] = useState<ProfessorRecord>(initialForm);
  const [errors, setErrors] = useState<ProfessorErrors>({});
  const [feedback, setFeedback] = useState('');

  function updateField(field: keyof ProfessorRecord, value: string) {
    if (feedback) {
      setFeedback('');
    }

    setForm((current) => ({ ...current, [field]: value }));
  }

  function validateForm() {
    const nextErrors: ProfessorErrors = {};

    Object.entries(form).forEach(([field, value]) => {
      if (!value.trim()) {
        nextErrors[field as keyof ProfessorRecord] = 'Campo obrigatorio.';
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

    addProfessor(form);
    setFeedback('Professor cadastrado com sucesso no estado temporario do aplicativo.');
    setForm(initialForm);
    setErrors({});
    Alert.alert('Cadastro realizado', 'Os dados do professor foram armazenados temporariamente.');
  }

  return (
    <ScreenContainer
      subtitle="Mantenha o cadastro do corpo docente organizado para consulta e administracao institucional."
      title="Cadastro de Professores"
    >
      <FormSection>
        <FormHelper>
          Registre informacoes profissionais e academicas dos docentes vinculados aos cursos da unidade.
        </FormHelper>

        <AppTextInput
          error={errors.name}
          label="Nome"
          onChangeText={(value) => updateField('name', value)}
          placeholder="Nome completo do professor"
          value={form.name}
        />
        <AppTextInput
          error={errors.degree}
          label="Titulacao"
          onChangeText={(value) => updateField('degree', value)}
          placeholder="Mestre, Doutor..."
          value={form.degree}
        />
        <AppTextInput
          error={errors.specialty}
          label="Area de atuacao"
          onChangeText={(value) => updateField('specialty', value)}
          placeholder="Mobile, Dados, UX..."
          value={form.specialty}
        />
        <AppTextInput
          error={errors.teachingExperience}
          keyboardType="numeric"
          label="Tempo de docencia"
          onChangeText={(value) => updateField('teachingExperience', value)}
          placeholder="Ex.: 8 anos"
          value={form.teachingExperience}
        />
        <AppTextInput
          autoCapitalize="none"
          error={errors.email}
          keyboardType="email-address"
          label="Email"
          onChangeText={(value) => updateField('email', value)}
          placeholder="professor@faculdade.com"
          value={form.email}
        />

        {feedback ? <SuccessBanner>{feedback}</SuccessBanner> : null}

        <AppButton label="Salvar cadastro" onPress={handleSubmit} />
      </FormSection>
    </ScreenContainer>
  );
}
