import { cn } from "@/lib/utils";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

interface CategoryFiltersProps {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}

const CategoryFilters = ({ categories, activeCategory, onSelect }: CategoryFiltersProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-0 py-2 text-[10px] font-bold tracking-wider transition-colors focus:outline-none group",
          activeCategory === "All" ? "text-slate-400 hover:text-slate-600" : "text-brand-pink"
        )}
      >
        <span className="normal-case">{activeCategory}</span>
        <ChevronDown className={cn(
          "w-3.5 h-3.5 transition-transform duration-300",
          isOpen ? "rotate-180" : "rotate-0",
          activeCategory === "All" ? "text-slate-300" : "text-brand-pink"
        )} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-slate-100 rounded-xl shadow-2xl shadow-slate-200/50 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-300">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                onSelect(category);
                setIsOpen(false);
              }}
              className={cn(
                "w-full flex items-center justify-between px-4 py-2.5 text-[10px] font-bold tracking-wider transition-colors text-left",
                activeCategory === category 
                  ? "text-brand-pink bg-brand-pink/5" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <span className="normal-case">{category}</span>
              {activeCategory === category && <Check className="w-3 h-3" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryFilters;
