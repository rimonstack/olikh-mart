
function About() {
  return (
    <div className="w-full max-w-[1504px] mx-auto px-[clamp(12px,3.3vw,32px)] py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-[#604532] mb-3">
        About OLIKH Mart
      </h1>

      <p className="text-gray-600 mb-8">
        Make Your Walls Beautiful With OLIKH Mart.
      </p>

      <div className="space-y-5">
        <div className="border border-gray-200 rounded-none p-6">
          <h3 className="text-xl font-bold mb-3">
            Who We Are
          </h3>
          <p className="text-gray-600 leading-7">
            OLIKH Mart is an online wall decor store
            dedicated to bringing beautiful and creative
            decoration products to your home.
          </p>
        </div>

        <div className="border border-gray-200 rounded-none p-6">
          <h3 className="text-xl font-bold mb-3">
            Our Mission
          </h3>
          <p className="text-gray-600 leading-7">
            Our mission is to make every space more
            beautiful with stylish, unique and affordable
            wall decor products.
          </p>
        </div>

        <div className="border border-gray-200 rounded-none p-6">
          <h3 className="text-xl font-bold mb-3">
            Why Choose OLIKH Mart?
          </h3>
          <p className="text-gray-600 leading-7">
            We aim to provide beautiful designs,
            quality products and a pleasant shopping
            experience for our customers.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
