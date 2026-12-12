import { CATEGORIES } from "../../data/categories";

interface SidebarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  minPrice: string;
  maxPrice: string;
  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
  onClearFilters: () => void;
}

const Sidebar = ({
  selectedCategory,
  onCategoryChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  onClearFilters,
}: SidebarProps) => {
  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="bg-white rounded-2xl p-4 sticky top-24">
        <div>
          <h3 className="text-sm font-semibold text-app-green mb-3">
            Categories
          </h3>
          <div className="flex flex-col items-baseline ">
            {CATEGORIES.map((item) => {
             const isSelected = selectedCategory === item.category;
              return (
                <button
                  key={item.id}
                  onClick={() =>
                    onCategoryChange(
                      item.category === "" ? "ALL" : item.category,
                    )
                  }
                  className={`w-full text-left px-3 py-2 text-sm rounded-md transition-all ${
                    isSelected
                      ? "bg-green-800 text-white font-medium"
                      : "text-gray-600 hover:bg-[#faf7f2]"
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 border-t pt-4">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">
            Price Range
          </h3>
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => onMinPriceChange(e.target.value)}
              className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-green-600 transition"
            />
            <span className="text-gray-400 font-bold">-</span>
            <input
              type="number"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(e.target.value)}
              className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-green-600 transition"
            />
          </div>

          <button
            onClick={onClearFilters}
            className="w-full mt-4 text-center text-xs font-semibold text-red-500 hover:text-red-700 transition"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
