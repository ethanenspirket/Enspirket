"use client";

type Props = {
  categories: string[];
  selected: string | null;
  onSelect: (category: string | null) => void;
};

export default function CategoryChips({ categories, selected, onSelect }: Props) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2">
      <button
        type="button"
        onClick={() => onSelect(null)}
        className={
          selected === null
            ? "chip bg-black text-white border-black"
            : "chip border-gray-300"
        }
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
            className={isActive ? "chip bg-black text-white border-black" : "chip border-gray-300"}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}


