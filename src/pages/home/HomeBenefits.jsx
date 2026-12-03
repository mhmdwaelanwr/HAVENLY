import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

const benefits = [
  {
    label: "01 / DISCOVER",
    title: "Search with ease",
    description: "Filter homes by neighborhood, budget and property type.",
    linkText: "Browse properties",
    to: "/properties",
  },
  {
    label: "02 / SHORTLIST",
    title: "Save & compare",
    description: "Keep the homes you like and compare their details side by side.",
    linkText: "Your favorites",
    to: "/favorites",
  },
  {
    label: "03 / CONNECT",
    title: "Take the next step",
    description: "Find owner and agent details on each property page.",
    linkText: "Find a home",
    to: "/properties",
  },
];

const HomeBenefits = () => {
  return (
    <section className="home-benefits" aria-label="How HAVENLY works">
      <div className="home-container benefits-grid grid grid-cols-1 md:grid-cols-3">
        {benefits.map((benefit) => (
          <div key={benefit.label}>
            <span>{benefit.label}</span>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
            <Link to={benefit.to}>
              {benefit.linkText} <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeBenefits;
