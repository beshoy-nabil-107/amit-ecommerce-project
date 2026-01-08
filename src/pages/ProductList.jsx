import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Button, Form, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sort, setSort] = useState("");
  
  const [skip, setSkip] = useState(0);
  const [limit] = useState(30); 
  const [total, setTotal] = useState(0);

  const dispatch = useDispatch();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/products/categories");
        setCategories(res.data);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

        if (search) {
          url = `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`;
        } else if (selectedCategory) {
          url = `https://dummyjson.com/products/category/${selectedCategory.slug}?limit=${limit}&skip=${skip}`;
        }

        if (sort) {
          url += `&sortBy=${sort}&order=asc`;
        }

        const res = await axios.get(url);
        setProducts(res.data.products);
        setTotal(res.data.total);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [skip, search, selectedCategory, sort, limit]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await axios.delete(`https://dummyjson.com/products/${id}`);
        setProducts(products.filter((p) => p.id !== id));
        alert("Product Deleted (Mock)");
      } catch (err) {
        alert("Error deleting product");
      }
    }
  };

  const handleNext = () => { if (skip + limit < total) setSkip(skip + limit); };
  const handlePrev = () => { if (skip - limit >= 0) setSkip(skip - limit); };

  return (
    <>
      <Container className="mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2>Products</h2>
          <Link to="/products/add" className="btn btn-success">+ Add Product</Link>
        </div>

        <Row className="mb-4">
          <Col md={4}>
            <Form.Control 
              placeholder="Search..." 
              value={search} 
              onChange={(e) => { setSearch(e.target.value); setSkip(0); }} 
            />
          </Col>
          <Col md={4}>
            <Form.Select onChange={(e) => { 
                setSelectedCategory(e.target.value ? JSON.parse(e.target.value) : ""); 
                setSkip(0); 
            }}>
              <option value="">All Categories</option>
              {categories.map((cat, idx) => (
                <option key={idx} value={JSON.stringify(cat)}>{cat.name}</option>
              ))}
            </Form.Select>
          </Col>
          <Col md={4}>
            <Form.Select onChange={(e) => setSort(e.target.value)}>
              <option value="">Sort By...</option>
              <option value="title">Title</option>
              <option value="price">Price</option>
              <option value="rating">Rating</option>
            </Form.Select>
          </Col>
        </Row>

        {loading ? <Spinner animation="border" className="d-block mx-auto" /> : (
          <>
            <Row>
              {products.map((el) => (
                <Col md={4} lg={3} className="mb-4" key={el.id}>
                  <Card className="h-100 shadow-sm">
                    <Card.Img variant="top" src={el.thumbnail} style={{ height: "180px", objectFit: "contain", padding: "10px" }} />
                    <Card.Body className="d-flex flex-column">
                      <Card.Title style={{ fontSize: "1.1rem" }}>{el.title}</Card.Title>
                      <Card.Text className="text-primary fw-bold">${el.price}</Card.Text>
                      <div className="mt-auto">
                        <div className="d-flex justify-content-between mb-2">
                            <Link to={`/products/${el.id}`} className="btn btn-info btn-sm text-white">View</Link>
                            <Link to={`/products/edit/${el.id}`} className="btn btn-warning btn-sm">Edit</Link>
                            <Button variant="danger" size="sm" onClick={() => handleDelete(el.id)}>Del</Button>
                        </div>
                        <Button variant="dark" className="w-100" onClick={() => dispatch(addToCart(el))}>Add to Cart</Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Pagination Controls */}
            <div className="d-flex justify-content-center align-items-center mt-4 mb-5">
              <Button variant="secondary" disabled={skip === 0} onClick={handlePrev}>Previous</Button>
              <span className="mx-3 fw-bold">Page {(skip / limit) + 1} of {Math.ceil(total / limit)}</span>
              <Button variant="secondary" disabled={skip + limit >= total} onClick={handleNext}>Next</Button>
            </div>
          </>
        )}
      </Container>
    </>
  );
};

export default ProductList;