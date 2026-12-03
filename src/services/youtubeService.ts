import {
  buildWatchUrl,
  inferRelatedService,
  inferVideoCategory,
  seededYouTubeVideos,
  youtubeChannelConfig,
  type VideoFormatType,
  type YouTubeVideoItem,
} from "@/data/videos";

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function parseYouTubeAtomFeed(
  xml: string,
  seededMap: Map<string, YouTubeVideoItem>
): YouTubeVideoItem[] {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  const parsed: YouTubeVideoItem[] = [];

  for (const entry of entries) {
    const idMatch = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    const titleMatch = entry.match(/<title>([\s\S]*?)<\/title>/);
    const publishedMatch = entry.match(/<published>([^<]+)<\/published>/);
    const linkMatch = entry.match(/<link[^>]+href="([^"]+)"/);

    if (!idMatch || !titleMatch) continue;

    const videoId = idMatch[1].trim();
    const title = decodeXmlEntities(titleMatch[1].trim());
    const publishedAt = publishedMatch?.[1]?.trim() ?? "";
    const existing = seededMap.get(videoId);
    const linkHref = linkMatch?.[1] ?? "";
    const inferredType: VideoFormatType =
      existing?.videoType ??
      (linkHref.includes("/shorts/") ||
      title.toLowerCase().includes("#short")
        ? "short"
        : "video");
    const category = inferVideoCategory(title);

    parsed.push({
      id: videoId,
      youtubeVideoId: videoId,
      title,
      videoType: inferredType,
      duration: existing?.duration || (inferredType === "short" ? "Short" : ""),
      category,
      publishedAt,
      publishedText: existing?.publishedText || "",
      watchUrl: buildWatchUrl(videoId, inferredType),
      thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      relatedServiceName: inferRelatedService(category),
    });
  }

  return parsed;
}

/**
 * Fetches latest uploads from https://www.youtube.com/@sunelectrical
 * via the live YouTube RSS feed (revalidated every hour) and merges any
 * brand-new uploads ahead of the full channel catalog.
 */
export async function getChannelVideos(): Promise<YouTubeVideoItem[]> {
  const seededMap = new Map(
    seededYouTubeVideos.map((video) => [video.youtubeVideoId, video])
  );

  try {
    const response = await fetch(youtubeChannelConfig.rssFeedUrl, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });

    if (!response.ok) {
      return seededYouTubeVideos;
    }

    const xml = await response.text();
    const liveVideos = parseYouTubeAtomFeed(xml, seededMap);

    if (liveVideos.length === 0) {
      return seededYouTubeVideos;
    }

    const sortedLive = [...liveVideos].sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );

    const liveById = new Map(sortedLive.map((v) => [v.youtubeVideoId, v]));
    const brandNewUploads = sortedLive.filter(
      (v) => !seededMap.has(v.youtubeVideoId)
    );

    const updatedSeeded = seededYouTubeVideos.map(
      (item) => liveById.get(item.youtubeVideoId) ?? item
    );

    return [...brandNewUploads, ...updatedSeeded];
  } catch {
    return seededYouTubeVideos;
  }
}
