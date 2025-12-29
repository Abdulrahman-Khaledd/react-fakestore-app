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
    <div className="row mx-auto my-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
