
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../CartContext";

function Checkout() {
  const { cartItems, cartTotal } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Checkout form submitted successfully!");
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
        <h2 className="text-2xl font-bold mb-4">
          Your Cart is Empty
        </h2>
        <Link
          to="/shop"
          className="bg-[#27A5C8] text-white px-8 py-3 rounded-lg"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white px-4 py-10">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Customer Information */}
          <div className="lg:col-span-2 border border-gray-200 p-6">
            <h2 className="text-xl font-bold mb-6">
              Delivery Information
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block font-semibold mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#27A5C8]"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="01XXXXXXXXX"
                  pattern="01[0-9]{9}"
                  title="Enter a valid 11-digit Bangladesh mobile number"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#27A5C8]"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Full Delivery Address
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="House, Road, Area, City"
                  rows="4"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#27A5C8]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#27A5C8] hover:bg-[#218EAD] text-white py-3 rounded-lg font-bold transition-colors"
              >
                Confirm Order
              </button>

            </form>
          </div>

          {/* Order Summary */}
          <div className="border border-gray-200 p-6 h-fit">

            <h2 className="text-xl font-bold mb-6">
              Order Summary
            </h2>

            
{cartItems.map((item) => (
  <div
    key={`${item.id}-${item.size}`}
    className="flex items-center gap-3 mb-5 text-sm"
  >
    <img
      src={item.image}
      alt={item.name}
      className="w-16 h-16 object-contain border border-gray-200"
    />

    <div className="flex-1 min-w-0">
      <p className="font-semibold">{item.name}</p>
      <p className="text-gray-500">
        Size: {item.size} | Qty: {item.quantity}
      </p>
      <p className="font-semibold mt-1">
        ৳{(item.price * item.quantity).toLocaleString("en-BD")}
      </p>
    </div>
  </div>
))}


            <div className="border-t pt-4 mt-5 flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold text-xl text-[#27A5C8]">
                ৳{cartTotal.toLocaleString("en-BD")}
              </span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
