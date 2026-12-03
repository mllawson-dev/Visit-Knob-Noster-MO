import { useState } from "react";
import "./EditorialPhoto.css";

export default function EditorialPhoto({ photo, className = "", eager = false, sizes }) {
  const [failed, setFailed] = useState(false);
  const imageSizes = sizes || (className.includes("destination-hero-photo") ? "100vw" : "(max-width: 700px) calc(100vw - 40px), (max-width: 1200px) 50vw, 680px");
  return (
    <figure className={`destination-photo ${className}`} style={{ backgroundColor: photo.color, backgroundImage: photo.placeholder ? `url(${photo.placeholder})` : undefined }}>
      <picture>
        {photo.avifSrcSet && <source type="image/avif" srcSet={photo.avifSrcSet} sizes={imageSizes} />}
        {photo.srcSet && <source type="image/webp" srcSet={photo.srcSet} sizes={imageSizes} />}
        <img src={photo.url} width={photo.width} height={photo.height} alt={photo.alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" style={{ objectPosition: photo.position, objectFit: photo.fit }} onError={() => setFailed(true)} />
      </picture>
      {failed && <span className="photo-unavailable">Photo unavailable · {photo.alt}</span>}
      <figcaption><a href={photo.creditUrl} target="_blank" rel="noreferrer">{photo.creditPrefix || "Photo"}: {photo.credit}</a></figcaption>
    </figure>
  );
}
