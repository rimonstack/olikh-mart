
import { useEffect, useRef, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";

// All Products
export const products = [
  { id: 1, name: "Abstract Wall Art", price: 850, oldPrice: 1200, rating: 4.8, image: "/src/assets/product1.webp" },
  { id: 2, name: "Modern Canvas Art", price: 950, oldPrice: 1300, rating: 4.7, image: "/src/assets/product2.webp" },
  { id: 3, name: "Minimalist Wall Decor", price: 750, oldPrice: 1000, rating: 4.9, image: "/src/assets/product3.webp" },
  { id: 4, name: "Aesthetic Wall Frame", price: 1100, oldPrice: 1450, rating: 4.8, image: "/src/assets/product4.webp" },
  { id: 5, name: "Elegant Art Print", price: 650, oldPrice: 900, rating: 4.6, image: "/src/assets/product5.webp" },
  { id: 6, name: "Nature Wall Art", price: 890, oldPrice: 1150, rating: 4.9, image: "/src/assets/product6.webp" },
  { id: 7, name: "Floral Canvas", price: 790, oldPrice: 1050, rating: 4.7, image: "/src/assets/product7.webp" },
  { id: 8, name: "Modern Art Print", price: 990, oldPrice: 1250, rating: 4.8, image: "/src/assets/product8.webp" },

  { id: 9, name: "Classic Wall Decor", price: 850, oldPrice: 1100, rating: 4.6, image: "/src/assets/product9.webp" },
  { id: 10, name: "Abstract Canvas", price: 1200, oldPrice: 1500, rating: 4.9, image: "/src/assets/product10.webp" },
  { id: 11, name: "Aesthetic Poster", price: 550, oldPrice: 750, rating: 4.7, image: "/src/assets/product11.png" },
  { id: 12, name: "Premium Wall Art", price: 1350, oldPrice: 1650, rating: 4.9, image: "/src/assets/product12.webp" },
  { id: 13, name: "Vintage Art Frame", price: 950, oldPrice: 1200, rating: 4.8, image: "/src/assets/product13.png" },
  { id: 14, name: "Nature Canvas", price: 780, oldPrice: 1000, rating: 4.6, image: "/src/assets/product14.webp" },
  { id: 15, name: "Luxury Wall Print", price: 1450, oldPrice: 1800, rating: 4.9, image: "/src/assets/product15.webp" },
  { id: 16, name: "Minimal Art Frame", price: 890, oldPrice: 1150, rating: 4.7, image: "/src/assets/product16.webp" },

  { id: 17, name: "Modern Home Art", price: 1050, oldPrice: 1350, rating: 4.8, image: "/src/assets/product25.webp" },
  { id: 18, name: "Creative Wall Decor", price: 720, oldPrice: 950, rating: 4.6, image: "/src/assets/product26.webp" },
  { id: 19, name: "Elegant Canvas", price: 1150, oldPrice: 1450, rating: 4.9, image: "/src/assets/product30.webp" },
  { id: 20, name: "Premium Art Print", price: 1250, oldPrice: 1550, rating: 4.8, image: "/src/assets/product28.webp" },
  { id: 21, name: "Boho Wall Art", price: 850, oldPrice: 1100, rating: 4.8, image: "/src/assets/product29.webp" },
  { id: 22, name: "Decorative Canvas", price: 950, oldPrice: 1200, rating: 4.7, image: "/src/assets/product27.webp" },
  { id: 23, name: "Modern Wall Print", price: 750, oldPrice: 1000, rating: 4.9, image: "/src/assets/product31.webp" },
  { id: 24, name: "Artistic Wall Frame", price: 1100, oldPrice: 1400, rating: 4.8, image: "/src/assets/product32.webp" },

  { id: 25, name: "Abstract Decor Print", price: 650, oldPrice: 900, rating: 4.6, image: "/src/assets/product17.webp" },
  { id: 26, name: "Premium Canvas", price: 890, oldPrice: 1150, rating: 4.9, image: "/src/assets/product18.webp" },
  { id: 27, name: "Floral Wall Frame", price: 790, oldPrice: 1050, rating: 4.7, image: "/src/assets/product19.webp" },
  { id: 28, name: "Elegant Home Art", price: 990, oldPrice: 1250, rating: 4.8, image: "/src/assets/product20.webp" },
  { id: 29, name: "Minimalist Canvas", price: 850, oldPrice: 1100, rating: 4.6, image: "/src/assets/product21.webp" },
  { id: 30, name: "Classic Art Print", price: 1200, oldPrice: 1500, rating: 4.9, image: "/src/assets/product22.webp" },
  { id: 31, name: "Luxury Home Decor", price: 1050, oldPrice: 1350, rating: 4.8, image: "/src/assets/product23.webp" },
  { id: 32, name: "Creative Canvas Art", price: 1150, oldPrice: 1450, rating: 4.9, image: "/src/assets/product24.webp" },
];

// Four Sections
export const sections = [
  { title: "Pebble Art Collection", products: products.slice(0, 8) },
  { title: "Beyond Reality Collection", products: products.slice(8, 16) },
  { title: "Crimson Emotions Collection", products: products.slice(16, 24) },
  { title: "Mindscapes Collection", products: products.slice(24, 32) },
];

// Product Card
function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const openDetails = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="shrink-0 w-[calc((100%-16px)/3)] lg:w-[calc((100%-80px)/5)] bg-white p-2 md:p-3 border border-gray-100 shadow-sm transition duration-300">

      <div>
        <img
          src={product.image}
          alt={product.name}
          onClick={openDetails}
          className="w-full aspect-square object-contain rounded-lg md:rounded-xl cursor-pointer transition-transform duration-300 hover:scale-105"
        />
      </div>

      <div className="pt-3">
        <h3
          onClick={openDetails}
          className="text-xs md:text-base font-semibold text-[#604532] line-clamp-2 min-h-8 cursor-pointer hover:underline"
        >
          {product.name}
        </h3>

        <div className="flex flex-wrap items-center gap-1 mt-2">
          <span className="text-xs md:text-lg font-bold text-[#100a0a]">
            ৳{product.price}
          </span>
          <span className="text-[10px] md:text-sm text-gray-400 line-through">
            ৳{product.oldPrice}
          </span>
        </div>

        <button
  type="button"
  onClick={() => {
    addToCart(product, 1, "12x16");
  }}
  className="add-to-cart-btn w-full mt-3 rounded-lg py-2 text-[10px] md:text-sm font-bold flex items-center justify-center gap-1"
>
  <ShoppingCart size={14} />
  Add to Cart
</button>
      </div>
    </div>
  );
}

