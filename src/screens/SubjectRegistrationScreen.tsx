import { useState } from 'react';
import { Alert } from 'react-native';

import { AppButton } from '../components/AppButton';
import { AppTextInput } from '../components/AppTextInput';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAcademicData } from '../hooks/useAcademicData';
import type { SubjectRecord } from '../types/models';
import { FormHelper, FormSection, SuccessBanner } from './FormScreen.styles';

type SubjectErrors = Partial<Record<keyof SubjectRecord, string>>;

const initialForm: SubjectRecord = {
  name: '',
  workload: '',
  professor: '',
  course: '',
  semester: '',
};

export function SubjectRegistrationScreen() {
  const { addSubject } = useAcademicData();
  const [form, setForm] = useState<SubjectRecord>(initialForm);
  const [errors, setErrors] = useState<SubjectErrors>({});
  const [feedback, setFeedback] = useState('');

  function updateField(field: keyof SubjectRecord, value: string) {
    if (feedback) {
      setFeedback('');
    }

    setForm((current) => ({ ...current, [field]: value }));
  }

  function validateForm() {
    const nextErrors: SubjectErrors = {};

    Object.entries(form).forEach(([field, value]) => {
      if (!value.trim()) {
        nextErrors[field as keyof SubjectRecord] = 'Campo obrigatorio.';
      }
    });

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit() {
    if (!validateForm()) {
      return;
    }

    addSubject(form);
    setFeedback('Disciplina cadastrada com sucesso no estado temporario do aplicativo.');
    setForm(initialForm);
    setErrors({});
    Alert.alert('Cadastro realizado', 'A disciplina foi armazenada temporariamente.');
  }

  return (
    <ScreenContainer
      subtitle="Organize a estrutura curricular com informacoes essenciais para oferta e acompanhamento das disciplinas."
      title="Cadastro de Disciplinas"
    >
      <FormSection>
        <FormHelper>
          Registre as disciplinas vinculadas aos cursos, com definicao de carga horaria, semestre e professor responsavel.
        </FormHelper>

        <AppTextInput
          error={errors.name}
          label="Nome da disciplina"
          onChangeText={(value) => updateField('name', value)}
          placeholder="Programacao para Dispositivos Moveis"
          value={form.name}
        />
        <AppTextInput
          error={errors.workload}
          keyboardType="numeric"
          label="Carga horaria"
          onChangeText={(value) => updateField('workload', value)}
          placeholder="80 horas"
          value={form.workload}
        />
        <AppTextInput
          error={errors.professor}
          label="Professor responsavel"
          onChangeText={(value) => updateField('professor', value)}
          placeholder="Prof. Andre Olimpio"
          value={form.professor}
        />
        <AppTextInput
          error={errors.course}
          label="Curso"
          onChangeText={(value) => updateField('course', value)}
          placeholder="Desenvolvimento de Software Multiplataforma"
          value={form.course}
        />
        <AppTextInput
          error={errors.semester}
          label="Semestre"
          onChangeText={(value) => updateField('semester', value)}
          placeholder="2026.1"
          value={form.semester}
        />

        {feedback ? <SuccessBanner>{feedback}</SuccessBanner> : null}

        <AppButton label="Salvar cadastro" onPress={handleSubmit} />
      </FormSection>
    </ScreenContainer>
  );
}
