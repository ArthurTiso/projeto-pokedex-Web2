// Aceita tipos simples ou duplos, ex.: "Grass/Poison"
export default function TypeBadges({ type }) {
  return (
    <span className="badges">
      {type.split("/").map((t) => (
        <span key={t} className={`badge type-${t.trim().toLowerCase()}`}>{t.trim()}</span>
      ))}
    </span>
  );
}
