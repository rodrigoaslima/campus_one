import { useEffect, useState } from 'react';
import { useWindowDimensions } from 'react-native';

import { AppButton } from '../components/AppButton';
import { AppTextInput } from '../components/AppTextInput';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAuth } from '../hooks/useAuth';
import {
  ErrorBanner,
  FormCard,
  FormSubtitle,
  FormTitle,
  NewsBadge,
  NewsCard,
  NewsDate,
  NewsDescription,
  NewsDot,
  NewsDots,
  NewsScroll,
  NewsTitle,
} from './LoginScreen.styles';

type LoginErrors = {
  credential?: string;
  password?: string;
};

export function LoginScreen() {
  const { login } = useAuth();
  const { width } = useWindowDimensions();
  const [credential, setCredential] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginErrors>({});
  const [activeNewsIndex, setActiveNewsIndex] = useState(0);

  const newsItems = [
    {
      id: '1',
      badge: 'Comunicado',
      title: 'Periodo de rematricula para o semestre 2026.2 sera aberto na proxima semana.',
      description:
        'Os alunos deverao atualizar dados cadastrais e acompanhar a liberacao das disciplinas diretamente pelo sistema academico.',
      date: 'Atualizado hoje',
    },
    {
      id: '2',
      badge: 'Infraestrutura',
      title: 'Laboratorios de desenvolvimento mobile receberao novo pacote de atualizacao institucional.',
      description:
        'A medida amplia o suporte para projetos integradores, testes de aplicacoes e atividades praticas em sala.',
      date: 'Novidade do campus',
    },
    {
      id: '3',
      badge: 'Academico',
      title: 'Painel de desempenho sera utilizado para acompanhar media, situacao e evolucao das turmas.',
      description:
        'A proposta reforca transparencia academica e facilita o acompanhamento dos registros pelos estudantes e docentes.',
      date: 'Destaque da semana',
    },
  ];

  const newsCardWidth = Math.max(width - 32, 280);

  useEffect(() => {
    if (credential.trim() && password.trim()) {
      setErrors({});
    }
  }, [credential, password]);

  function handleLogin() {
    const nextErrors: LoginErrors = {};

    if (!credential.trim()) {
      nextErrors.credential = 'Informe seu login ou email.';
    }

    if (!password.trim()) {
      nextErrors.password = 'Informe sua senha.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    login({
      credential: credential.trim(),
      password: password.trim(),
    });
  }

  return (
    <ScreenContainer
      includeTopInset
      subtitle="Acesse o ambiente academico com uma interface mais limpa, segura e preparada para crescimento."
      title="Campus One"
    >
      <NewsScroll
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(
            event.nativeEvent.contentOffset.x / newsCardWidth
          );
          setActiveNewsIndex(index);
        }}
      >
        {newsItems.map((item) => (
          <NewsCard key={item.id} style={{ width: newsCardWidth }}>
            <NewsBadge>{item.badge}</NewsBadge>
            <NewsTitle>{item.title}</NewsTitle>
            <NewsDescription>{item.description}</NewsDescription>
            <NewsDate>{item.date}</NewsDate>
          </NewsCard>
        ))}
      </NewsScroll>

      <NewsDots>
        {newsItems.map((item, index) => (
          <NewsDot key={item.id} $active={index === activeNewsIndex} />
        ))}
      </NewsDots>

      <FormCard>
        <FormTitle>Autenticacao</FormTitle>
        <FormSubtitle>
          Entre com suas credenciais para acessar os modulos academicos, acompanhar informacoes institucionais e consultar registros escolares.
        </FormSubtitle>

        <AppTextInput
          autoCapitalize="none"
          autoCorrect={false}
          error={errors.credential}
          label="Login ou Email"
          onChangeText={setCredential}
          placeholder="aluno@faculdade.com"
          value={credential}
        />

        <AppTextInput
          error={errors.password}
          label="Senha"
          onChangeText={setPassword}
          placeholder="Digite sua senha"
          secureTextEntry
          value={password}
        />

        {(errors.credential || errors.password) && (
          <ErrorBanner>Preencha os campos obrigatorios antes de continuar.</ErrorBanner>
        )}

        <AppButton label="Entrar" onPress={handleLogin} />
      </FormCard>
    </ScreenContainer>
  );
}
