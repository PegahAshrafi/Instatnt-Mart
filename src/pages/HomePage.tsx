import ProductList from "../components/home/ProductList";
import CategoryProductCard from "../components/common/CategoryProductCard";
import Hero from "../components/home/Hero";

const HomePage = () => {
  return (
    <div className="min-h-screen p-5 bg-[#faf7f2]">
      <Hero />
      <CategoryProductCard />
      <ProductList />
    </div>
  );
};

export default HomePage;
