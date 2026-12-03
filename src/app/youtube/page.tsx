import type { Metadata } from "next";
import { YouTubePageView } from "@/components/pages";
import { siteConfig } from "@/config/site";
import { getChannelVideos } from "@/services";

export const metadata: Metadata = {
  title: `YouTube Channel | ${siteConfig.name}`,
  description:
    "Watch electrical engineering videos, motor troubleshooting, VFD guides, earthing procedures, and solar tips from SUN ELECTRICAL (@sunelectrical).",
};

export default async function YouTubePage() {
  const videos = await getChannelVideos();
  return <YouTubePageView videos={videos} />;
}
