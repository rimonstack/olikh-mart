
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Flame } from "lucide-react";
import { useCart } from "../CartContext";

export const topProducts = [
  {
    id: "top-1",
    name: "Where Hearts Meet",
    price: 850,
    oldPrice: 1150,
    save: 300,
    discount: 300,
    image: "/src/assets/topselligp1.webp",
  },
  {
    id: "top-2",
    name: "Wings of Hope",
    price: 950,
    oldPrice: 1200,
    save: 250,
    discount: 250,
    image: "/src/assets/topselligp2.webp",
  },
  {
   id: "top-3",
    name: "The Courage to Rebuild",
    price: 900,
    oldPrice: 1100,
    save: 200,
    discount: 200,
    image: "/src/assets/topselligp3.webp",
  },
  {
    id: "top-4",
    name: "A Window to Solitude",
    price: 750,
    oldPrice: 1050,
    save: 300,
    discount: 300,
    image: "/src/assets/topselligp4.webp",
  },
];

function TopSelling() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  return (
    <section className="w-full max-w-[1504px] mx-auto px-[clamp(12px,3.3vw,32px)] pt-5 md:pt-8 pb-8">

      <h2 className="text-center text-xl md:text-3xl font-bold text-[#604532] mb-6 md:mb-8">
        Top Selling Products
      </h2>

      <div className="w-full max-w-[1440px] mx-auto grid grid-cols-2 md:grid-cols-2 gap-3 md:gap-6">

        {topProducts.map((product) => (
          <div
            key={product.id}
            className="top-selling-card relative rounded overflow-hidden flex flex-col md:flex-row min-h-[300px] md:min-h-[300px] transition duration-300"
          >
            <span className="absolute top-2 right-2 md:top-3 md:right-3 z-10 flex items-center gap-1 bg-[#E85B43] text-white text-[8px] md:text-xs font-bold px-1.5 md:px-2 py-1 rounded-md">
              <Flame size={11} />
              Best Selling
            </span>

            <div className="absolute top-2 left-2 md:top-3 md:left-3 z-10 w-9 h-9 md:w-16 md:h-16 rounded-full bg-red-600 text-white flex flex-col items-center justify-center shadow-lg">
              <span className="text-sm md:text-2xl font-bold leading-none">
                {product.discount}
              </span>
              <span className="text-[7px] md:text-[10px] font-bold">
                tk OFF
              </span>
            </div>

            <div className="w-full md:w-[43%] h-[145px] md:h-auto flex items-center justify-center p-2 md:p-6">
              <img
                src={product.image}
                alt={product.name}
                onClick={() => navigate(`/product/${product.id}`)}
                className="w-full h-[125px] md:h-[250px] object-contain mix-blend-multiply drop-shadow-[0_6px_10px_rgba(0,0,0,0.25)] cursor-pointer transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div className="w-full md:w-[57%] px-2.5 pb-3 md:py-8 md:pr-6 md:pl-0">
              <h3
              onClick={() => navigate(`/product/${product.id}`)} 
              className="text-xs md:text-xl font-semibold text-[#604532] mb-2">
                {product.name}
              </h3>

              <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
                <span className="text-sm md:text-xl font-bold text-[#100a0a]">
                  ৳{product.price.toLocaleString("en-BD")}
                </span>

                <span className="text-[10px] md:text-base text-gray-500 line-through">
                  ৳{product.oldPrice.toLocaleString("en-BD")}
                </span>
              </div>

              <div className="top-selling-save inline-block mt-1 md:mt-2 text-[9px] md:text-xs font-bold">
                Save ৳{product.save}
              </div>

              <div className="grid grid-cols-1 md:flex md:flex-wrap gap-1.5 md:gap-2 mt-3 md:mt-4">
                <button
  type="button"
  onClick={() => {
    addToCart(product, 1, "12x16");
  }}
  className="top-selling-add-btn flex items-center justify-center gap-1 rounded-lg px-1.5 md:px-3 py-2 text-[9px] md:text-sm font-bold transition whitespace-nowrap"
>
  <ShoppingCart size={12} />
  Add To Cart
</button>

                <button
                 type="button"
                 onClick={() => {
                  addToCart(product, 1, "12x16");
                  navigate("/checkout");
                 }}
                 className="top-selling-buy-btn flex items-center justify-center gap-1 rounded-lg px-1.5 md:px-3 py-2 text-[9px] md:text-sm font-bold transition whitespace-nowrap">
                  <ShoppingCart size={12} />
                  Buy now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TopSelling;
