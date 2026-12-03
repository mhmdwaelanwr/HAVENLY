import villaArtwork from "../../assets/property-villa.svg";
import apartmentArtwork from "../../assets/property-apartment.svg";
import LifestyleCard from "./LifestyleCard";

const HomeLifestyle = () => {
  return (
    <section className="home-container lifestyle-section" aria-labelledby="lifestyle-heading">
      <p className="section-eyebrow">FIND WHAT FEELS LIKE HOME</p>
      <h2 id="lifestyle-heading">A home for every chapter.</h2>
      <div className="lifestyle-grid grid grid-cols-1 md:grid-cols-2">
        <LifestyleCard type="villa" title="Distinctive villas" description="Discover thoughtful spaces" fallback={villaArtwork} />
        <LifestyleCard type="apartment" title="City living, refined" description="Explore elegant apartments" fallback={apartmentArtwork} />
      </div>
    </section>
  );
};

export default HomeLifestyle;
