import { Switch, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import ShopPage from "../pages/ShopPage";
import ProductDetailPage from "../pages/ProductDetailPage";

export default function PageContent() {
  return (
    <main className="w-full flex-1">
      <Switch>
        <Route exact path="/">
          <HomePage />
        </Route>
        <Route exact path="/shop">
          <ShopPage />
        </Route>
        <Route path="/shop/:productId">
          <ProductDetailPage />
        </Route>
        <Route path="/pages">
          <ProductDetailPage />
        </Route>
      </Switch>
    </main>
  );
}