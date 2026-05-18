import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

import { AppButton } from '../components/AppButton';
import { AppTextInput } from '../components/AppTextInput';
import { ScreenContainer } from '../components/ScreenContainer';
import { api } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import type { Discipline, ProfessorRecord, StudentRecord, SubjectRecord } from '../types/models';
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

const initialForm: SubjectRecord = {
  name: '',
  workload: '',
  professor: '',
  course: '',
  semester: '',
};

export function SubjectRegistrationScreen() {
  const { token, user } = useAuth();
  const [form, setForm] = useState<SubjectRecord>(initialForm);
  const [disciplines, setDisciplines] = useState<Discipline[]>([]);
  const [professors, setProfessors] = useState<ProfessorRecord[]>([]);
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [selectedDisciplineId, setSelectedDisciplineId] = useState('');
  const [selectedProfessorId, setSelectedProfessorId] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function loadData() {
    if (!token) {
      return;
    }

    try {
      const [disciplinesResponse, professorsResponse, studentsResponse] = await Promise.all([
        api.listDisciplines(token),
        api.listProfessors(token),
        api.listStudents(token),
      ]);
      setDisciplines(disciplinesResponse.disciplinas);
      setProfessors(professorsResponse.professores);
      setStudents(studentsResponse.alunos);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Nao foi possivel carregar dados.');
    }
  }

  useEffect(() => {
    loadData();
  }, [token]);

  function updateField(field: keyof SubjectRecord, value: string) {
    setFeedback('');
    setError('');
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit() {
    if (!token || user?.role !== 'administrador') {
      setError('Somente administrador pode cadastrar disciplina.');
      return;
    }

    if (!form.name.trim() || !form.workload.trim() || !form.course.trim() || !form.semester.trim()) {
      setError('Nome, carga horaria, curso e semestre sao obrigatorios.');
      return;
    }

    try {
      setIsLoading(true);
      await api.createDiscipline(token, {
        ...form,
        professor_id: form.professor || null,
      });
      setFeedback('Disciplina cadastrada com sucesso.');
      setForm(initialForm);
      await loadData();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Nao foi possivel cadastrar disciplina.');
    } finally {
      setIsLoading(false);
    }
  }

  async function handleAssignProfessor() {
    if (!token || !selectedDisciplineId || !selectedProfessorId) {
      setError('Informe disciplina e professor.');
      return;
    }

    try {
      await api.assignProfessor(token, Number(selectedDisciplineId), Number(selectedProfessorId));
      setFeedback('Professor vinculado com sucesso.');
      await loadData();
    } catch (assignError) {
      setError(assignError instanceof Error ? assignError.message : 'Nao foi possivel vincular professor.');
    }
  }

  async function handleAssignStudent() {
    if (!token || !selectedDisciplineId || !selectedStudentId) {
      setError('Informe disciplina e aluno.');
      return;
    }

    try {
      await api.assignStudent(token, Number(selectedDisciplineId), Number(selectedStudentId));
      setFeedback('Aluno vinculado com sucesso.');
    } catch (assignError) {
      setError(assignError instanceof Error ? assignError.message : 'Nao foi possivel vincular aluno.');
    }
  }

  async function removeDiscipline(discipline: Discipline) {
    if (!token) {
      return;
    }

    Alert.alert('Remover disciplina', 'Deseja remover esta disciplina?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          try {
            await api.deleteDiscipline(token, discipline.id);
            await loadData();
          } catch (removeError) {
            setError(removeError instanceof Error ? removeError.message : 'Nao foi possivel remover disciplina.');
          }
        },
      },
    ]);
  }

  return (
    <ScreenContainer
      subtitle="Crie disciplinas e vincule professor e alunos."
      title="Disciplinas e Vinculos"
    >
      <FormSection>
        <FormHelper>Use os IDs listados abaixo para vincular professor e aluno na disciplina.</FormHelper>

        <AppTextInput label="Nome da disciplina" onChangeText={(value) => updateField('name', value)} value={form.name} />
        <AppTextInput keyboardType="numeric" label="Carga horaria" onChangeText={(value) => updateField('workload', value)} value={form.workload} />
        <AppTextInput keyboardType="numeric" label="ID do professor responsavel" onChangeText={(value) => updateField('professor', value)} value={form.professor} />
        <AppTextInput label="Curso" onChangeText={(value) => updateField('course', value)} value={form.course} />
        <AppTextInput label="Semestre" onChangeText={(value) => updateField('semester', value)} value={form.semester} />

        {feedback ? <SuccessBanner>{feedback}</SuccessBanner> : null}
        {error ? <ErrorBanner>{error}</ErrorBanner> : null}

        <AppButton disabled={isLoading} label={isLoading ? 'Salvando...' : 'Salvar disciplina'} onPress={handleSubmit} />
      </FormSection>

      <FormSection>
        <FormHelper>Vinculos administrativos.</FormHelper>
        <AppTextInput keyboardType="numeric" label="ID da disciplina" onChangeText={setSelectedDisciplineId} value={selectedDisciplineId} />
        <AppTextInput keyboardType="numeric" label="ID do professor" onChangeText={setSelectedProfessorId} value={selectedProfessorId} />
        <AppButton label="Vincular professor" onPress={handleAssignProfessor} variant="secondary" />
        <AppTextInput keyboardType="numeric" label="ID do aluno" onChangeText={setSelectedStudentId} value={selectedStudentId} />
        <AppButton label="Vincular aluno" onPress={handleAssignStudent} variant="ghost" />
      </FormSection>

      <FormSection>
        <FormHelper>Professores disponiveis</FormHelper>
        {professors.map((professor) => (
          <DataMeta key={professor.id}>
            ID {professor.id}: {professor.nome || professor.name} - {professor.email}
          </DataMeta>
        ))}
      </FormSection>

      <FormSection>
        <FormHelper>Alunos disponiveis</FormHelper>
        {students.map((student) => (
          <DataMeta key={student.id}>
            ID {student.id}: {student.nome || student.name} - matricula {student.matricula || student.registration}
          </DataMeta>
        ))}
      </FormSection>

      {disciplines.map((discipline) => (
        <DataCard key={discipline.id}>
          <DataTitle>ID {discipline.id}: {discipline.nome}</DataTitle>
          <DataMeta>
            {discipline.curso} | {discipline.semestre} | {discipline.carga_horaria}h
          </DataMeta>
          <DataMeta>Professor: {discipline.professor_nome || 'Nenhum professor vinculado'}</DataMeta>
          <ActionRow>
            <AppButton label="Remover" onPress={() => removeDiscipline(discipline)} variant="ghost" />
          </ActionRow>
        </DataCard>
      ))}
    </ScreenContainer>
  );
}
