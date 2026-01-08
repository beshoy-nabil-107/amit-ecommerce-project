import React, { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registration Successful (Mock)");
    navigate("/login");
  };

  return (
    <>
      <Container className="mt-5" style={{ maxWidth: "400px" }}>
        <h2 className="text-center">Register</h2>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control type="text" onChange={(e) => setData({...data, name: e.target.value})} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" onChange={(e) => setData({...data, email: e.target.value})} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" onChange={(e) => setData({...data, password: e.target.value})} />
          </Form.Group>
          <Button variant="success" type="submit" className="w-100">Register</Button>
        </Form>
      </Container>
    </>
  );
};

export default Register;