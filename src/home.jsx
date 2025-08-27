import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"
function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=30")
      .then((res) => res.json())
      .then((data) => {
        const foodProducts = data.products.filter(
          (item) =>
            item.category === "groceries" ||
            item.title.toLowerCase().includes("food")
        );
        setProducts(foodProducts);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4 fw-bold brand-spark">
        <span className="rounded-circle d-inline-block align-middle me-2 brand-dot" />
        Talabatak
      </h1>

      <div className="row row-cols-1 row-cols-md-3 g-4">
        {products.map((item) => (
          <div className="col" key={item.id}>
            <div
              className="card h-100 border-0 shadow-sm card-rotate"
              style={{ backgroundColor: "#fff8e7" }}
            >
              <div className="position-relative overflow-hidden rounded-top">
                <div className="ratio ratio-4x3">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="img-fluid object-fit-cover img-zoom"
                  />
                </div>

                {item.discountPercentage ? (
                  <span className="badge bg-danger position-absolute top-0 start-0 m-2 badge-pop">
                    {Math.round(item.discountPercentage)}% OFF
                  </span>
                ) : null}
              </div>

              <div className="card-body text-center d-flex flex-column">
                <h5
                  className="card-title mb-2 text-truncate"
                  title={item.title}
                >
                  {item.title}
                </h5>

                <p className="card-text text-muted small mb-3 line-clamp-2">
                  {item.description}
                </p>

                <p className="fw-bold mb-3 price-text">
                  ${Number(item.price).toFixed(2)}
                </p>

                <button
                  type="button"
                  className="btn btn-warning w-100 fw-semibold btn-bounce mt-auto"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}

        {products.length === 0 && (
          <div className="col-12">
            <div className="alert alert-warning text-center">
              No groceries/food items found.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
