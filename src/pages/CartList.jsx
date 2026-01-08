import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Table, Button, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";

const CartList = () => {
  const [carts, setCarts] = useState([]);
  useEffect(() => { axios.get("https://dummyjson.com/carts").then((res) => setCarts(res.data.carts)); }, []);

  const handleDelete = (id) => {
      axios.delete(`https://dummyjson.com/carts/${id}`).then(() => {
          setCarts(carts.filter(c => c.id !== id));
          alert("Cart Deleted");
      });
  };

  return (
    <>
      <Container className="mt-4">
        <h2>Carts</h2>
        <Table striped bordered>
            <thead><tr><th>ID</th><th>User</th><th>Items</th><th>Total</th><th>Actions</th></tr></thead>
            <tbody>
                {carts.map(cart => (
                    <tr key={cart.id}>
                        <td>{cart.id}</td><td>{cart.userId}</td><td>{cart.totalQuantity}</td><td>${cart.total}</td>
                        <td>
                            <Link to={`/carts/${cart.id}`}><Button size="sm" variant="info">View</Button></Link>
                            <Button size="sm" variant="danger" className="ms-2" onClick={() => handleDelete(cart.id)}>Delete</Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
      </Container>
    </>
  );
};

export default CartList;