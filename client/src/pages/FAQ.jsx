
function FAQ() {
  const questions = [
    {
      question: "How can I place an order?",
      answer:
        "Browse our products, select your favorite item and click Add to Cart to place your order."
    },
    {
      question: "Do you offer free delivery?",
      answer:
        "Yes! Get free delivery on shopping over ৳1,500."
    },
    {
      question: "How can I contact OLIKH Mart?",
      answer:
        "You can contact us through olikhmart@gmail.com or call 01341833244."
    },
    {
      question: "Can I return a product?",
      answer:
        "Please check our Return Policy page for details about product returns."
    },
    {
      question: "How long does delivery take?",
      answer:
        "Delivery time may vary depending on your location."
    }
  ];

  return (
    <div className="w-full max-w-[1504px] mx-auto px-[clamp(12px,3.3vw,32px)] py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-[#604532] mb-3">
        Frequently Asked Questions
      </h1>

      <p className="text-gray-600 mb-8">
        Find answers to your common questions.
      </p>

      <div className="space-y-5">
        {questions.map((item, index) => (
          <div
            className="border border-gray-200 rounded-none p-6"
            key={index}
          >
            <h3 className="text-lg font-bold mb-3">
              {item.question}
            </h3>

            <p className="text-gray-600 leading-7">
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQ;
