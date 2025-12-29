"use client";

type Props = {
  categories: string[];
  selected: string | null;
  onSelect: (category: string | null) => void;
};

export default function CategoryChips({ categories, selected, onSelect }: Props) {
  return (
    <div className="flex items-center gap-2 md:gap-3 lg:gap-4 overflow-x-auto pb-2 scrollbar-hide">
      <button
        type="button"
        onClick={() => onSelect(null)}
        className={`px-4 py-2 md:px-5 md:py-2.5 lg:px-6 lg:py-3 rounded-full text-sm md:text-base lg:text-lg font-medium transition-all whitespace-nowrap ${
          selected === null
            ? "bg-[rgb(var(--color-primary))] text-white shadow-md"
            : "bg-white text-zinc-700 border border-zinc-200 hover:border-[rgb(var(--color-primary))]/30 hover:bg-zinc-50"
        }`}
      >
        All
      </button>
      {categories.map((cat) => {
        const isActive = selected === cat;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelect(cat)}
            className={`px-4 py-2 md:px-5 md:py-2.5 lg:px-6 lg:py-3 rounded-full text-sm md:text-base lg:text-lg font-medium transition-all whitespace-nowrap ${
              isActive
                ? "bg-[rgb(var(--color-primary))] text-white shadow-md"
                : "bg-white text-zinc-700 border border-zinc-200 hover:border-[rgb(var(--color-primary))]/30 hover:bg-zinc-50"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}


