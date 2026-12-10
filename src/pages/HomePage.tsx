import ProductList from "../components/home/ProductList";
import CategoryProductCard from "../components/common/CategoryProductCard";
import Hero from "../components/home/Hero";
import DownloadAppCard from "../components/common/DownloadAppCard";
import SubscribeForm from "../components/home/SubscribeForm";

const HomePage = () => {
  return (
    <div className="min-h-screen p-5 bg-[#faf7f2]">
      <Hero />
      <CategoryProductCard />
      <ProductList />
      <DownloadAppCard />
      <SubscribeForm />
    </div>
  );
};

export default HomePage;
