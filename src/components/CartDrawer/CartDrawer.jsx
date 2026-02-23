import { useDispatch, useSelector } from 'react-redux';
import {
  selectCartItems, selectCartTotal, selectCartOpen,
  closeCart, removeFromCart, updateQuantity
} from '../../store/cartSlice';
import { FiX, FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import './CartDrawer.scss';

export default function CartDrawer() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const isOpen = useSelector(selectCartOpen);

  return (
    <>
      <div className={`cart-overlay${isOpen ? ' open' : ''}`} onClick={() => dispatch(closeCart())} />
      <div className={`cart-drawer${isOpen ? ' open' : ''}`}>
        <div className="cart-drawer__header">
          <div>
            <span className="section-label">Shopping</span>
            <h3>Your Cart</h3>
          </div>
          <button onClick={() => dispatch(closeCart())} className="cart-drawer__close">
            <FiX size={20} />
          </button>
        </div>

        <div className="cart-drawer__items">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <div className="empty-icon">🧵</div>
              <p>Your cart is empty</p>
              <span>Add accessories or book a service to get started</span>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item__image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="cart-item__info">
                  <h4>{item.name}</h4>
                  <p className="cart-item__price">₹{item.price.toLocaleString()}</p>
                  <div className="cart-item__qty">
                    <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>
                      <FiMinus size={12} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>
                      <FiPlus size={12} />
                    </button>
                  </div>
                </div>
                <button className="cart-item__remove" onClick={() => dispatch(removeFromCart(item.id))}>
                  <FiTrash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__total">
              <span>Total</span>
              <span className="total-amount">₹{total.toLocaleString()}</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Proceed to Checkout
            </button>
            <p className="cart-drawer__note">Custom items require consultation. Our team will contact you.</p>
          </div>
        )}
      </div>
    </>
  );
}
