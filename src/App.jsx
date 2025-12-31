import "./App.css";

import {
  About,
  Contact,
  Footer,
  Navbar,
  NotFound,
  ProductDetails,
  ProductList,
} from "./components";
import { Offline, Online } from "react-detect-offline";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <Navbar />
      <Online>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Online>
      <Offline>
        <div className="offline-message d-flex justify-content-center align-items-center vh-100">
          <div className="alert alert-danger text-center p-4">
            You are offline. Please check your internet connection.
          </div>
        </div>
      </Offline>
      <Footer />
    </>
  );
}

export default App;
