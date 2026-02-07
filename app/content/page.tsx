"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ProtectedRoute } from "@/components/auth";
import { DashboardLayout, PageHeader } from "@/components/layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Play, BookOpen, Clock } from "lucide-react";
import { contentService } from "@/services";
import { Content } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { formatDuration } from "@/lib/utils";

export default function ContentLibraryPage() {
  const router = useRouter();
  const { error } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Content[]>([]);
  const [recommendations, setRecommendations] = useState<Content[]>([]);
  const [topics, setTopics] = useState<string[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [loadingRecs, setLoadingRecs] = useState(true);
  const [loadingTopics, setLoadingTopics] = useState(true);

  useEffect(() => {
    async function loadInitial() {
      try {
        const [recs, topicList] = await Promise.all([
          contentService.getRecommendations(),
          contentService.getTopics(),
        ]);
        setRecommendations(recs);
        setTopics(topicList);
      } catch (err: any) {
        error("Failed to load content", err.message);
      } finally {
        setLoadingRecs(false);
        setLoadingTopics(false);
      }
    }

    loadInitial();
  }, [error]);

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!searchQuery.trim()) return;

    setLoadingSearch(true);
    try {
      const { data } = await contentService.search({
        q: searchQuery.trim(),
        page: 1,
        limit: 24,
        topic: selectedTopic || undefined,
      });
      setSearchResults(data);
    } catch (err: any) {
      error("Search failed", err.message);
    } finally {
      setLoadingSearch(false);
    }
  };

  const handleTopicClick = async (topic: string) => {
    const newTopic = selectedTopic === topic ? null : topic;
    setSelectedTopic(newTopic);

    if (searchQuery.trim()) {
      setLoadingSearch(true);
      try {
        const { data } = await contentService.search({
          q: searchQuery.trim(),
          page: 1,
          limit: 24,
          topic: newTopic || undefined,
        });
        setSearchResults(data);
      } catch (err: any) {
        error("Filter failed", err.message);
      } finally {
        setLoadingSearch(false);
      }
    } else if (newTopic) {
      setLoadingSearch(true);
      try {
        const data = await contentService.discoverByTopic(newTopic);
        setSearchResults(data);
      } catch (err: any) {
        error("Failed to load topic content", err.message);
      } finally {
        setLoadingSearch(false);
      }
    }
  };

  const showSearchResults = searchQuery.trim().length > 0 || selectedTopic;
  const displayContent = showSearchResults ? searchResults : recommendations;

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader
          title="Content Library"
          description="Discover and watch educational videos"
        />

        {/* Search Bar */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <form onSubmit={handleSearch} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search videos, topics, channels..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button type="submit" disabled={loadingSearch}>
                {loadingSearch ? "Searching..." : "Search"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Topic Pills */}
        {topics.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-medium mb-3">Topics</h3>
            <div className="flex flex-wrap gap-2">
              {topics.map((topic) => (
                <Badge
                  key={topic}
                  variant={selectedTopic === topic ? "default" : "outline"}
                  className="cursor-pointer hover:bg-primary/80"
                  onClick={() => handleTopicClick(topic)}
                >
                  {topic}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Content Section Title */}
        <div className="mb-4">
          <h2 className="text-xl font-semibold">
            {showSearchResults
              ? loadingSearch
                ? "Searching..."
                : `Results (${displayContent.length})`
              : "Recommended for you"}
          </h2>
          {showSearchResults && (
            <CardDescription>
              {searchQuery && `Search: "${searchQuery}"`}
              {selectedTopic && ` • Topic: ${selectedTopic}`}
            </CardDescription>
          )}
        </div>

        {/* Content Grid */}
        {loadingRecs && !showSearchResults ? (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <Card key={i}>
                <Skeleton className="aspect-video w-full rounded-t-lg" />
                <CardHeader>
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-4 w-2/3 mt-2" />
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : displayContent.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <BookOpen className="h-20 w-20 text-muted-foreground mb-6" />
              <h3 className="text-xl font-semibold mb-2">No content found</h3>
              <p className="text-muted-foreground text-center max-w-md mb-6">
                {showSearchResults
                  ? "Try a different search or topic filter."
                  : "Recommendations will appear here based on your roadmaps and interests."}
              </p>
              {showSearchResults && (
                <Button variant="outline" onClick={() => setSearchQuery("")}>
                  Clear search
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {displayContent.map((item) => (
              <ContentCard
                key={item.id}
                content={item}
                onClick={() =>
                  router.push(
                    `/content/watch?videoId=${item.videoId || item.id}&id=${item.id}`
                  )
                }
              />
            ))}
          </div>
        )}
      </DashboardLayout>
    </ProtectedRoute>
  );
}

function ContentCard({
  content,
  onClick,
}: {
  content: Content;
  onClick: () => void;
}) {
  return (
    <Card
      className="overflow-hidden hover:border-primary/50 transition-colors cursor-pointer group"
      onClick={onClick}
    >
      <div className="relative aspect-video bg-muted">
        {content.thumbnailUrl ? (
          <img
            src={content.thumbnailUrl}
            alt={content.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Play className="h-12 w-12 text-muted-foreground" />
          </div>
        )}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="rounded-full bg-primary p-4">
            <Play className="h-8 w-8 text-primary-foreground" />
          </div>
        </div>
        {content.duration ? (
          <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-0.5 rounded text-xs flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {formatDuration(content.duration)}
          </div>
        ) : null}
      </div>
      <CardHeader className="p-4">
        <CardTitle className="text-base line-clamp-2">{content.title}</CardTitle>
        {content.channelName && (
          <CardDescription className="line-clamp-1">
            {content.channelName}
          </CardDescription>
        )}
        {content.topics?.length ? (
          <div className="flex flex-wrap gap-1 mt-2">
            {content.topics.slice(0, 3).map((t) => (
              <Badge key={t} variant="secondary" className="text-xs">
                {t}
              </Badge>
            ))}
          </div>
        ) : null}
      </CardHeader>
    </Card>
  );
}
