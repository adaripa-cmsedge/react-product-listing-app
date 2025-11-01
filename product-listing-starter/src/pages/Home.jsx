import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="py-5 text-center">
      <h1 className="display-6">Welcome to ShopStarter</h1>
      <p className="lead">A lightweight React + Bootstrap starter for your product listing app.</p>
      <Link to="/products" className="btn btn-lg btn-primary">Browse Products</Link>
    </div>
  );
}
