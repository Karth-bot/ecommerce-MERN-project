import{useNavigate} from "react-router-dom";
function Checkout() {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "20px" }}>
      <h1>Checkout Page</h1>
      <h3>Total Amount: ₹79999</h3>

      <button
        onClick={() => alert("Order Placed Successfully!")}
      >onClick={() => navigate("/checkout")}
        Place Order
      </button>
    </div>
  );
}


export default Checkout;