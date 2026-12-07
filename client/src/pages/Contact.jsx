
function Contact() {
  return (
    <div className="w-full max-w-[1504px] mx-auto px-[clamp(12px,3.3vw,32px)] py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-[#604532] mb-3">
        Contact Us
      </h1>

      <p className="text-gray-600 mb-8">
        We're here to help you!
      </p>

      <div className="border border-gray-200 rounded-none p-6">
        <h3 className="text-xl font-bold mb-5">
          Get in Touch
        </h3>

        <p className="mb-4">
          <strong>Email:</strong>{" "}
          <a
            href="mailto:olikhmart@gmail.com"
            className="text-[#27A5C8] hover:underline"
          >
            olikhmart@gmail.com
          </a>
        </p>

        <p className="mb-4">
          <strong>Phone:</strong>{" "}
          <a
            href="tel:+8801341833244"
            className="text-[#27A5C8] hover:underline"
          >
            01341833244
          </a>
        </p>

        <p className="text-gray-600 leading-7">
          Feel free to contact us for any questions
          about your orders or products.
        </p>
      </div>
    </div>
  );
}

export default Contact;
