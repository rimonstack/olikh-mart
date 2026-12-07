
import { Link } from "react-router-dom";
import { useCart } from "../CartContext";
import { ShoppingBag, Trash2, Plus, Minus } from "lucide-react";

function Cart() {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    cartTotal,
  } = useCart();

  return (
    <div className="min-h-screen bg-white px-4 py-10">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag
              size={60}
              className="mx-auto text-gray-300 mb-5"
            />

            <h2 className="text-xl font-bold mb-3">
              Your Cart is Empty
            </h2>

            <p className="text-gray-500 mb-6">
              You haven't added any products yet.
            </p>

            <Link
              to="/shop"
              className="inline-block bg-[#27A5C8] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#218EAD]"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex flex-col sm:flex-row gap-5 border border-gray-200 p-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full sm:w-32 h-32 object-contain bg-white"
                  />

                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900">
                      {item.name}
                    </h3>

                    <p className="text-gray-500 mt-2">
                      Size: {item.size}
                    </p>

                    <p className="text-[#27A5C8] font-bold mt-2">
                      ৳{item.price}
                    </p>

                    <div className="flex items-center gap-3 mt-4">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.size,
                            item.quantity - 1
                          )
                        }
                        disabled={item.quantity <= 1}
                        className="border rounded-md p-2 disabled:opacity-40"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.size,
                            item.quantity + 1
                          )
                        }
                        className="border rounded-md p-2"
                      >
                        <Plus size={16} />
                      </button>

                      <button
                        onClick={() =>
                          removeFromCart(item.id, item.size)
                        }
                        className="ml-auto text-red-500 flex items-center gap-1"
                      >
                        <Trash2 size={17} />
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="font-bold text-gray-900">
                    ৳{item.price * item.quantity}
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-gray-200 p-6 h-fit">
              <h2 className="text-xl font-bold mb-6">
                Order Summary
              </h2>

              <div className="flex justify-between mb-4 text-gray-600">
                <span>Total Items</span>
                <span>
                  {cartItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                  )}
                </span>
              </div>

              <div className="flex justify-between border-t pt-4 mb-6">
                <span className="font-bold">Total</span>
                <span className="font-bold text-xl text-[#27A5C8]">
                  ৳{cartTotal.toLocaleString("en-BD")}
                </span>
              </div>

              <Link
  to="/checkout"
  className="block w-full text-center bg-[#27A5C8] hover:bg-[#218EAD] text-white py-3 rounded-lg font-bold transition-colors"
>
  Proceed to Checkout
</Link>

              <Link
                to="/shop"
                className="block text-center text-gray-500 font-semibold mt-5 hover:!text-[#27A5C8]"
              >
                Continue Shopping
              </Link>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
