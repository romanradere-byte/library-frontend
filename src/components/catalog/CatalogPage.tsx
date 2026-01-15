"use client";

import { useMemo, useState } from "react";
import { BOOKS } from "@/data/books";
import CatalogSidebar from "./CatalogSidebar";
import CatalogSearch from "./CatalogSearch";
import BookGrid from "./BookGrid";
import { getAllRatings } from "@/lib/reactions";

export default function CatalogPage() {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    return Array.from(new Set(BOOKS.flatMap((b) => b.tags))).sort((a, b) =>
      a.localeCompare(b, "uk", { sensitivity: "base" })
    );
  }, []);

  const filtered = useMemo(() => {
    const ratings = getAllRatings();

    const result = BOOKS.filter((b) => {
      const matchSearch =
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase());

      const matchTag = selectedTag ? b.tags.includes(selectedTag) : true;

      return matchSearch && matchTag;
    });

    // 🔥 СОРТУВАННЯ ЗА РЕЙТИНГОМ
    return result.sort((a, b) => {
      const rA = ratings[a.id] || 0;
      const rB = ratings[b.id] || 0;
      return rB - rA;
    });
  }, [search, selectedTag]);

  return (
    <div className="flex flex-col md:flex-row gap-6 p-6 min-h-screen bg-gray-50">
      <CatalogSidebar
        tags={allTags}
        selectedTag={selectedTag}
        onSelect={setSelectedTag}
      />

      <div className="flex-1 space-y-6">
        <CatalogSearch value={search} onChange={setSearch} />
        <BookGrid books={filtered} />
      </div>
    </div>
  );
}
