import { useNavigate } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string | null;
  quantity: number;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: number) => void;
}

function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() =>
        navigate(`/product/${product.id}`, {
          state: { product },
        })
      }
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "1rem",
        width: "220px",
        cursor: "pointer",
      }}
    >
      {product.image && (
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "150px",
            objectFit: "cover",
            borderRadius: "4px",
          }}
        />
      )}

      <h3>{product.name}</h3>

      <p>₹{product.price}</p>

      <p>In stock: {product.quantity}</p>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart(product.id);
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;