import { useTheme } from './ThemeContext.jsx';

function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme, THEMES } = useTheme();
  const isDark = theme === THEMES.DARK;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`btn btn-outline-secondary btn-sm ${className}`}
      aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      title={isDark ? 'Tema claro' : 'Tema oscuro'}
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}

export default ThemeToggle;
