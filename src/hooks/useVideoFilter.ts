"use client";

import { useMemo, useState } from "react";
import type {
  VideoCategory,
  VideoFormatType,
  YouTubeVideoItem,
} from "@/data/videos";

const ITEMS_PER_PAGE = 12;

export function getPaginationNumbers(
  currentPage: number,
  totalPages: number
): (number | "...")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages: (number | "...")[] = [1];
  if (currentPage > 3) pages.push("...");
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (currentPage < totalPages - 2) pages.push("...");
  pages.push(totalPages);
  return pages;
}

export function useVideoFilter(videos: YouTubeVideoItem[]) {
  const [formatFilter, setFormatFilter] = useState<"all" | VideoFormatType>(
    "all"
  );
  const [topicFilter, setTopicFilter] = useState<"All Topics" | VideoCategory>(
    "All Topics"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const formatCounts = useMemo(() => {
    const videoCount = videos.filter((v) => v.videoType === "video").length;
    const shortCount = videos.filter((v) => v.videoType === "short").length;
    return {
      all: videos.length,
      video: videoCount,
      short: shortCount,
    };
  }, [videos]);

  const filteredVideos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return videos.filter((video) => {
      if (formatFilter !== "all" && video.videoType !== formatFilter) {
        return false;
      }
      if (topicFilter !== "All Topics" && video.category !== topicFilter) {
        return false;
      }
      if (query) {
        const haystack =
          `${video.title} ${video.category} ${video.videoType}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [videos, formatFilter, topicFilter, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredVideos.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedVideos = filteredVideos.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );
  const pageNumbers = getPaginationNumbers(safePage, totalPages);

  function updateFormat(next: "all" | VideoFormatType) {
    setFormatFilter(next);
    setCurrentPage(1);
  }

  function updateTopic(next: "All Topics" | VideoCategory) {
    setTopicFilter(next);
    setCurrentPage(1);
  }

  function updateSearch(value: string) {
    setSearchQuery(value);
    setCurrentPage(1);
  }

  function resetFilters() {
    setFormatFilter("all");
    setTopicFilter("All Topics");
    setSearchQuery("");
    setCurrentPage(1);
  }

  return {
    formatFilter,
    topicFilter,
    searchQuery,
    formatCounts,
    filteredVideos,
    paginatedVideos,
    safePage,
    totalPages,
    startIndex,
    itemsPerPage: ITEMS_PER_PAGE,
    pageNumbers,
    setCurrentPage,
    updateFormat,
    updateTopic,
    updateSearch,
    resetFilters,
  };
}
