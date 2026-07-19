import { useAppSelector } from '../redux/hooks';
import { lightTheme, darkTheme, AppTheme } from '../utils/theme';

export function useTheme(): AppTheme {
  const isDark = useAppSelector(state => state.theme.isDark);
  return isDark ? darkTheme : lightTheme;
}
