import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Button, Spinner, Row, Col } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

const ProductDetail = () => {
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    axios.get(`https://dummyjson.com/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <Container className="mt-5"><Spinner animation="border" /></Container>;

  return (
    <>
      <Container className="mt-5">
        <Button variant="secondary" onClick={() => navigate(-1)} className="mb-3">Back</Button>
        <Row>
          <Col md={6}><img src={product.thumbnail} className="img-fluid" alt="product" /></Col>
          <Col md={6}>
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <h3>${product.price}</h3>
            <Button variant="success" onClick={() => dispatch(addToCart(product))}>Add To Cart</Button>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default ProductDetail;