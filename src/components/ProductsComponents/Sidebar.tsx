import { CATEGORIES } from "../../data/categories";

interface SidebarProps {
  onCategoryChange: (Category: string) => void;
  selectedCategory: string;
}

const Sidebar = ({ selectedCategory, onCategoryChange }: SidebarProps) => {
 
  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="bg-white rounded-2xl p-4 sticky top-24 w-50">
        <div>
          <div>
            <h3 className="text-sm font-semibold text-app-green mb-3">
              Categories
            </h3>
            <div>
              {CATEGORIES.map((item) => {
                const isSelected = selectedCategory === item.category
                return (
                  <button
                    key={item.id}
                    onClick={() => onCategoryChange(item.category)}
                    className={`w-full text-left px-3 py-2 text-sm rounded-md transition-all ${
                    isSelected
                        ? "bg-green-900 text-white font-medium"
                        : "text-gray-600 hover:bg-[#faf7f2]"
                    } `}
                  >
                    {item.title}
                  </button>
                );
              })}
              <div>
                <div>
                  <span>Price Range</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
