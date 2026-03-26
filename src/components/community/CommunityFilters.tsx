import React from "react";
import { UserRole } from "./UserBadge";
import { cn } from "@/lib/utils";

interface CommunityFiltersProps {
  activeFilter: UserRole | "all";
  onFilterChange: (filter: UserRole | "all") => void;
}

const filters: { label: string; value: UserRole | "all" }[] = [
  { label: "All Posts", value: "all" },
  { label: "Members", value: "member" },
  { label: "Mentors", value: "mentor" },
  { label: "Merchants", value: "merchant" },
  { label: "Sponsors", value: "sponsor" },
];

const CommunityFilters = ({ activeFilter, onFilterChange }: CommunityFiltersProps) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={cn(
            "whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 border",
            activeFilter === filter.value
              ? "bg-brand-pink text-white border-brand-pink"
              : "bg-white text-slate-500 border-slate-100 hover:border-brand-pink/30 hover:text-brand-pink"
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};

export default CommunityFilters;
