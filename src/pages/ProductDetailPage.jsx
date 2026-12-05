import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { productDetailData } from "../data/productDetailData";
import ProductDetailHero from "../components/ProductDetailHero";
import ProductDescriptionTabs from "../components/ProductDescriptionTabs";
import ProductBestsellers from "../components/ProductBestsellers";
import BrandLogos from "../components/BrandLogos";

export default function ProductDetailPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    setProduct(productDetailData);
  }, [productId]);

  if (!product) return null;

  return (
    <div className="w-full">
      <ProductDetailHero product={product} />
      <ProductDescriptionTabs
        detailSection={product.detailSection}
        reviewsCount={product.tabReviewsCount}
      />
      <ProductBestsellers products={product.bestsellerProducts} />
      <BrandLogos />
    </div>
  );
}