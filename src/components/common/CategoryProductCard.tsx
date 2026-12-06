import { Link } from "react-router";
import { CATEGORIES } from "../../data/categories";

const CategoryProductCard = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto">
        <div>
          <h1 className="text-2xl font-semibold">Browse Categories</h1>
          <p className="text-sm text-app-text-light mt-1">
            Find exactly what you need using
          </p>
        </div>
        <div className="flex items-center mt-8 overflow-x-scroll no-scrollbar">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="group flex flex-col items-center gap-3 p-4"
            >
              <div className="size-18 sm:size-26 sm:p-2 rounded-2xl overflow-hidden bg-orange-100 group-hover:ring-2 ring-orange-300/75 transition-all">
               <img src={category.image} alt={category.title} className = "w-full h-full object-contain rounded-full transition-all" />
              </div>
              <span className="text-xs font-medium text-zinc-600 text-center leading-tight">{category.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryProductCard;
