import rawChannelVideos from "@/data/channelVideos.json";

export type VideoFormatType = "video" | "short";

export type VideoCategory =
  | "Industrial & VFD"
  | "Motor & Testing"
  | "Electrical Safety"
  | "Solar & Wiring";

export interface YouTubeVideoItem {
  id: string;
  youtubeVideoId: string;
  title: string;
  videoType: VideoFormatType;
  duration: string;
  category: VideoCategory;
  publishedAt: string;
  publishedText: string;
  watchUrl: string;
  thumbnailUrl: string;
  relatedServiceName: string;
}

interface RawVideoRecord {
  videoId: string;
  title: string;
  videoType: string;
  duration: string;
  publishedAt: string;
  publishedText: string;
}

export const youtubeChannelConfig = {
  channelName: "SUN ELECTRICAL",
  channelHandle: "@sunelectrical",
  channelId: "UCXnatWZzkM0TFKC-c7v64kg",
  channelUrl:
    process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_URL ||
    "https://www.youtube.com/@sunelectrical",
  rssFeedUrl:
    "https://www.youtube.com/feeds/videos.xml?channel_id=UCXnatWZzkM0TFKC-c7v64kg",
  uploadsPlaylistId: "UUXnatWZzkM0TFKC-c7v64kg",
  tagline:
    "Practical electrical engineering tutorials, motor fault rectification, VFD programming, protection relays, earthing, testing instruments, and solar guides.",
} as const;

export function inferVideoCategory(title: string): VideoCategory {
  const lower = title.toLowerCase();
  if (
    lower.includes("motor") ||
    lower.includes("megger") ||
    lower.includes("fluke") ||
    lower.includes("phase sequence") ||
    lower.includes("tester") ||
    lower.includes("clamp") ||
    lower.includes("multimeter") ||
    lower.includes("pump") ||
    lower.includes("compressor")
  ) {
    return "Motor & Testing";
  }
  if (
    lower.includes("vfd") ||
    lower.includes("relay") ||
    lower.includes("switchgear") ||
    lower.includes("plc") ||
    lower.includes("acb") ||
    lower.includes("mccb") ||
    lower.includes("panel") ||
    lower.includes("chiller") ||
    lower.includes("transformer") ||
    lower.includes("dg") ||
    lower.includes("ups")
  ) {
    return "Industrial & VFD";
  }
  if (
    lower.includes("earthing") ||
    lower.includes("shock") ||
    lower.includes("safety") ||
    lower.includes("scb") ||
    lower.includes("loto") ||
    lower.includes("arc") ||
    lower.includes("fire")
  ) {
    return "Electrical Safety";
  }
  return "Solar & Wiring";
}

export function inferRelatedService(category: VideoCategory): string {
  switch (category) {
    case "Motor & Testing":
      return "0.5 HP – 2 HP Motor Servicing";
    case "Industrial & VFD":
      return "Industrial Panel & MCB Setup";
    case "Electrical Safety":
      return "Commercial & Factory Wiring";
    case "Solar & Wiring":
      return "Switches, Plugs & MCB Units";
  }
}

export function buildWatchUrl(videoId: string, videoType: VideoFormatType): string {
  return videoType === "short"
    ? `https://www.youtube.com/shorts/${videoId}`
    : `https://www.youtube.com/watch?v=${videoId}`;
}

export const seededYouTubeVideos: YouTubeVideoItem[] = (
  rawChannelVideos as RawVideoRecord[]
).map((item) => {
  const videoType: VideoFormatType =
    item.videoType === "short" ? "short" : "video";
  const category = inferVideoCategory(item.title);
  return {
    id: item.videoId,
    youtubeVideoId: item.videoId,
    title: item.title,
    videoType,
    duration: item.duration || (videoType === "short" ? "Short" : ""),
    category,
    publishedAt: item.publishedAt || "",
    publishedText: item.publishedText || "",
    watchUrl: buildWatchUrl(item.videoId, videoType),
    thumbnailUrl: `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`,
    relatedServiceName: inferRelatedService(category),
  };
});
