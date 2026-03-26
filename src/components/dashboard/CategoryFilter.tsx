import { cn } from "@/lib/utils";

interface CategoryFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  "All",
  "Maternal Care",
  "Baby Essentials",
  "Wellness",
  "Nutrition",
  "Apparel",
  "Self-Care"
];

const CategoryFilter = ({ activeCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-4 -mx-1 px-1 scrollbar-hide no-scrollbar">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={cn(
            "px-4 py-2 rounded-full text-[10px] lg:text-[11px] font-black uppercase tracking-[0.15em] transition-all whitespace-nowrap",
            activeCategory === category
              ? "bg-brand-pink text-white"
              : "bg-white border border-slate-200 text-slate-400 hover:border-brand-pink/20 hover:text-brand-pink"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
