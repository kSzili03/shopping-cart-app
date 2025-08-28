import { useCart } from '../../context/CartContext';  // Hook to access cart state and actions
import type { ProductCardProps } from '../../types/Product/ProductCard';  // Props type for ProductCard

/**
 * Component: ProductCard
 *
 * Displays an individual product in a card format including image, title, short description,
 * price, and an add-to-cart button. Supports hover effects and click selection.
 *
 * Props:
 * - product: Product object containing id, title, price, description, image, and category.
 * - onSelectProduct: Callback function triggered when the user clicks on the card.
 */
const ProductCard: React.FC<ProductCardProps> = ({ product, onSelectProduct }) => {
  const { cart, addToCart } = useCart();  // Destructure cart state and addToCart function from context
  const cartItem = cart.find(item => item.product.id === product.id);  // Check if the product is already in the cart

  return (
    <div
      className="card shadow-sm border-0 rounded-4 text-center bg-light"
      style={{
        width: '100%',
        maxWidth: '280px',  // Limit card width
        cursor: 'pointer',  // Pointer cursor on hover
        transition: 'transform 0.2s ease-in-out',  // Smooth hover animation
      }}
      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}  // Scale up on hover
      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}      // Scale back when hover ends
      onClick={() => onSelectProduct(product)}  // Trigger selection callback on click
    >
      {/* Product Image */}
      <img
        src={product.image}                     // Image URL
        alt={product.title}                     // Alt text for accessibility
        className="card-img-top rounded-top"
        style={{ height: '200px', objectFit: 'cover' }}  // Fit image properly within card
      />

      {/* Card Body: Title, Description, Price */}
      <div className="card-body px-3 pb-4">
        <h5 className="card-title text-truncate fw-bold">{product.title}</h5>  {/* Product title */}
        <p className="card-text text-muted small text-truncate">{product.description}</p> {/* Shortened description */}
        <p className="h5 text-success mt-2">${product.price.toFixed(2)}</p>  {/* Price formatted with two decimals */}

        {/* Add to Cart Button */}
        <button
          className="btn btn-outline-dark btn-lg mt-2 w-100"
          onClick={e => {
            e.stopPropagation();  // Prevent triggering card click when pressing button
            if (!cartItem) {      // Add product to cart only if not already present
              addToCart(product);
            }
          }}
          disabled={!!cartItem}  // Disable button if product is already in cart
        >
          <i className="bi bi-bag-plus me-2"></i>
          {cartItem ? 'In Cart' : 'Add to Cart'}  {/* Dynamic button label */}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
