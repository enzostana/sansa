"use client";

import { useState } from "react";

export function LinkedInEmbed({ url, date, height, inline }: { url: string; date: string; height?: number; inline?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const frame = <iframe src={url} title={`Publicação do LinkedIn de ${date}`} loading="lazy" style={height ? { height } : undefined} />;

  if (inline) return <div className="linkedin-embed">{frame}</div>;

  return (
    <details className="linkedin-embed" onToggle={(event) => {
      if (event.currentTarget.open) setLoaded(true);
    }}>
      <summary>Ver publicação incorporada</summary>
      {loaded && frame}
    </details>
  );
}