// Individual Product Section
function ProductSection({ section }) {
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(
    typeof window !== "undefined" && window.innerWidth >= 1024 ? 5 : 3
  );
  const [isActive, setIsActive] = useState(false);

  // PC and Mobile responsive
  useEffect(() => {
    const updateSize = () => {
      setVisibleCount(window.innerWidth >= 1024 ? 5 : 3);
    };

    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const maxIndex = Math.max(
    0,
    section.products.length - visibleCount
  );

  // Detect active section
  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsActive(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Calculate card movement
  const slideTo = (index) => {
    const slider = sliderRef.current;
    if (!slider || !slider.children[0]) return;

    const card = slider.children[0];

    const gap =
      parseFloat(
        window.getComputedStyle(slider).columnGap
      ) || 0;

    const step = card.getBoundingClientRect().width + gap;

    slider.scrollTo({
      left: index * step,
      behavior: "smooth",
    });

    setActiveIndex(index);
  };

  // Only the active section will auto-scroll
  useEffect(() => {
    if (!isActive || maxIndex === 0) return;

    const timer = setInterval(() => {
      setActiveIndex((previous) => {
        const next = previous >= maxIndex ? 0 : previous + 1;

        const slider = sliderRef.current;

        if (slider && slider.children[0]) {
          const card = slider.children[0];

          const gap =
            parseFloat(
              window.getComputedStyle(slider).columnGap
            ) || 0;

          const step = card.getBoundingClientRect().width + gap;

          slider.scrollTo({
            left: next * step,
            behavior: "smooth",
          });
        }

        return next;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [isActive, maxIndex]);

  return (
    <div ref={sectionRef} className="w-full min-w-0">

      {/* Section Heading */}
      <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between gap-3 border-b border-gray-200 pb-3 mb-5">

        <div>
          <h2 className="text-lg md:text-2xl font-bold text-[#604532]">
            {section.title}
          </h2>

          <div className="w-10 h-1 bg-[#27A5C8] rounded-full mt-2" />
        </div>

        <button className="shrink-0 whitespace-nowrap text-[10px] md:text-sm font-bold text-[#27A5C8] hover:text-[#100a0a] transition">
          VIEW ALL ITEMS →
        </button>
      </div>

      {/* Product Carousel */}
      <div className="w-full max-w-[1440px] mx-auto overflow-hidden">

        <div
          ref={sliderRef}
          className="flex gap-2 md:gap-5 overflow-hidden"
        >
          {section.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center items-center gap-2 mt-6">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => slideTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded transition-all duration-300 ${
                activeIndex === index
                  ? "w-5 bg-[#27A5C8]"
                  : "w-2 border border-[#27A5C8] bg-white hover:bg-[#27A5C8]"
              }`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

// Main Product Component
function Product() {
  return (
    <section className="w-full max-w-[1504px] mx-auto px-[clamp(12px,3.3vw,32px)] pt-3 pb-10 space-y-10 bg-white">
      {sections.map((section, index) => (
        <ProductSection
          key={index}
          section={section}
        />
      ))}
    </section>
  );
}

export default Product;
