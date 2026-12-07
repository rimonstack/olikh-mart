
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { products, sections } from "../components/Product";
import { topProducts } from "../components/TopSelling";
import { useCart } from "../CartContext";

import sideBanner from "../assets/product-side-banner.png";
import sideBanner2 from "../assets/product-side-banner-2.png";
import sideBanner3 from "../assets/product-side-banner-3.png";

const bannerImages = [sideBanner, sideBanner2, sideBanner3];

function ProductDetails() {
  const { addToCart } = useCart();
  const { id } = useParams();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("12x16");
  const [added, setAdded] = useState(false);
  const [bannerIndex, setBannerIndex] = useState(0);

  const phoneNumber = "8801341833244";

  // Automatic Banner Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % bannerImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const product = [...products, ...topProducts].find(
  (item) => String(item.id) === id
);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center bg-white">
        <h2 className="text-3xl font-bold text-[#100A0A]">
          Product Not Found
        </h2>
        <p className="mt-3 text-gray-500">
          Sorry, this product could not be found.
        </p>
        <button
          onClick={() => navigate("/shop")}
          className="buy-now-btn mt-6 px-6 py-3 font-semibold"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const currentSection = sections.find((section) =>
    section.products.some((item) => item.id === product.id)
  );

  const relatedProducts = currentSection
    ? currentSection.products
        .filter((item) => item.id !== product.id)
        .slice(0, 3)
    : [];

  const orderMessage = `Hello OLIKH Mart! I want to order:

Product: ${product.name}
Price: ৳${product.price}
Size: ${selectedSize} inch
Quantity: ${quantity}
Total: ৳${product.price * quantity}`;

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(orderMessage)}`;
  const callLink = `tel:+${phoneNumber}`;

  return (
    <section className="w-full min-h-screen bg-white px-4 md:px-12 py-8 md:py-12">
      <div className="w-full max-w-[1504px] mx-auto px-0 md:px-[clamp(12px,3.3vw,32px)]">

        {/* Main Product Card */}
        <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)_minmax(0,1.15fr)] gap-6 lg:gap-7 border border-gray-100 rounded-none bg-white p-4 sm:p-6 lg:p-7">

          {/* Left Auto Sliding Promotional Banner */}
          <div className="hidden lg:flex flex-col items-center justify-center min-w-0">

            <div className="w-full h-[700px] flex items-center justify-center overflow-hidden">
              <img
                key={bannerIndex}
                src={bannerImages[bannerIndex]}
                alt="OLIKH Mart Promotional Banner"
                className="w-full h-full object-contain rounded-none transition-opacity duration-500"
              />
            </div>

            {/* Slider Dots */}
            <div className="flex items-center justify-center gap-2 mt-3">
              {bannerImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setBannerIndex(index)}
                  aria-label={`Show banner ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    bannerIndex === index
                      ? "w-6 bg-[#27A5C8]"
                      : "w-2 bg-gray-300"
                  }`}
                />
              ))}
            </div>

          </div>

          {/* Product Image */}
          <div className="flex items-center justify-center min-w-0">
            <img
              src={product.image}
              alt={product.name}
              onClick={() => navigate(`/product/${product.id}`)}
              className="w-full max-w-sm max-h-[420px] rounded-none object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center min-w-0">

            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#27A5C8]">
              {currentSection?.title || "OLIKH Mart Collection"}
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#100A0A]">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mt-4 flex items-center gap-3 flex-wrap">
              <span className="text-2xl font-bold text-[#100A0A]">
                ৳{product.price}
              </span>
              <span className="text-lg text-gray-400 line-through">
                ৳{product.oldPrice}
              </span>
            </div>

            {/* Select Size */}
            <div className="mt-6">
              <h3 className="mb-3 font-bold text-[#100A0A]">
                Select Size
              </h3>

              <div className="flex flex-wrap gap-3">
                {["8x10", "12x16", "16x20"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-lg border-2 px-4 py-3 font-semibold transition ${
                      selectedSize === size
                        ? "!bg-[#27A5C8] !text-white !border-[#27A5C8]"
                        : "!bg-white !text-[#27A5C8] !border-[#27A5C8]"
                    }`}
                  >
                    {size} inch
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-6">
              <h3 className="mb-3 font-bold text-[#100A0A]">
                Quantity
              </h3>

              <div className="flex items-center gap-5">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-10 w-10 rounded-lg border-2 !border-[#27A5C8] !bg-white !text-[#27A5C8] text-xl font-bold"
                >
                  −
                </button>

                <span className="text-lg font-bold text-[#100A0A]">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="h-10 w-10 rounded-lg border-2 !border-[#27A5C8] !bg-white !text-[#27A5C8] text-xl font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total Price */}
            <div className="mt-4 text-lg font-bold text-[#100A0A]">
              Total: ৳{product.price * quantity}
            </div>

            {/* Add to Cart */}
             <button
  type="button"
  onClick={() => {
    console.log("Product:", product);
    console.log("Quantity:", quantity);
    console.log("Selected Size:", selectedSize);

    addToCart(product, quantity, selectedSize);
    setAdded(true);
  }}
  className="add-to-cart-btn mt-6 w-full py-3 font-bold"
>
  Add to Cart
</button>
            {/* Buy It Now */}
            <button
              onClick={() => window.open(whatsappLink, "_blank", "noopener,noreferrer")}
              className="buy-now-btn mt-3 w-full py-3 font-bold"
            >
              Buy It Now
            </button>

            {/* Call for Order */}
            <a
              href={callLink}
              className="mt-3 flex w-full items-center justify-center rounded-lg border border-[#27A5C8] bg-white py-3 font-bold text-[#27A5C8] transition hover:bg-[#27A5C8] hover:text-white"
            >
              Call for Order
            </a>

            {/* WhatsApp Order */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-full items-center justify-center rounded-lg bg-[#25D366] py-3 font-bold text-white transition hover:bg-[#1DA851]"
            >
              Order on WhatsApp
            </a>

            {added && (
              <p className="mt-3 text-center font-semibold text-green-700">
                Added! Cart functionality will be connected in a later step.
              </p>
            )}

            {/* Continue Shopping */}
            <button
              onClick={() => navigate("/shop")}
              className="!bg-transparent !text-gray-500 mt-5 font-semibold hover:!text-[#27A5C8]"
            >
              ← Continue Shopping
            </button>

          </div>
        </div>

        {/* Product Description */}
        <div className="mt-6 md:mt-8 w-full rounded-none border border-gray-100 bg-white p-5 md:p-7">
          <h2 className="text-xl md:text-2xl font-bold text-[#100A0A]">
            Product Description
          </h2>

          <div className="mt-3 w-12 h-1 rounded-full bg-[#27A5C8]" />

          <p className="mt-4 text-sm md:text-base leading-7 text-gray-600">
            Add a beautiful touch to your home with {product.name}.
            Explore stylish wall decor from OLIKH Mart and give your
            space a fresh, elegant look.
          </p>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="w-full mt-10 md:mt-14">
            <div className="border-b border-gray-200 pb-3 mb-5">
              <h2 className="text-xl md:text-2xl font-bold text-[#100A0A]">
                Ralated Products
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                More products from {currentSection.title}
              </p>

              <div className="w-10 h-1 bg-[#27A5C8] rounded-full mt-2" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
              {relatedProducts.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    navigate(`/product/${item.id}`);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="min-w-0 bg-white border border-gray-100 rounded-none p-2 md:p-3 cursor-pointer transition-shadow duration-300 hover:shadow-md"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-28 sm:h-32 md:h-40 object-contain rounded-md transition-transform duration-300 hover:scale-105"
                  />

                  <h3 className="text-[11px] md:text-sm font-semibold text-[#100A0A] mt-2 line-clamp-2 min-h-8">
                    {item.name}
                  </h3>

                  <div className="flex flex-wrap items-center gap-1 md:gap-2 mt-1">
                    <span className="text-xs md:text-base font-bold text-[#100A0A]">
                      ৳{item.price}
                    </span>

                    <span className="text-[9px] md:text-xs text-gray-400 line-through">
                      ৳{item.oldPrice}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default ProductDetails;
