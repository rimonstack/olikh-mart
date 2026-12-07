
import { Link } from "react-router-dom";
import featuredBanner from "../assets/featured-banner.webp";

function Categories() {
  return (
    <section className="featured-banner-section">
      <Link to="/shop" className="featured-banner-link">
        <img
          src={featuredBanner}
          alt="OLIKH Mart Featured Banner"
          className="featured-banner-image"
        />
      </Link>
    </section>
  );
}

export default Categories;
