import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./HomePage";

import ContactPage from "./ContactPage";

import CartPage from "./CartPage";

import PageNotFound from "./PageNotFound";

const Routing = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/contact" element={<ContactPage />} />

        <Route path="/cartpage" element={<CartPage />} />

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Routing;
