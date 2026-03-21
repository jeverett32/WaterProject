import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import type { CartItem } from "../types/CartItem";

function CartPage() {
    const navigate = useNavigate();
    const {cart} = useCart();
    const {removeFromCart} = useCart();

    return (
        <div className="container mt-4">
            <h2>Your Cart</h2>
            <div>
                {cart.length === 0 ? (<p>Your cart is empty.</p>) : (
                    <ul>
                        {cart.map((item: CartItem) => (
                            <li key={item.projectId}>
                                {item.projectName}: ${item.donationAmount.toFixed(2)}
                                <button onClick={() => removeFromCart(item.projectId)}>Remove</button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            <h3>Total: ${cart.reduce((sum, item) => sum + (item.donationAmount || 0), 0).toFixed(2)}</h3>
            <button className="btn btn-primary">Checkout</button>
            <button className="btn btn-secondary" onClick={() => navigate('/projects')}>
                Continue Shopping
            </button>
        </div>
    );
}

export default CartPage;