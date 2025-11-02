// import React, { useEffect, useState } from "react";
// import ProductCard from "../components/ProductCard";

// export default function Products() {
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [filter, setFilter] = useState("all");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         const [prodRes, catRes] = await Promise.all([
//           fetch('https://fakestoreapi.com/products'),
//           fetch('https://fakestoreapi.com/products/categories')
//         ]);
//         if(!prodRes.ok || !catRes.ok) throw new Error('Failed to fetch');
//         const productsData = await prodRes.json();
//         const categoriesData = await catRes.json();
//         setProducts(productsData);
//         setCategories(categoriesData);
//       } catch (err) {
//         setError(err.message || "Error");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   const visible = products.filter(p => 
//     (filter === 'all' || p.category === filter) &&
//     p.title.toLowerCase().includes(search.toLowerCase())
//   );

//   if (loading) return <div className="text-center py-5">Loading...</div>;
//   if (error) return <div className="text-center text-danger py-5">Error: {error}</div>;

//   return (
//     <div>
//       <div className="d-flex gap-3 mb-4 align-items-center">
//         <select className="form-select w-auto" value={filter} onChange={e=>setFilter(e.target.value)}>
//           <option value="all">All Categories</option>
//           {categories.map(cat=> <option value={cat} key={cat}>{cat}</option>)}
//         </select>
//         <input className="form-control" placeholder="Search products..." value={search} onChange={e=>setSearch(e.target.value)}/>
//       </div>

//       <div className="row g-3">
//         {visible.map(p => (
//           <div className="col-sm-6 col-md-4 col-lg-3" key={p.id}>
//             <ProductCard product={p} />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// src/pages/Products.jsx
import React from "react";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const products = [
    { id: 1, title: "T-Shirt", price: 499, image: "https://via.placeholder.com/150" },
    { id: 2, title: "Sneakers", price: 1999, image: "https://via.placeholder.com/150" },
    { id: 3, title: "Watch", price: 1499, image: "https://via.placeholder.com/150" },
  ];

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Products</h2>
      <div className="d-flex flex-wrap gap-4 justify-content-center">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
};

export default Products;

