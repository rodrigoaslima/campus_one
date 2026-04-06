import { ButtonLabel, ButtonRoot } from './AppButton.styles';

type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
};

export function AppButton({
  label,
  onPress,
  variant = 'primary',
}: AppButtonProps) {
  return (
    <ButtonRoot onPress={onPress} variant={variant}>
      <ButtonLabel variant={variant}>{label}</ButtonLabel>
    </ButtonRoot>
  );
}
