import { Link } from "react-router";
import { Home, SlidersHorizontal } from "lucide-react";
import Sidebar from "../components/ProductsPageComponents/Sidebar";
import ProductCard from "../components/common/ProductCard";
import { useProducts } from "../hooks/useProducts";
import { useState } from "react";

const ProductsPage = () => {
  const { data: products, isError, isLoading } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const filteredProducts = products?.filter((product) => {
    const matchCategory =
      selectedCategory === "ALL" ||
      product.category?.toLowerCase() === selectedCategory.toLowerCase();

    const productPrice = Number(product.price ?? 0);

    const matchMin = minPrice.trim() === "" || productPrice >= Number(minPrice);

    const matchMax = maxPrice.trim() === "" || productPrice <= Number(maxPrice);

    return matchCategory && matchMin && matchMax;
  });
  const handleClearFilters = () => {
    setSelectedCategory("ALL");
    setMinPrice("");
    setMaxPrice("");
  };
  if (isError) return <p>Error</p>;
  if (isLoading) return <p>Loading...</p>;
  // console.log("دسته‌بندی انتخاب‌شده:", selectedCategory);
  // console.log("دسته‌بندی‌های محصولات:", [
  //   ...new Set(products?.map((product) => product.category)),
  // ]);
  return (
    <div className=" min-h-screen ">
      <div
        className="max-w-7xl gap-2
         mx-auto px-4 sm:px-6 lg:px-8 py-6"
      >
        <nav className="flex items-center gap-2 text-sm text-app-text-light mb-6">
          <Link to="/">
            <Home />
          </Link>
          <span>All products</span>
        </nav>
        <div className="flex gap-8">
          <Sidebar
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onMinPriceChange={setMinPrice}
            onMaxPriceChange={setMaxPrice}
            onClearFilters={handleClearFilters}
          />
          <div className="gap-5">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h1 className="text-2xl font-semibold text-app-green">
                  All Products
                </h1>
                <p className="text-sm text-app-text-light mt-0.5">
                  {filteredProducts?.length} products found
                </p>
              </div>
              <div className="flex flex-col lg:items-center gap-3 text-sm   border-green-950">
                <button className="flex lg:hidden border rounded-xl p-2 gap-1 items-center cursor-pointer hover:bg-gray-50">
                  <SlidersHorizontal size={21} />
                  Filters
                </button>
                <select className="p-2 text-sm  rounded-xl border border-green-950 focus:border-green-600 cursor-pointer">
                  <option>Newest</option>
                  <option>Price: Low → High</option>
                  <option>Price: High → Low</option>
                  <option>Top Rated</option>
                  <option>A → Z</option>
                </select>
              </div>
            </div>
            <div className="grid  sm:grid-cols-3 lg:grid-cols-4 gap-4 xl:gap-8">
              {filteredProducts?.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
