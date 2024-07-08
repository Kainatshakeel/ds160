import LazyComponent from "./LazyComponent";
import Layouts from "../layout/Layouts";

export const SiteMap = {
  home: {
    title: "home",
    path: "/",
    element: (
      <Layouts>
        <LazyComponent path="home/home" />
      </Layouts>
    ),
    description: "home-Page",
  },
  businessProfile: {
    title: "businessProfileome",
    path: "/businessProfile",
    element: (
      <Layouts>
        <LazyComponent path="businessProfile/BusinessProfile" />
      </Layouts>
    ),
    description: "businessProfile-Page",
  },
  shop: {
    title: "shop-pages",
    path: "/shop",
    element: (
      <Layouts>
        <LazyComponent path="shop/Shop" />
      </Layouts>
    ),
    description: "Shop-Page",
  },
  HomePage: {
    title: "Home-Page",
    path: "/home",
    element: (
      <Layouts>
        <LazyComponent path="home/HomePage/HomePage" />
      </Layouts>
    ),
    description: "home-page",
  },
};
