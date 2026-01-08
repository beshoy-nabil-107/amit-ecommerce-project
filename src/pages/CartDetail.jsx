import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Table, Button, Spinner } from "react-bootstrap";

const CartDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);

  useEffect(() => { axios.get(`https://dummyjson.com/carts/${id}`).then((res) => setCart(res.data)); }, [id]);

  if (!cart) return <Spinner animation="border" className="m-5" />;

  return (
    <>
      <Container className="mt-5">
        <Button variant="secondary" onClick={() => navigate(-1)}>Back</Button>
        <h3 className="mt-3">Cart #{cart.id}</h3>
        <Table bordered>
            <thead><tr><th>Product</th><th>Price</th><th>Qty</th><th>Total</th></tr></thead>
            <tbody>
                {cart.products.map(p => (
                    <tr key={p.id}><td>{p.title}</td><td>${p.price}</td><td>{p.quantity}</td><td>${p.total}</td></tr>
                ))}
            </tbody>
        </Table>
      </Container>
    </>
  );
};

export default CartDetail;