import { Search, X } from "lucide-react";

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  onClear,
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  onClear: () => void;
}) {
  return (
    <div className="searchbar">
      <input
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar modelos… (ej. car, robot, house)"
        onKeyDown={(e) => e.key === "Enter" && onSubmit()}
      />
      {value && (
        <button className="btn btn-ghost" aria-label="Limpiar" onClick={onClear}>
          <X size={16} />
          Limpiar
        </button>
      )}
      <button className="btn btn-primary" onClick={onSubmit}>
        <Search size={18} />
        Buscar
      </button>
    </div>
  );
}
