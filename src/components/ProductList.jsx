import { ClipLoader } from "react-spinners";
import { ProductCard } from "./";
import { ProductContext } from "../context/ProductContext";
import { useContext } from "react";

export const ProductList = () => {
  const { products, categories, getProductsByCategory, getAllProducts } = useContext(ProductContext);
  if (products.length === 0) {
    return (
      <div className="loading-screen d-flex justify-content-center align-items-center">
        <ClipLoader color="#0d6efd" size={60} />
      </div>
    );
  }
  return (
    <div className="row mx-auto my-4">
      <div className="mb-3 d-flex flex-column flex-md-row gap-2 justify-content-center align-items-md-center">
        <button
          className="btn btn-outline-primary me-2"
          onClick={getAllProducts}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              getProductsByCategory(cat);
            }}
            className="btn btn-outline-secondary me-2"
          >
            {cat}
          </button>
        ))}
      </div>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
