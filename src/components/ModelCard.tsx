import type { SketchfabModel, SketchfabThumbnail } from "../types/sketchfab";
import { ExternalLink, Heart } from "lucide-react";

export default function ModelCard({ m }: { m: SketchfabModel }) {
  const images = m.thumbnails?.images ?? [];
  const thumb =
    images.length > 0
      ? [...images].sort(
          (a: SketchfabThumbnail, b: SketchfabThumbnail) => b.width - a.width
        )[0].url
      : "https://placehold.co/800x500?text=No+Image";

  return (
    <article className="card fade-up">
      <div className="thumb-wrap">
        <img src={thumb} alt={m.name} loading="lazy" />
        <div className="thumb-gradient" />
      </div>

      <div className="card-body">
        <h3 title={m.name}>{m.name}</h3>
        <p className="muted">por {m.user?.displayName ?? "Autor desconocido"}</p>

        <div className="card-actions">
          <a
            className="btn btn-primary btn-sm"
            href={m.viewerUrl}
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={16} />
            Ver modelo
          </a>

          <button className="btn btn-outline btn-sm" title="Me gusta">
            <Heart size={16} />
            {m.likeCount ?? 0}
          </button>
        </div>
      </div>
    </article>
  );
}
