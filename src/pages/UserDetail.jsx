import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Card, Spinner, Button } from "react-bootstrap";

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => { axios.get(`https://dummyjson.com/users/${id}`).then((res) => setUser(res.data)); }, [id]);

  if (!user) return <Spinner animation="border" className="m-5" />;

  return (
    <>
      <Container className="mt-5">
        <Button variant="secondary" onClick={() => navigate(-1)} className="mb-3">Back</Button>
        <Card>
            <Card.Body>
                <Card.Title>{user.firstName} {user.lastName}</Card.Title>
                <Card.Text>Email: {user.email}</Card.Text>
                <Card.Text>Phone: {user.phone}</Card.Text>
            </Card.Body>
        </Card>
      </Container>
    </>
  );
};

export default UserDetail;