import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { ClipLoader } from "react-spinners";
import { Helmet } from "react-helmet";
import Swal from "sweetalert2";
import axios from "axios";

export const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  useEffect(() => {
    const getProduct = async () => {
      try {
        const { data } = await axios.get(
          `https://fakestoreapi.com/products/${id}`
        );
        setProduct(data);
      } catch (e) {
        console.error("Error fetching product:", e);
      }
    };
    getProduct();
  }, [id]);

  const addToCart = () => {
    Swal.fire({
      icon: "success",
      title: "Added To Cart !",
      text: `${product.title} has been added.`,
      confirmButtonColor: "#0d6efd",
    });
  };

  if (!product) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <ClipLoader color="#0d6efd" size={60} />
      </div>
    );
  }

  return (
    <div className="card mb-3 p-3">
      <Helmet>
        <title>{product.title} - Product Details</title>
      </Helmet>
      <div className="row">
        <div className="col-md-4">
          <Link to="/" className="btn btn-outline-secondary mb-4">
            ← Back to Products
          </Link>
          <img src={product.image} alt={product.title} className="img-fluid" />
        </div>
        <div className="col-md-8 p-5">
          <h3>{product.title}</h3>
          <p className="text-muted">{product.category}</p>
          <p>{product.description}</p>
          <h4>${product.price}</h4>
          <button onClick={addToCart} className="btn btn-primary btn-lg">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
