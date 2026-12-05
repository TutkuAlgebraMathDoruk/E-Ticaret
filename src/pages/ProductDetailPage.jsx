import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { productsDetailList } from "../data/productDetailData";
import ProductDetailHero from "../components/ProductDetailHero";
import ProductDescriptionTabs from "../components/ProductDescriptionTabs";
import ProductBestsellers from "../components/ProductBestsellers";
import BrandLogos from "../components/BrandLogos";

export default function ProductDetailPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const selectedProduct = productId
      ? productsDetailList.find((item) => item.id === Number(productId))
      : productsDetailList[0];

    setProduct(selectedProduct || productsDetailList[0]);
    window.scrollTo(0, 0);
  }, [productId]);

  if (!product) return null;

  return (
    <div className="w-full">
      <ProductDetailHero key={product.id} product={product} />
      <ProductDescriptionTabs
        detailSection={product.detailSection}
        reviewsCount={product.tabReviewsCount}
      />
      <ProductBestsellers products={product.bestsellerProducts} />
      <BrandLogos />
    </div>
  );
}