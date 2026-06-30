import { useLocation } from "react-router-dom";

function ProductDetails() {
  const { state } = useLocation();

  if (!state) {
    return <h2 style={{ padding: "2rem" }}>Product not found.</h2>;
  }

  const product = state.product;

  return (
    <div
      style={{
        display: "flex",
        gap: "50px",
        padding: "40px",
        alignItems: "flex-start",
        maxWidth: "1300px",
        margin: "0 auto",
      }}
    >
      {/* Product Image */}
      <div>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "350px",
            height: "350px",
            objectFit: "contain",
            backgroundColor: "#fff",
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "10px",
          }}
        />
      </div>

      {/* Product Details */}
      <div style={{ flex: 1 }}>
        <h1
          style={{
            marginBottom: "10px",
            fontSize: "48px",
          }}
        >
          {product.name}
        </h1>

        <p
          style={{
            color: "#f0c14b",
            fontSize: "22px",
            marginBottom: "15px",
          }}
        >
          ⭐⭐⭐⭐☆ (4.5/5) • 128 Ratings
        </p>

        <hr />

        <h2
          style={{
            color: "#B12704",
            fontSize: "42px",
            marginTop: "20px",
          }}
        >
          ₹{product.price}
        </h2>

        <table
          style={{
            width: "100%",
            marginTop: "25px",
            borderCollapse: "collapse",
            fontSize: "20px",
          }}
        >
          <tbody>
            <tr>
              <td style={{ padding: "8px 0", fontWeight: "bold" }}>
                Availability
              </td>
              <td style={{ color: "green" }}>
                In Stock ({product.quantity})
              </td>
            </tr>

            <tr>
              <td style={{ padding: "8px 0", fontWeight: "bold" }}>
                Brand
              </td>
              <td>Sony</td>
            </tr>

            <tr>
              <td style={{ padding: "8px 0", fontWeight: "bold" }}>
                Category
              </td>
              <td>Headphones</td>
            </tr>

            <tr>
              <td style={{ padding: "8px 0", fontWeight: "bold" }}>
                Warranty
              </td>
              <td>1 Year Manufacturer Warranty</td>
            </tr>

            <tr>
              <td style={{ padding: "8px 0", fontWeight: "bold" }}>
                Delivery
              </td>
              <td>Free Delivery by Saturday</td>
            </tr>
          </tbody>
        </table>

        <hr style={{ margin: "25px 0" }} />

        <h2>About this item</h2>

        <ul
          style={{
            lineHeight: "2",
            fontSize: "18px",
          }}
        >
          <li>Industry-leading Active Noise Cancellation.</li>
          <li>Up to 30 hours battery life.</li>
          <li>Bluetooth 5.3 wireless connectivity.</li>
          <li>Fast USB-C charging support.</li>
          <li>Built-in microphone for crystal-clear calls.</li>
          <li>Touch controls for music and volume.</li>
          <li>Comfortable over-ear cushions for extended use.</li>
          <li>Compatible with Android, iPhone, Windows and Mac.</li>
        </ul>

        <hr style={{ margin: "25px 0" }} />

        <h2>Product Specifications</h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "18px",
          }}
        >
          <tbody>
            <tr>
              <td style={{ padding: "8px", fontWeight: "bold" }}>Model</td>
              <td>WH-1000XM5</td>
            </tr>

            <tr>
              <td style={{ padding: "8px", fontWeight: "bold" }}>
                Wireless Type
              </td>
              <td>Bluetooth 5.3</td>
            </tr>

            <tr>
              <td style={{ padding: "8px", fontWeight: "bold" }}>
                Battery Life
              </td>
              <td>Up to 30 Hours</td>
            </tr>

            <tr>
              <td style={{ padding: "8px", fontWeight: "bold" }}>
                Charging Time
              </td>
              <td>3.5 Hours</td>
            </tr>

            <tr>
              <td style={{ padding: "8px", fontWeight: "bold" }}>
                Weight
              </td>
              <td>250 g</td>
            </tr>

            <tr>
              <td style={{ padding: "8px", fontWeight: "bold" }}>Color</td>
              <td>Black</td>
            </tr>

            <tr>
              <td style={{ padding: "8px", fontWeight: "bold" }}>
                Connectivity
              </td>
              <td>Bluetooth, NFC, USB-C</td>
            </tr>

            <tr>
              <td style={{ padding: "8px", fontWeight: "bold" }}>
                Noise Cancellation
              </td>
              <td>Active Noise Cancellation (ANC)</td>
            </tr>

            <tr>
              <td style={{ padding: "8px", fontWeight: "bold" }}>
                Microphone
              </td>
              <td>Built-in with Voice Assistant</td>
            </tr>

            <tr>
              <td style={{ padding: "8px", fontWeight: "bold" }}>
                Manufacturer
              </td>
              <td>Sony Corporation</td>
            </tr>

            <tr>
              <td style={{ padding: "8px", fontWeight: "bold" }}>
                Country of Origin
              </td>
              <td>Japan</td>
            </tr>
          </tbody>
        </table>

        <hr style={{ margin: "25px 0" }} />

        <h2>Shipping & Return Information</h2>

        <ul
          style={{
            lineHeight: "2",
            fontSize: "18px",
          }}
        >
          <li>🚚 Free Standard Delivery</li>
          <li>📦 Estimated Delivery: 2–4 Business Days</li>
          <li>🔄 7-Day Replacement Policy</li>
          <li>🛡️ 1-Year Manufacturer Warranty</li>
          <li>💳 Cash on Delivery Available</li>
          <li>✔️ Secure Packaging</li>
        </ul>
      </div>
    </div>
  );
}

export default ProductDetails;