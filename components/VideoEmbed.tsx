interface VideoEmbedProps {
  url: string;
  title: string;
  className?: string;
}

interface ResolvedEmbed {
  kind: "iframe" | "video";
  src: string;
}

// Accepts whatever link format the actual recording ends up as — a YouTube
// link (watch, youtu.be, or shorts), a Google Drive share link
// (drive.google.com/file/d/<id>/...), or a direct video file URL — and
// resolves it to the right embed. Falls back to treating anything
// unrecognized as a direct video file.
function resolveEmbed(url: string): ResolvedEmbed {
  const youtubeMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/,
  );
  if (youtubeMatch) {
    return { kind: "iframe", src: `https://www.youtube.com/embed/${youtubeMatch[1]}` };
  }

  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (driveMatch) {
    return { kind: "iframe", src: `https://drive.google.com/file/d/${driveMatch[1]}/preview` };
  }

  return { kind: "video", src: url };
}

export default function VideoEmbed({ url, title, className = "" }: VideoEmbedProps) {
  const { kind, src } = resolveEmbed(url);

  return (
    <div className={`relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-navy-950 ${className}`}>
      {kind === "iframe" ? (
        <iframe
          src={src}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <video src={src} controls className="absolute inset-0 h-full w-full object-cover">
          <track kind="captions" />
        </video>
      )}
    </div>
  );
}
