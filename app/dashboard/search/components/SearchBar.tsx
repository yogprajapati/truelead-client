"use client";

import { useState } from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  isSearching: boolean;
  onSearch: (query: string) => void;
}

// Free-text company name input. Locks itself (disabled input + button)
// while isSearching is true — the store's beginSearch guard already blocks
// a duplicate request, but disabling here too means the user sees why
// nothing happens on a second click instead of it silently no-op'ing.
export default function SearchBar({ isSearching, onSearch }: SearchBarProps) {
  const [value, setValue] = useState("");

  const submit = () => {
    if (value.trim() === "" || isSearching) return;
    onSearch(value);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="flex items-center gap-3"
    >
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
        <input
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={isSearching}
          placeholder="Search a company by name..."
          aria-label="Search a company by name"
          className="w-full rounded-DEFAULT border border-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        />
      </div>
      <button
        type="submit"
        disabled={isSearching || value.trim() === ""}
        className="shrink-0 rounded-DEFAULT bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSearching ? "Searching..." : "Search"}
      </button>
    </form>
  );
}
