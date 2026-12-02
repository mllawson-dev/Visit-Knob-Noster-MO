import "./EditorialPhoto.css";

export default function EditorialPhoto({ photo, className = "", eager = false }) {
  return (
    <figure className={`destination-photo ${className}`}>
      <img src={photo.url} srcSet={photo.srcSet} sizes={photo.srcSet ? (className.includes("hero-photo") ? "100vw" : "(max-width: 700px) 100vw, 60vw") : undefined} width={photo.width} height={photo.height} alt={photo.alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} style={{ objectPosition: photo.position }} />
      <figcaption><a href={photo.creditUrl} target="_blank" rel="noreferrer">{photo.creditPrefix || "Photo"}: {photo.credit}</a></figcaption>
    </figure>
  );
}
