import { useState } from "react";
import { useProducts } from "../../hooks/useProducts";
import { ArrowRight, Plus } from "lucide-react";
 

const ProductList = () => { 
  const { data: product, isLoading, isError } = useProducts();
   const [showAll, setShowAll] = useState(false);
   const VisibleProducts = showAll ? product : product?.slice(0, 6);
  if (isLoading) return <p>is Loading</p>;
  if (isError) return <p>Error</p>;
 
  return (
    <section>
      <div className="flex justify-between p-3 ">
        <div>
          <h2 className="text-2xl font-semibold px-1">Popular Products</h2>
          <p className="text-sm text-app-text-light mt-1">
            Top-rated products this season
          </p>
        </div>
        <button type="button" onClick={()=>setShowAll(true)}
        className="text-sm font-semibold text-orange-600 hover:text-orange-800 flex items-center gap-1 transition-colors"
          >
          View All
          <ArrowRight/>
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5  gap-4 xl:gap-8 ">
        {VisibleProducts?.map((product) => (
          //
          <div
            className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-md transition-all duration-300 group animate-fade-in cursor-pointer"
            key={product.id}
          >
            <div className="relative aspect-square overflow-hidden">
              <img src={product.image} alt={product.name} />
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 text-[10px] font-semibold uppercase bg text-white rounded-full">
                  {product.discount} % OFF
                </span>
              </div>
            </div>
            <div className=" p-3.5 text-zinc-700">
              <div className="flex">
                <p className="text-sm  mb-1.5 ">{product.name}</p>
              </div>
              <div className="flex items-center gap-1 mb-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-star size-3 text-app-warning fill-yellow-500"
                  aria-hidden="true"
                >
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
                </svg>
                <span className="text-xs text-app-text-light">
                  {product.rating}
                </span>
                <span className="text-xs text-app-text-light">
                  {product.reviewCount}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="text-base font-medium">
                    ${product.price}
                  </span>
                  <span className="text-xs text-app-text-light block">
                    /{product.unit}
                  </span>
                  <span className="text-xs text-app-text-light line-through ml-1.5">
                    $ {product.originalPrice}
                  </span>
                </div>
                <button className="size-7 rounded-full bg-orange-600 text-white flex items-center justify-center shrink-0 hover:bg-app-orange-dark transition-colors active:scale-95">
                  <Plus size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductList;
