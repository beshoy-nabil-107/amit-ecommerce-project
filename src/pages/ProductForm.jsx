import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Form, Button } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({ title: "", price: "", category: "" });

  useEffect(() => {
    if (id) {
      const fetchProduct = async () => {
          try {
              const res = await axios.get(`https://dummyjson.com/products/${id}`);
              setProduct({
                title: res.data.title,
                price: res.data.price,
                category: res.data.category
              });
          } catch (err) { console.error(err); }
      };
      fetchProduct();
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const url = id 
            ? `https://dummyjson.com/products/${id}` 
            : "https://dummyjson.com/products/add";
        
        const method = id ? "put" : "post";

        await axios[method](url, product);
        alert(`Product ${id ? "Updated" : "Added"} Successfully (Mock)`);
        navigate("/products");
    } catch (err) {
        console.error(err);
        alert("Operation Failed");
    }
  };

  return (
    <>
      <Container className="mt-5" style={{maxWidth: "500px"}}>
        <h2>{id ? "Edit Product" : "Add New Product"}</h2>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control type="text" value={product.title} onChange={(e) => setProduct({...product, title: e.target.value})} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Price</Form.Label>
            <Form.Control type="number" value={product.price} onChange={(e) => setProduct({...product, price: e.target.value})} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control type="text" value={product.category} onChange={(e) => setProduct({...product, category: e.target.value})} required />
          </Form.Group>
          <Button variant="primary" type="submit">{id ? "Update Product" : "Add Product"}</Button>
        </Form>
      </Container>
    </>
  );
};

export default ProductForm;