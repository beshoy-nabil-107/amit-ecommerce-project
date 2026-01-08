import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <>
      <Container className="mt-5">
        <h1>Dashboard</h1>
        <Row className="mt-4">
            <Col md={4}>
                <Card className="text-center p-4">
                    <Card.Title>Products</Card.Title>
                    <Link to="/products" className="btn btn-primary">Manage Products</Link>
                </Card>
            </Col>
            <Col md={4}>
                <Card className="text-center p-4">
                    <Card.Title>Users</Card.Title>
                    <Link to="/users" className="btn btn-primary">Manage Users</Link>
                </Card>
            </Col>
            <Col md={4}>
                <Card className="text-center p-4">
                    <Card.Title>Carts</Card.Title>
                    <Link to="/carts" className="btn btn-primary">Manage Carts</Link>
                </Card>
            </Col>
        </Row>
      </Container>
    </>
  );
};

export default Dashboard;