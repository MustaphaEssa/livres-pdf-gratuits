"use client";

/** Menu des pays des programmes (accueil et page /preparer) : natif, donc complet et lisible sur mobile. */
export default function CountrySelect({
  label,
  countries,
  value,
  onChange,
}: {
  label: string;
  countries: string[];
  value: string;
  onChange: (country: string) => void;
}) {
  return (
    <label className="country-select">
      <span>{label}</span>
      <span className="country-select-box">
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          {countries.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </span>
    </label>
  );
}
