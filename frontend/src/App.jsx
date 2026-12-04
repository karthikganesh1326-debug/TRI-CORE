import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Header from "./components/layout/Header";
import HeroCarousel from "./components/layout/home/HeroCarousel";
import FeaturedCards from "./components/layout/home/FeaturedCards";
import FeaturedCampaign from "./components/layout/home/FeaturedCampaign";
import CoreServices from "./components/layout/home/CoreServices";
import CompanyExplore from "./components/layout/home/CompanyExplore";
import CompanyFooter from "./components/layout/home/CompanyFooter";
import OurApproach from "./components/layout/home/OurApproach";

function HomePage() {
  return (
    <>
      <Header />
      <HeroCarousel />
      <FeaturedCards />
      <FeaturedCampaign />
      <CoreServices />
      <OurApproach />
      <CompanyExplore />
      <CompanyFooter />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;