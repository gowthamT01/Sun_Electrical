"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Youtube,
  Play,
  ExternalLink,
  MessageCircle,
  Calendar,
  X,
  CheckCircle2,
  Search,
  Sparkles,
  Film,
  Clapperboard,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  youtubeChannelConfig,
  type VideoCategory,
  type VideoFormatType,
  type YouTubeVideoItem,
} from "@/data/videos";
import { useVideoFilter } from "@/hooks";
import { getWhatsAppEnquiryUrl } from "@/services";
import {
  CustomDropdown,
  FilterPills,
  WhatsAppButton,
  type DropdownOption,
  type FilterPillItem,
} from "@/components/common";

const formatOptions: readonly {
  value: "all" | VideoFormatType;
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "video", label: "Videos" },
  { value: "short", label: "Shorts" },
];

const topicCategories: readonly ("All Topics" | VideoCategory)[] = [
  "All Topics",
  "Industrial & VFD",
  "Motor & Testing",
  "Electrical Safety",
  "Solar & Wiring",
];

const topicDropdownOptions: readonly DropdownOption<
  "All Topics" | VideoCategory
>[] = topicCategories.map((topic) => ({
  label: topic,
  value: topic,
}));

function formatPublishedLabel(video: YouTubeVideoItem): string {
  if (video.publishedAt) {
    const date = new Date(video.publishedAt);
    if (!Number.isNaN(date.getTime())) {
      return new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(date);
    }
  }
  return video.publishedText;
}

interface YouTubePageViewProps {
  videos: YouTubeVideoItem[];
}

