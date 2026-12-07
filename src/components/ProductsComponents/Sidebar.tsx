
import { CATEGORIES } from "../../data/categories";
const Sidebar = () => {
 ("all");
  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="bg-white rounded-2xl p-4 sticky top-24 w-50">
        <div>
          <div>
            <h3 className="text-sm font-semibold text-app-green mb-3">
              Categories
            </h3>
            <div>
              {CATEGORIES.map((item) => (
                <button
                  key={item.id}
                  className="w-full text-left px-3 py-2 text-sm rounded-md transition-all text-gray-400 hover:bg-[#faf7f2]"
                >
                  {item.title}
                </button>
              ))}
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
}

export default Sidebar