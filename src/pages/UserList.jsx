import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Table, Button, Spinner, Form } from "react-bootstrap";
import { Link } from "react-router-dom";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [skip, setSkip] = useState(0);
  const [limit] = useState(20);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchUsers = async () => {
        setLoading(true);
        try {
            let url = `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;
            if (search) {
                url = `https://dummyjson.com/users/search?q=${search}&limit=${limit}&skip=${skip}`;
            }

            const res = await axios.get(url);
            setUsers(res.data.users);
            setTotal(res.data.total);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    fetchUsers();
  }, [search, skip, limit]);

  return (
    <>
      <Container className="mt-4">
        <div className="d-flex justify-content-between mb-3">
            <h2>Users List</h2>
            <Form.Control 
                placeholder="Search users..." 
                style={{width: "300px"}} 
                onChange={(e) => { setSearch(e.target.value); setSkip(0); }} 
            />
        </div>
        
        {loading ? <Spinner animation="border" className="d-block mx-auto" /> : (
            <>
            <Table striped bordered hover responsive>
                <thead><tr><th>ID</th><th>Avatar</th><th>Name</th><th>Email</th><th>Actions</th></tr></thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td><img src={user.image} alt="user" style={{width: "40px", borderRadius: "50%"}}/></td>
                            <td>{user.firstName} {user.lastName}</td>
                            <td>{user.email}</td>
                            <td><Link to={`/users/${user.id}`}><Button size="sm" variant="info">View Profile</Button></Link></td>
                        </tr>
                    ))}
                </tbody>
            </Table>
            <div className="d-flex justify-content-center mt-3 mb-5">
                 <Button disabled={skip === 0} onClick={() => setSkip(skip - limit)} className="me-2">Prev</Button>
                 <span className="align-self-center fw-bold">Page {(skip/limit)+1}</span>
                 <Button disabled={skip + limit >= total} onClick={() => setSkip(skip + limit)} className="ms-2">Next</Button>
            </div>
            </>
        )}
      </Container>
    </>
  );
};

export default UserList;