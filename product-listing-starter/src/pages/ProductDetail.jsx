import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message || "Error");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="text-center py-5">Loading...</div>;
  if (error) return <div className="text-center text-danger py-5">Error: {error}</div>;
  if (!product) return null;

  return (
    <div className="row g-4">
      <div className="col-md-5">
        <div className="card p-3">
          <img src={product.image} alt={product.title} className="img-fluid" style={{height: "400px", objectFit: "contain"}}/>
        </div>
      </div>
      <div className="col-md-7">
        <h2>{product.title}</h2>
        <p className="text-muted">{product.category}</p>
        <h3 className="text-primary">₹{product.price}</h3>
        <p>{product.description}</p>
        <div className="mt-4">
          <button className="btn btn-success me-2">Add to Cart</button>
          <Link to="/products" className="btn btn-outline-secondary">Back to products</Link>
        </div>
      </div>
    </div>
  );
}
