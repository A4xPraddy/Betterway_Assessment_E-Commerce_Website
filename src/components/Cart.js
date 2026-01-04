import React from 'react';
import { useCart } from '../context/CartContext';

const Cart = ({ isOpen, onClose }) => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    getTotalItems, 
    getTotalPrice 
  } = useCart();

  if (!isOpen) return null;

  const handleDecrease = (item) => {
    if (item && item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleIncrease = (item) => {
    if (item && item.quantity < (item.stock || 0)) {
      updateQuantity(item.id, item.quantity + 1);
    }
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="cart-content">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => {
                  if (!item || !item.id) return null;
                  
                  return (
                    <div key={item.id} className="cart-item">
                    <img 
                      src={item.thumbnail || ''} 
                      alt={item.title || 'Product'} 
                      className="cart-item-image"
                      onError={(e) => {
                        e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="80" height="80"%3E%3Crect fill="%23ddd" width="80" height="80"/%3E%3C/svg%3E';
                      }}
                    />
                    
                    <div className="cart-item-info">
                      <h4 className="cart-item-title">{item.title || 'Untitled Product'}</h4>
                      <p className="cart-item-price">
                        ${(item.price || 0).toFixed(2)}
                      </p>
                      
                      <div className="cart-item-controls">
                        <div className="quantity-controls">
                          <button 
                            onClick={() => handleDecrease(item)} 
                            disabled={!item.quantity || item.quantity <= 1} 
                            className="quantity-btn"
                          >
                            −
                          </button>
                          <span className="quantity">{item.quantity || 0}</span>
                          <button 
                            onClick={() => handleIncrease(item)} 
                            disabled={item.quantity >= (item.stock || 0)} 
                            className="quantity-btn"
                          >
                            +
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)} 
                          className="remove-btn"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    
                    <div className="cart-item-total">
                      ${((item.price || 0) * (item.quantity || 0)).toFixed(2)}
                    </div>
                    </div>
                  );
                })}
              </div>

              <div className="cart-footer">
                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Total Items:</span>
                    <span>{getTotalItems()}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total Price:</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
