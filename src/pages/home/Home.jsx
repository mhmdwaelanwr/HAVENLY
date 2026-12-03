import HomeHero from "./HomeHero";
import HomeSearch from "./HomeSearch";
import HomeFeatured from "./HomeFeatured";
import HomeBenefits from "./HomeBenefits";
import HomeLifestyle from "./HomeLifestyle";
import "./Home.css";

const Home = ({ actions }) => {
  return (
    <main className="home-page">
      <HomeHero />
      <HomeSearch />
      <HomeFeatured actions={actions} />
      <HomeBenefits />
      <HomeLifestyle />
    </main>
  );
};

export default Home;
