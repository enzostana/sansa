import Image from "next/image";
import { LinkedInEmbed } from "@/components/linkedin-embed";
import { ProjectGallery } from "@/components/project-gallery";
import { linkedInPosts } from "@/lib/linkedin-posts";

export function LinkedInPosts() {
  if (!linkedInPosts.length) return null;

  return (
    <section className="wrap content-section linkedin-posts" id="linkedin" aria-labelledby="linkedin-titulo">
      <h2 className="section-title" id="linkedin-titulo">Publicações no LinkedIn</h2>
      <ol>
        {linkedInPosts.map(({ id, url, date, dateLabel, excerpt, embedUrl, embedHeight, inlineEmbed, gallery }) => (
          <li key={id} id={`post-${id}`}>
            <time dateTime={date}>{dateLabel}</time>
            <div className="linkedin-post">
              <p>{excerpt}</p>
              <a className="text-link" href={url} aria-label={`Ler no LinkedIn a publicação de ${dateLabel}`}>Ler no LinkedIn</a>
              {embedUrl && <LinkedInEmbed url={embedUrl} date={dateLabel} height={embedHeight} inline={inlineEmbed} />}
              {gallery && (
                <div className="linkedin-gallery">
                  <ProjectGallery label={gallery.label}>
                    {gallery.photos.map((src, index) => (
                      <div className="project-visual project-photo" key={src}>
                        <Image src={src} alt={`${gallery.label}, foto ${index + 1}`} sizes="(min-width: 48rem) 34rem, 91vw" fill />
                      </div>
                    ))}
                  </ProjectGallery>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
