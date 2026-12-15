"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { PostSummary } from "@/lib/posts";
import { ArrowUpDown, Delete } from "lucide-react";
import { useState } from "react";
import Posts from "./Posts";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Switch } from "./ui/switch";

interface Props {
  posts: PostSummary[];
}

type SortOption = "newest" | "oldest" | "title" | "views";

export default function PostsWithSearch({ posts }: Props) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [showDrafts, setShowDrafts] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const filtered = posts
    .filter((post) => {
      // Filter out drafts if toggle is off
      if (!showDrafts && post.draft) {
        return false;
      }

      // Search filter
      const haystack = [post.title, post.summary, ...(post.tags || [])]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query.toLowerCase());
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return (b.publishedAt || "0000-01-01").localeCompare(
            a.publishedAt || "0000-01-01",
          );
        case "oldest":
          return (a.publishedAt || "0000-01-01").localeCompare(
            b.publishedAt || "0000-01-01",
          );
        case "title":
          return a.title.localeCompare(b.title);
        case "views":
          return (b.views ?? 0) - (a.views ?? 0);
        default:
          return 0;
      }
    });

  const resetFilter = () => setQuery("");

  const draftCount = posts.filter((post) => post.draft).length;

  return (
    <div className="flex flex-col gap-12">
      <div className="space-y-4">
        {/* Search row */}
        <div className="flex items-center gap-3">
          <Input
            type="text"
            placeholder={t("Search something...", "ស្វែងរក...")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1"
          />
          <Button
            size="sm"
            variant="secondary"
            onClick={resetFilter}
            disabled={query.length === 0}
          >
            {t("Clear", "សម្អាត")}
            <Delete className="ml-2 size-4" />
          </Button>
        </div>

        {/* Controls row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Draft toggle */}
          <div className="flex items-center space-x-2">
            <Switch
              id="show-drafts"
              checked={showDrafts}
              onCheckedChange={setShowDrafts}
              disabled={draftCount === 0}
            />
            <Label
              htmlFor="show-drafts"
              className={`whitespace-nowrap text-sm ${
                draftCount === 0 ? "text-muted-foreground" : "cursor-pointer"
              }`}
            >
              {t("Show drafts", "បង្ហាញសេចក្តីព្រាង")} ({draftCount})
            </Label>
          </div>

          {/* Sort control */}
          <div className="flex items-center space-x-2">
            <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
            <Label className="text-sm text-muted-foreground">
              {t("Sort:", "តម្រៀប៖")}
            </Label>
            <Select
              value={sortBy}
              onValueChange={(value: SortOption) => setSortBy(value)}
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">
                  {t("Newest", "ថ្មីបំផុត")}
                </SelectItem>
                <SelectItem value="oldest">
                  {t("Oldest", "ចាស់បំផុត")}
                </SelectItem>
                <SelectItem value="title">{t("A-Z", "តាមចំណងជើង")}</SelectItem>
                <SelectItem value="views">
                  {t("Most views", "មើលច្រើនបំផុត")}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Posts posts={filtered} />
    </div>
  );
}
