import type { SketchfabModel } from "../types/sketchfab";
import ModelCard from "./ModelCard";

export default function ModelsGrid({ items }: { items: SketchfabModel[] }) {
  if (!items.length) return <p className="muted">Sin resultados.</p>;
  return (
    <div className="grid">
      {items.map((m) => (
        <ModelCard key={m.uid} m={m} />
      ))}
    </div>
  );
}
