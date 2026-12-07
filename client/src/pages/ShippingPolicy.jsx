
function ShippingPolicy() {
  return (
    <div className="w-full max-w-[1504px] mx-auto px-[clamp(12px,3.3vw,32px)] py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-[#604532] mb-3">
        Shipping Policy
      </h1>

      <p className="text-gray-600 mb-8">
        Everything you need to know about our delivery service.
      </p>

      <div className="space-y-5">
        <div className="border border-gray-200 rounded-none p-6">
          <h3 className="text-xl font-bold mb-3">
            Delivery Information
          </h3>
          <p className="text-gray-600 leading-7">
            OLIKH Mart delivers wall decor products
            to customers across Bangladesh.
          </p>
        </div>

        <div className="border border-gray-200 rounded-none p-6">
          <h3 className="text-xl font-bold mb-3">
            Delivery Charge
          </h3>
          <p className="text-gray-600 leading-7">
            Enjoy FREE delivery on orders over ৳1,500.
          </p>
          <p className="text-gray-600 leading-7">
            For orders below ৳1,500, delivery charges
            will be calculated at checkout.
          </p>
        </div>

        <div className="border border-gray-200 rounded-none p-6">
          <h3 className="text-xl font-bold mb-3">
            Delivery Time
          </h3>
          <p className="text-gray-600 leading-7">
            Delivery time may vary depending on your
            delivery location and product availability.
          </p>
        </div>

        <div className="border border-gray-200 rounded-none p-6">
          <h3 className="text-xl font-bold mb-3">
            Order Tracking
          </h3>
          <p className="text-gray-600 leading-7">
            For order updates, contact us at
            olikhmart@gmail.com or 01341833244.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ShippingPolicy;
