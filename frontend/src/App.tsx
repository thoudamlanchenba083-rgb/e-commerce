import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import ProductCard from "./ProductCard";
import ProductDetails from "./pages/ProductDetails";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string | null;
  quantity: number;
}

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/products/")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data: Product[]) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleAddToCart = (productId: number) => {
    fetch("/api/cart/add/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        product_id: productId,
        quantity: 1,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        const product = products.find((p) => p.id === productId);

        if (!product) return;

        setCart((prevCart) => {
          const existing = prevCart.find((item) => item.id === productId);

          if (existing) {
            return prevCart.map((item) =>
              item.id === productId
                ? { ...item, quantity: data.cart_quantity }
                : item
            );
          }

          return [
            ...prevCart,
            {
              id: product.id,
              name: product.name,
              price: parseFloat(product.price),
              quantity: data.cart_quantity,
            },
          ];
        });
      })
      .catch(() => alert("Failed to add to cart"));
  };

  if (loading) return <p>Loading products...</p>;

  if (error) return <p>Error: {error}</p>;

  const grandTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div
            style={{
              padding: "2rem",
              display: "flex",
              gap: "3rem",
            }}
          >
            <div>
              <h1>Our Products</h1>

              <div
                style={{
                  display: "flex",
                  gap: "1rem",
                  flexWrap: "wrap",
                }}
              >
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            </div>

            <div
              style={{
                minWidth: "280px",
                borderLeft: "1px solid #444",
                paddingLeft: "2rem",
              }}
            >
              <h2>Your Cart</h2>

              {cart.length === 0 ? (
                <p>Cart is empty.</p>
              ) : (
                <>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                    }}
                  >
                    <thead>
                      <tr
                        style={{
                          textAlign: "left",
                          borderBottom: "1px solid #444",
                        }}
                      >
                        <th>Item</th>
                        <th>Qty</th>
                        <th>Subtotal</th>
                      </tr>
                    </thead>

                    <tbody>
                      {cart.map((item) => (
                        <tr key={item.id}>
                          <td>{item.name}</td>
                          <td>{item.quantity}</td>
                          <td>
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <h3 style={{ marginTop: "1rem" }}>
                    Total: ₹{grandTotal.toFixed(2)}
                  </h3>
                </>
              )}
            </div>
          </div>
        }
      />

      <Route
        path="/product/:id"
        element={<ProductDetails />}
      />
    </Routes>
  );
}

export default App;