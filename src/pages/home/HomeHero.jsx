import heroHouse from "../../assets/hero-house.svg";
import PropertyImage from "../../components/PropertyImage";

const heroPhoto = "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&auto=format&fit=crop&q=85";

const HomeHero = () => {
  return (
    <section className="home-hero" aria-labelledby="home-heading">
      <div className="home-hero-art">
        <PropertyImage src={heroPhoto} fallback={heroHouse} eager />
      </div>
      <div className="home-hero-overlay" />
      <div className="home-container home-hero-content">
        <p className="hero-eyebrow">DISCOVER YOUR NEXT ADDRESS</p>
        <h1 id="home-heading">Find a home<br />that feels like you.</h1>
        <p className="hero-description">
          Buy or rent a home that fits your life. Explore properties across Egypt, from city apartments to spacious villas.
        </p>
      </div>
    </section>
  );
};

export default HomeHero;
