import { useTheme } from "../contexts/ThemeContext";

const paths = {
  // sol
  light: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM11 1h2v4h-2ZM11 19h2v4h-2ZM1 11h4v2H1ZM19 11h4v2h-4ZM4.9 3.5l2.8 2.8-1.4 1.4-2.8-2.8ZM17.7 16.3l2.8 2.8-1.4 1.4-2.8-2.8ZM19.1 3.5l1.4 1.4-2.8 2.8-1.4-1.4ZM6.3 16.3l1.4 1.4-2.8 2.8-1.4-1.4Z",
  // lua
  dark: "M21 14.5A9 9 0 0 1 9.5 3 9 9 0 1 0 21 14.5Z",
};

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  const label = next === "dark" ? "Ativar modo escuro" : "Ativar modo claro";

  return (
    <button className="theme-toggle" onClick={toggleTheme} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d={paths[next]} />
      </svg>
    </button>
  );
}
