import { useEffect, useState } from "react";

import { ProductCard } from "./";
import axios from "axios";

export const ProductList = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const getProducts = async () => {
      const { data } = await axios.get("https://fakestoreapi.com/products/");
      setProducts(data);
    };
    getProducts();
  }, []);

  return (
    <div className="row">
      {products.map((product) => (
        <div className="col-md-4 mb-4">
          <div className="card h-100">
            <img
              src={product.image}
              className="card-img-top p-3"
              alt={product.title}
              style={{ height: "250px", objectFit: "contain" }}
            />
            <div className="card-body">
              <h5 className="card-title">{product.title}</h5>
              <p className="card-text text-truncate">{product.description}</p>
              <p className="card-text fw-bold">${product.price}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
