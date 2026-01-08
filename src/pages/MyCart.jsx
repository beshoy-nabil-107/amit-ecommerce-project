import { Container, Table, Button, Alert } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../store/cartSlice";
import { useNavigate } from "react-router-dom";

const MyCart = () => {
  const { items, totalQuantity } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <>
      <Container className="mt-5">
        <h2 className="mb-4">My Shopping Cart</h2>
        
        {items.length === 0 ? (
          <Alert variant="info">
            Your cart is empty. <Alert.Link onClick={() => navigate("/products")}>Go Shopping</Alert.Link>
          </Alert>
        ) : (
          <>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>
                        <div className="d-flex align-items-center">
                            <img src={item.thumbnail} alt={item.title} style={{width: "50px", height: "50px", objectFit: "cover", marginRight: "10px"}} />
                            {item.title}
                        </div>
                    </td>
                    <td>${item.price}</td>
                    <td>{item.quantity}</td>
                    <td>${(item.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <Button variant="danger" size="sm" onClick={() => dispatch(removeFromCart(item.id))}>Remove</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            
            <div className="d-flex justify-content-between align-items-center mt-4 p-3 bg-light rounded">
                <h4>Total Items: {totalQuantity}</h4>
                <h3 className="text-success">Total Price: ${totalPrice.toFixed(2)}</h3>
            </div>
            
            <div className="d-flex justify-content-end mt-3 gap-2">
                <Button variant="outline-danger" onClick={() => dispatch(clearCart())}>Clear Cart</Button>
                <Button variant="success" onClick={() => alert("Checkout Feature Coming Soon!")}>Checkout</Button>
            </div>
          </>
        )}
      </Container>
    </>
  );
};

export default MyCart;