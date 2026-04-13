import React ,{useState} from "react";
function Onchangex() {
    const [name, setName] = useState("kiden");
    const [quantity, setQuantity] = useState(1);  
    const [comment, setComment] = useState("");
    const [payment, setPayment] = useState("");
    const [shipping, setShipping] = useState(false);
    function handleChange(e) {
        setName(e.target.value);
    }
    function handleQuantity(e) {
        setQuantity(e.target.value);
    }
    function handleComment(e) {
        setComment(e.target.value);
    }
    function handlePayment(e) {
        setPayment(e.target.value);
    }
    function handleShipping(e) {
        setShipping(e.target.value);
    }
    return (
        <div className="onchangex-container">
            <div className="form-group">
                <label htmlFor="name-input">Name</label>
                <input id="name-input" className="form-input" value={name} onChange={handleChange}/>
                <p className="form-output">Name: {name}</p>
            </div>
            <div className="form-group">
                <label htmlFor="quantity-input">Quantity</label>
                <input id="quantity-input" className="form-input" value={quantity} onChange={handleQuantity} type="number"/>
                <p className="form-output">Quantity: {quantity}</p>
            </div>
            <div className="form-group">
                <label htmlFor="comment-input">Comment</label>
                <textarea id="comment-input" className="form-textarea" value={comment} onChange={handleComment} placeholder="Enter your comment here..."/>
                <p className="form-output">Comment: {comment}</p>
            </div>
            <div className="form-group">
                <label htmlFor="payment-input">Payment Method</label>
                <select id="payment-input" className="form-select" value={payment} onChange={handlePayment}>
                    <option value="">Select Payment Method</option>
                    <option value="credit">Credit Card</option>
                    <option value="debit">Debit Card</option>
                    <option value="paypal">PayPal</option>
                </select>
                <p className="form-output">Payment Method: {payment}</p>
            </div>
            <label className="form-group">
                <input type="radio" value="pick-up" 
                 checked={shipping === "pick-up"} 
                 onChange={handleShipping} />
                Pick up
            </label><br/>
            <label className="form-group">
                <input type="radio" value="delivery"
                 checked={shipping === "delivery"} 
                 onChange={handleShipping} />
                Delivery
            </label>
                <p className="form-output">Shipping Method: {shipping}</p>
        </div>
    )

}
export default Onchangex;