export function YouTubePageView({ videos }: YouTubePageViewProps) {
  const {
    formatFilter,
    topicFilter,
    searchQuery,
    formatCounts,
    filteredVideos,
    paginatedVideos,
    safePage,
    totalPages,
    startIndex,
    itemsPerPage,
    pageNumbers,
    setCurrentPage,
    updateFormat,
    updateTopic,
    updateSearch,
    resetFilters,
  } = useVideoFilter(videos);

  const [activeVideo, setActiveVideo] = useState<YouTubeVideoItem | null>(null);
  const gridTopRef = useRef<HTMLDivElement>(null);

  const recentVideo = videos[0] ?? null;

  const formatFilterItems: readonly FilterPillItem<"all" | VideoFormatType>[] =
    formatOptions.map((option) => ({
      label: option.label,
      value: option.value,
      count: formatCounts[option.value],
      icon:
        option.value === "video" ? (
          <Film className="w-3.5 h-3.5" />
        ) : option.value === "short" ? (
          <Clapperboard className="w-3.5 h-3.5" />
        ) : undefined,
    }));

  const topicFilterItems: readonly FilterPillItem<
    "All Topics" | VideoCategory
  >[] = topicCategories.map((cat) => ({ label: cat, value: cat }));

  function goToPage(page: number) {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    gridTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="bg-brand-bg">
      {/* 1. Channel Banner Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl bg-brand-surface border border-brand-border p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <Image
              src="/images/sun-electrical-logo.png"
              alt={`${siteConfig.name} YouTube channel`}
              width={72}
              height={72}
              className="w-18 h-18 rounded-full object-cover ring-2 ring-brand-border shrink-0"
            />
            <div className="space-y-2">
              <a
                href={youtubeChannelConfig.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-surface-alt border border-brand-border text-xs font-medium text-brand-text hover:border-brand-accent transition-colors"
              >
                <Youtube className="w-3.5 h-3.5 text-brand-danger" />
                <span>{youtubeChannelConfig.channelHandle}</span>
                <ExternalLink className="w-3 h-3 text-brand-muted" />
              </a>

              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
                {youtubeChannelConfig.channelName} — YouTube Channel
              </h1>

              <p className="text-sm sm:text-base text-brand-muted max-w-2xl leading-relaxed">
                {youtubeChannelConfig.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs text-brand-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-success" />
                  {formatCounts.all} Total Uploads ({formatCounts.video} Videos •{" "}
                  {formatCounts.short} Shorts)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-success" />
                  Auto-Syncs New Channel Uploads
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={youtubeChannelConfig.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-accent text-white text-sm font-semibold hover:bg-brand-accent-hover transition-colors shadow-xs"
            >
              <Youtube className="w-4 h-4" />
              <span>Visit Channel</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <WhatsAppButton
              label="Ask on WhatsApp"
              variant="secondary"
              className="!py-3 !bg-brand-surface-alt hover:!bg-brand-bg"
              message={`Hello ${siteConfig.name}, I watched your YouTube videos (@sunelectrical) and would like to enquire about electrical services.`}
            />
          </div>
        </motion.div>
      </section>

      {/* 2. Recent Uploaded Video Spotlight */}
      {recentVideo && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-brand-accent" />
            <h2 className="text-lg font-bold tracking-tight text-brand-text">
              Recent Uploaded Video
            </h2>
          </div>

          <div className="rounded-2xl bg-brand-surface border border-brand-border p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 relative h-56 sm:h-64 rounded-xl bg-brand-surface-alt border border-brand-border overflow-hidden group">
              <Image
                src={recentVideo.thumbnailUrl}
                alt={recentVideo.title}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover group-hover:scale-103 transition-transform duration-300"
              />
              <button
                type="button"
                onClick={() => setActiveVideo(recentVideo)}
                aria-label={`Play recent upload: ${recentVideo.title}`}
                className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/35 transition-colors cursor-pointer"
              >
                <span className="w-14 h-14 rounded-full bg-brand-bg/95 border border-brand-border shadow-md flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-accent group-hover:text-white group-hover:border-brand-accent transition-all">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </span>
              </button>

              <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-accent text-white text-[11px] font-semibold shadow-xs">
                <Sparkles className="w-3 h-3" />
                <span>Recent</span>
              </span>

              <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-brand-primary/90 text-white text-[11px] font-semibold uppercase">
                {recentVideo.videoType === "short"
                  ? "Short"
                  : recentVideo.duration || "Video"}
              </span>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="px-2.5 py-1 rounded-full bg-brand-surface-alt border border-brand-border font-semibold text-brand-text">
                  {recentVideo.category}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-brand-bg border border-brand-border font-medium text-brand-muted">
                  {recentVideo.videoType === "short"
                    ? "YouTube Short"
                    : "Full Video"}
                </span>
                {formatPublishedLabel(recentVideo) && (
                  <span className="inline-flex items-center gap-1 text-brand-muted">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{formatPublishedLabel(recentVideo)}</span>
                  </span>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-brand-text leading-snug">
                {recentVideo.title}
              </h3>

              <p className="text-sm text-brand-muted leading-relaxed">
                Latest upload from{" "}
                <span className="font-semibold text-brand-text">
                  {youtubeChannelConfig.channelHandle}
                </span>
                . Watch inline right here or open directly on YouTube.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveVideo(recentVideo)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-accent text-white text-sm font-semibold hover:bg-brand-accent-hover transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Play Recent Video</span>
                </button>

                <a
                  href={recentVideo.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-brand-border bg-brand-surface-alt text-sm font-semibold text-brand-text hover:bg-brand-bg transition-colors"
                >
                  <Youtube className="w-4 h-4 text-brand-danger" />
                  <span>Watch on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-brand-border" />
      </div>

      {/* 3. Filter, Search & Paginated Video Library */}
      <section
        ref={gridTopRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-20"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-brand-text">
              All Channel Videos &amp; Shorts ({filteredVideos.length})
            </h2>
            <p className="mt-1 text-sm text-brand-muted">
              Filter by Videos or Shorts, search by title, or browse topics.
            </p>
          </div>

          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 text-brand-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => updateSearch(e.target.value)}
              placeholder="Search videos (e.g. VFD, Motor, Megger, Solar)..."
              aria-label="Search channel videos"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-brand-surface border border-brand-border text-sm text-brand-text placeholder:text-brand-subtle focus:outline-none focus:border-brand-accent transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => updateSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-brand-muted hover:text-brand-text hover:bg-brand-surface-alt cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-5 border-b border-brand-border">
          <FilterPills
            items={formatFilterItems}
            selected={formatFilter}
            onChange={updateFormat}
            variant="card"
          />

          <div className="sm:hidden">
            <CustomDropdown
              mode="select"
              label="Select Topic"
              selectedValue={topicFilter}
              onSelect={(value) => updateTopic(value)}
              options={topicDropdownOptions}
              menuWidthClass="w-full"
              triggerClassName="w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl border border-brand-border bg-brand-surface text-xs font-semibold text-brand-text cursor-pointer"
            />
          </div>

          <div className="hidden sm:block">
            <FilterPills
              items={topicFilterItems}
              selected={topicFilter}
              onChange={updateTopic}
              variant="pill"
            />
          </div>
        </div>

        {paginatedVideos.length === 0 ? (
          <div className="rounded-2xl bg-brand-surface border border-brand-border p-10 text-center space-y-3">
            <p className="text-base font-semibold text-brand-text">
              No videos matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-brand-muted">
              Try a different keyword or reset your filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center px-4 py-2 rounded-xl bg-brand-accent text-white text-xs font-semibold hover:bg-brand-accent-hover cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {paginatedVideos.map((video) => {
              const dateLabel = formatPublishedLabel(video);
              const serviceWhatsAppUrl = getWhatsAppEnquiryUrl(
                `Hello ${siteConfig.name}, I watched "${video.title}" and would like help with ${video.relatedServiceName}.`
              );

              return (
                <article
                  key={video.id}
                  className="group flex flex-col justify-between rounded-2xl bg-brand-surface border border-brand-border p-4 transition-colors hover:border-brand-accent/60"
                >
                  <div>
                    <div className="relative h-48 rounded-xl bg-brand-surface-alt border border-brand-border/80 overflow-hidden mb-3.5">
                      <Image
                        src={video.thumbnailUrl}
                        alt={video.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-103 transition-transform duration-300"
                      />

                      <button
                        type="button"
                        onClick={() => setActiveVideo(video)}
                        aria-label={`Play ${video.title}`}
                        className="absolute inset-0 flex items-center justify-center bg-black/15 hover:bg-black/30 transition-colors cursor-pointer"
                      >
                        <span className="w-12 h-12 rounded-full bg-brand-bg/95 border border-brand-border shadow-md flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-accent group-hover:text-white group-hover:border-brand-accent transition-all">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </span>
                      </button>

                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-brand-bg/95 border border-brand-border text-[11px] font-semibold text-brand-text">
                        {video.category}
                      </span>

                      <span
                        className={`absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                          video.videoType === "short"
                            ? "bg-brand-accent text-white"
                            : "bg-brand-primary/90 text-white"
                        }`}
                      >
                        {video.videoType === "short"
                          ? "Short"
                          : video.duration || "Video"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[11px] text-brand-subtle">
                      <span>
                        {video.videoType === "short"
                          ? "YouTube Short"
                          : "YouTube Video"}
                      </span>
                      {dateLabel && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{dateLabel}</span>
                        </span>
                      )}
                    </div>

                    <h3 className="mt-1.5 text-[15px] font-semibold text-brand-text leading-snug line-clamp-2">
                      <a
                        href={video.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-brand-accent transition-colors"
                      >
                        {video.title}
                      </a>
                    </h3>
                  </div>

                  <div className="mt-4 pt-3 border-t border-brand-border/70 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveVideo(video)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-brand-border bg-brand-surface-alt text-brand-text font-semibold text-xs hover:bg-brand-accent hover:border-brand-accent hover:text-white transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Play</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={video.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-brand-border bg-brand-bg text-brand-text font-medium text-xs hover:border-brand-accent hover:text-brand-accent transition-colors"
                      >
                        <Youtube className="w-3.5 h-3.5 text-brand-danger" />
                        <span>Watch on YouTube</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>

                      <a
                        href={serviceWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Enquire via WhatsApp"
                        className="inline-flex items-center justify-center p-1.5 rounded-lg border border-brand-border bg-brand-bg text-brand-muted hover:text-brand-accent hover:border-brand-accent transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-10 pt-6 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-brand-muted">
              Showing{" "}
              <span className="font-semibold text-brand-text">
                {startIndex + 1}
              </span>
              –
              <span className="font-semibold text-brand-text">
                {Math.min(startIndex + itemsPerPage, filteredVideos.length)}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-brand-text">
                {filteredVideos.length}
              </span>{" "}
              items (Page {safePage} of {totalPages})
            </p>

            <nav
              aria-label="Videos pagination"
              className="flex flex-wrap items-center gap-1.5"
            >
              <button
                type="button"
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage === 1}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-brand-border bg-brand-surface text-xs font-semibold text-brand-text hover:bg-brand-surface-alt disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>

              {pageNumbers.map((page, idx) =>
                page === "..." ? (
                  <span
                    key={`ellipsis-${idx}`}
                    className="px-2 py-1 text-xs text-brand-subtle"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={page}
                    type="button"
                    onClick={() => goToPage(page)}
                    aria-current={page === safePage ? "page" : undefined}
                    className={`min-w-8 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                      page === safePage
                        ? "bg-brand-accent text-white border-brand-accent"
                        : "bg-brand-surface text-brand-text border-brand-border hover:bg-brand-surface-alt"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage === totalPages}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-brand-border bg-brand-surface text-xs font-semibold text-brand-text hover:bg-brand-surface-alt disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </nav>
          </div>
        )}
      </section>

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-brand-surface border border-brand-border overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-brand-border gap-4">
              <h3 className="text-sm sm:text-base font-semibold text-brand-text truncate">
                {activeVideo.title}
              </h3>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeVideo.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-brand-border bg-brand-bg text-xs font-semibold text-brand-text hover:border-brand-accent hover:text-brand-accent"
                >
                  <span>Open in YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="p-1.5 rounded-lg bg-brand-surface-alt border border-brand-border text-brand-text hover:bg-brand-bg cursor-pointer"
                  aria-label="Close video player"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="aspect-video bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeVideoId}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
