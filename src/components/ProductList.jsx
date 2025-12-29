import { useEffect, useState } from "react";

import { ProductCard } from "./";
import axios from "axios";

export const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const getProducts = async () => {
    const { data } = await axios.get("https://fakestoreapi.com/products/");
    setProducts(data);
  };
  const getCategories = async () => {
    const { data } = await axios.get(
      "https://fakestoreapi.com/products/categories/"
    );
    setCategories(data);
    console.log(data);
  };
  useEffect(() => {
    getProducts();
    getCategories();
  }, []);

  return (
    <div className="row mx-auto my-4">
      <div className="mb-3">
        <button className="btn btn-outline-primary me-2" onClick={getProducts}>
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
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
