import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Products from "./pages/Products";
// import ProductDetail from "./pages/ProductDetail";

// export default function App() {
//   return (
//     <div>
//       <Navbar />
//       <main className="container my-4">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/products" element={<Products />} />
//           <Route path="/product/:id" element={<ProductDetail />} />
//         </Routes>
//       </main>
//     </div>
//   );
// }
const ProductCard = () => <div className="card">Sample Product
<button onClick={ () => console.log('clicked !!!')}>Click Here</button>
</div>;

const NavMenubar = () => <div className="card">Navigation Menu Bar</div>;

function App() {
  return (
    <>
      <h1 className="text-center mt-3">My Store</h1>
      <NavMenubar />
      <ProductCard />
    </>
  );
}

export default App;