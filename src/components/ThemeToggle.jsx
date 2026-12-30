import { MdDarkMode, MdLightMode } from 'react-icons/md';
import { useTheme } from '../hooks/useTheme';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="icon-button theme-toggle"
    >
      <span className="inline-flex items-center justify-center">
        {isDark ? <MdLightMode size={20} /> : <MdDarkMode size={20} />}
      </span>
    </button>
  );
}
