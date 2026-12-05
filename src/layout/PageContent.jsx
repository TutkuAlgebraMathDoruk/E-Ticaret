import { Switch, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import ShopPage from "../pages/ShopPage";
import ProductDetailPage from "../pages/ProductDetailPage";
import ContactPage from "../pages/ContactPage";
import TeamPage from "../pages/TeamPage";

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

        <Route exact path="/shop/:productId">
          <ProductDetailPage />
        </Route>

        <Route exact path="/product">
          <ProductDetailPage />
        </Route>

        <Route exact path="/product/:productId">
          <ProductDetailPage />
        </Route>

        <Route exact path="/pages">
          <ProductDetailPage />
        </Route>

        <Route exact path="/contact">
          <ContactPage />
        </Route>

        <Route exact path="/team">
          <TeamPage />
        </Route>
      </Switch>
    </main>
  );
}