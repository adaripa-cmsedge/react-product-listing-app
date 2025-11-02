// import React from "react";
// import { Link } from "react-router-dom";

// export default function ProductCard({ product }) {
//   return (
//     <div className="card h-100 shadow-sm">
//       <img src={product.image} className="card-img-top p-3" alt={product.title} style={{height: "200px", objectFit: "contain"}}/>
//       <div className="card-body d-flex flex-column">
//         <h6 className="card-title">{product.title}</h6>
//         <p className="text-muted small mb-2">{product.category}</p>
//         <div className="mt-auto d-flex justify-content-between align-items-center">
//           <strong className="h6 mb-0">₹{product.price}</strong>
//           <Link to={`/product/${product.id}`} className="btn btn-sm btn-primary">View</Link>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/components/ProductCard.jsx
import React from "react";
import "./ProductCard.scss";

const ProductCard = ({ title, price, image }) => {
  return (
    <div className="card shadow-sm p-3 text-center" style={{ width: "16rem" }}>
      <img src={image} alt={title} className="card-img-top" />
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text text-muted">₹{price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
