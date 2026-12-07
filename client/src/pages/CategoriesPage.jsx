
function CategoriesPage() {
  const categories = [
    "Wall Art",
    "Canvas Painting",
    "Islamic Art",
    "Wooden Decor",
    "3D Wall Art",
  ];

  return (
    <div className="support-page">
      <h1>Our Categories</h1>
      <p>Explore our beautiful wall decor categories.</p>

      <div className="faq-container">
        {categories.map((category, index) => (
          <div className="support-card" key={index}>
            <h3>{category}</h3>
            <p>
              Explore our {category} collection at OLIKH Mart.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoriesPage;
