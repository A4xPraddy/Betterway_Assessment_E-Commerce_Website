import React, { memo } from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = memo(({ product }) => {
  const { addToCart, isInCart, getCartItem } = useCart();
  
  if (!product || !product.id) {
    return null;
  }

  const inStock = (product.stock || 0) > 0;
  const alreadyInCart = isInCart(product.id);
  const cartItem = getCartItem(product.id);

  const handleAddToCart = () => {
    if (inStock) {
      addToCart(product);
    }
  };

  const price = product.price || 0;
  const title = product.title || 'Untitled Product';
  const category = product.category || 'Uncategorized';
  const thumbnail = product.thumbnail || '';

  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={thumbnail} 
          alt={title}
          onError={(e) => {
            e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23ddd" width="200" height="200"/%3E%3Ctext fill="%23999" font-family="sans-serif" font-size="14" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3ENo Image%3C/text%3E%3C/svg%3E';
          }}
        />
        {!inStock && (
          <div className="out-of-stock-badge">Out of Stock</div>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-title">{title}</h3>
        <p className="product-category">{category}</p>
        
        <div className="product-footer">
          <span className="product-price">
            ${price.toFixed(2)}
          </span>
          <button
            className={`add-to-cart-btn ${!inStock ? 'disabled' : ''} ${alreadyInCart ? 'in-cart' : ''}`}
            onClick={handleAddToCart}
            disabled={!inStock}
          >
            {alreadyInCart && cartItem
              ? `In Cart (${cartItem.quantity})` 
              : 'Add to Cart'
            }
          </button>
        </div>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
