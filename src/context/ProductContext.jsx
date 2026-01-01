import { createContext, useEffect, useState } from "react";

import axios from "axios";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const getAllProducts = async () => {
    try {
      const { data } = await axios.get("https://fakestoreapi.com/products");
      setProducts(data);
    } catch (e) {
      console.error("Error fetching products:", e);
    }
  };

  const getCategories = async () => {
    try {
      const { data } = await axios.get(
        "https://fakestoreapi.com/products/categories"
      );
      setCategories(data);
    } catch (e) {
      console.error("Error fetching categories:", e);
    }
  };

  const getProductsByCategory = async (category) => {
    try {
      const { data } = await axios.get(
        `https://fakestoreapi.com/products/category/${category}`
      );
      setProducts(data);
    } catch (e) {
      console.error("Error fetching products:", e);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await getAllProducts();
      await getCategories();
    };
    loadData();
  }, []);

  return (
    <ProductContext.Provider
      value={{ products, categories, getProductsByCategory, getAllProducts }}
    >
      {children}
    </ProductContext.Provider>
  );
};