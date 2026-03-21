import WelcomeBand from "../components/WelcomeBand";
import { useNavigate, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import type { CartItem } from "../types/CartItem";
import { useState } from "react";

function DonatePage() {
    
    const navigate = useNavigate();
    const { projectName, projectId } = useParams();
    const { addToCart } = useCart();
    const [donationAmount, setDonationAmount] = useState<number>(0);

    const handleAddToCart = () => {
        const newItem: CartItem = {
            projectId: Number(projectId),
            projectName : projectName || "Unknown Project",
            donationAmount
        };
        addToCart(newItem);
        navigate('/cart');
        }
    
    return (
        <>
            <WelcomeBand />
            <h2>Donate to {projectName}</h2>

            <div>
                <input 
                    type="number" 
                    placeholder="Enter donation amount" 
                    value={donationAmount} onChange={(e) => setDonationAmount(Number(e.target.value))} 
                />
                <button className="btn btn-primary" onClick={() => {
                    handleAddToCart();
                }}>
                    Add to Cart
                </button>
            </div>

            <button className="btn btn-secondary" onClick={() => navigate(-1)}>
                Back
            </button>
        </>
    );
}

export default DonatePage;