import entries from "@/content/linkedin-posts.json";

type Entry = {
  url: string;
  date: string;
  excerpt: string;
  embedUrl?: string;
  embedHeight?: number;
  inlineEmbed?: boolean;
  gallery?: { label: string; photos: string[] };
};

function readLinkedInUrl(value: string) {
  const url = new URL(value);

  if (
    url.protocol !== "https:" ||
    !/^(?:[a-z]{2,3}\.)?linkedin\.com$/.test(url.hostname) ||
    url.username || url.password || url.port
  ) {
    throw new Error("Use uma URL HTTPS oficial do LinkedIn.");
  }

  url.search = "";
  url.hash = "";
  return url;
}

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function prepareLinkedInPosts(posts: Entry[]) {
  const seen = new Set<string>();

  return posts.map(({ url, date, excerpt, embedUrl, embedHeight, inlineEmbed, gallery }) => {
    const post = readLinkedInUrl(url);
    const id = post.pathname.match(/^\/posts\/[^/]+-activity-(\d+)(?:-[\w-]+)?\/?$/)?.[1]
      ?? post.pathname.match(/^\/feed\/update\/urn:li:(?:activity|share|ugcPost):(\d+)\/?$/)?.[1];

    if (!id) throw new Error(`Link de publicação do LinkedIn inválido: ${url}`);
    if (seen.has(id)) throw new Error(`Publicação duplicada no LinkedIn: ${id}`);
    seen.add(id);

    const parsedDate = new Date(date);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(+parsedDate) || parsedDate.toISOString().slice(0, 10) !== date) {
      throw new Error(`Data de publicação inválida: ${date}`);
    }
    if (!excerpt.trim()) throw new Error(`Informe o trecho da publicação ${id}.`);

    const embed = embedUrl ? readLinkedInUrl(embedUrl) : undefined;
    if (embed && !/^\/embed\/feed\/update\/urn:li:(?:activity|share|ugcPost):\d+\/?$/.test(embed.pathname)) {
      throw new Error(`Use o endereço de incorporação fornecido pelo LinkedIn para ${id}.`);
    }
    if (embed?.pathname.includes("urn:li:activity:") && !embed.pathname.endsWith(`:${id}`) && !embed.pathname.endsWith(`:${id}/`)) {
      throw new Error(`A incorporação não corresponde à publicação ${id}.`);
    }
    if (embedHeight !== undefined && (!Number.isSafeInteger(embedHeight) || embedHeight <= 0)) {
      throw new Error(`Informe uma altura inteira em pixels para a incorporação ${id}.`);
    }

    return { id, url: post.href, date, dateLabel: dateFormat.format(parsedDate), excerpt: excerpt.trim(), embedUrl: embed?.href, embedHeight, inlineEmbed, gallery };
  }).sort((a, b) => b.date.localeCompare(a.date));
}

export const linkedInPosts = prepareLinkedInPosts(entries);
