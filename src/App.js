import"./App.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import ProductDetails from "./ProductDetails";
import Checkout from "./Checkout";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const[cart, setCart] = useState(JSON.parse(localStorage.getItem("cart")) || []);
  const[sortOrder, setSortOrder] = useState("");
  const[category, setCategory] = useState("");

  function addToCart(product) {
    setCart([...cart, { ...product, quantity: 1 }]);
    alert(product.name + " added to cart!");
  }

const removeFromCart = (indexToRemove) => {
  setCart(cart.filter((_, index) => index !== indexToRemove));
};
 const increaseQuantity = (index) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity += 1;
    setCart(updatedCart);
  };

  const decreaseQuantity = (index) => {
    const updatedCart = [...cart];

    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
      setCart(updatedCart);
    }
  };
  const filteredProducts = products.filter((product) => {
  const matchesSearch = product.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
  category === "" || product.category === category;
  return matchesSearch && matchesCategory;
});

if (sortOrder === "low") {
  filteredProducts.sort((a, b) => a.price - b.price);
}

if (sortOrder === "high") {
  filteredProducts.sort((a, b) => b.price - a.price);
}

   const totalPrice = cart.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);
    useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);
    axios
      .get("http://localhost:5000/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));

    return (
  <BrowserRouter>
    <Routes>
      <Route
        path="/"
        element={
          <>
            <h2>Flipkart Clone</h2>
            <h3>Cart({cart.length})</h3>

            <input
              type="text"
              placeholder="Search Products..."
              style={{
                width: "300px",
                padding: "8px",
                margin: "20px"
              }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              style={{
                padding: "8px",
                margin: "20px"
              }}
            >
              <option value="">Sort By</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ marginLeft: "10px", padding: "8px" }}
            >
              <option value="">All Categories</option>
              <option value="Mobile">Mobile</option>
              <option value="Shoes">Shoes</option>
              <option value="Laptop">Laptop</option>
              <option value="Gaming">Gaming</option>
              <option value="Accessories">Accessories</option>
            </select>

            <div style={{ padding: "20px" }}>
              <div
                style={{
                  display: "flex",
                  gap: "20px",
                  flexWrap: "wrap",
                }}
              >
                {filteredProducts.map((product) => (
                  <Link
                    to={`/products/${product._id}`}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <div
                      key={product._id}
                      style={{
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                        padding: "15px",
                        width: "220px",
                        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                      }}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{
                          width: "180px",
                          height: "180px",
                          objectFit: "contain",
                          marginBottom: "10px"
                        }}
                      />

                      <h3>{product.name}</h3>
                      <p>⭐️⭐️⭐️⭐️☆ (4.2)</p>
                      <p>{product.price}</p>

                      <button
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <h2>Cart Items</h2>

            {cart.map((item, index) => (
              <div key={index}>
                {item.name} - ₹{item.price}

                <button style={{ marginLeft: "10px" }} onClick={() => decreaseQuantity(index)}>
                  -
                </button>

                <span style={{ margin: "0 10px" }}>{item.quantity}</span>

                <button
                  onClick={() => increaseQuantity(index)}
                >
                  +
                </button>

                <button
                  onClick={() => removeFromCart(index)}
                  style={{ marginLeft: "10px" }}
                >
                  Remove
                </button>
              </div>
            ))}
            <h3>Total Price: ₹{totalPrice}</h3>

            <button onClick={() => setCart([])}>
              Clear Cart
            </button>

            <Link to="/checkout">
              <button
                style={{
                  marginTop: "10px",
                  padding: "10px 20px",
                  marginLeft: "10px"
                }}
              >
                Proceed to Checkout
              </button>
            </Link>
          </>
        }
      />

      <Route
        path="/products/:id"
        element={<ProductDetails />}
      />

      <Route
        path="/checkout"
        element={<Checkout />}
      />
    </Routes>
  </BrowserRouter>
);
}
export default App;