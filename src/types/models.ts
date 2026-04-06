export type User = {
  name: string;
  credential: string;
};

export type StudentRecord = {
  name: string;
  registration: string;
  course: string;
  email: string;
  phone: string;
  cep: string;
  address: string;
  city: string;
  state: string;
};

export type ProfessorRecord = {
  name: string;
  degree: string;
  specialty: string;
  teachingExperience: string;
  email: string;
};

export type SubjectRecord = {
  name: string;
  workload: string;
  professor: string;
  course: string;
  semester: string;
};

export type ReportEntry = {
  id: string;
  discipline: string;
  grade1: number;
  grade2: number;
  average: number;
  status: 'Aprovado' | 'Recuperacao' | 'Reprovado';
};
