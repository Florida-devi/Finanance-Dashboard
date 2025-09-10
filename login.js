// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Container, Form, Button, Card } from 'react-bootstrap';

// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     if (email === 'user@example.com' && password === '123456') {
//       navigate('/dashboard');
//     } else {
//       alert('Invalid credentials!');
//     }
//   };

//   return (
//     <Container className="d-flex justify-content-center align-items-center vh-100">
//       <Card style={{ width: '400px' }} className="p-4 shadow">
//         <h3 className="mb-4 text-center">Login</h3>
//         <Form onSubmit={handleLogin}>
//           <Form.Group className="mb-3">
//             <Form.Label>Email</Form.Label>
//             <Form.Control 
//               type="email" 
//               value={email}
//               onChange={(e) => setEmail(e.target.value)} 
//               required 
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Password</Form.Label>
//             <Form.Control 
//               type="password" 
//               value={password}
//               onChange={(e) => setPassword(e.target.value)} 
//               required 
//             />
//           </Form.Group>

//           <Button variant="primary" type="submit" className="w-100">
//             Login
//           </Button>
//         </Form>
//       </Card>
//     </Container>
//   );
// };

// export default Login;

// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   MDBContainer,
//   MDBInput,
//   MDBBtn,
//   MDBCard,
//   MDBCardBody
// } from 'mdb-react-ui-kit';

// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     if (email === 'user@example.com' && password === '123456') {
//       navigate('/dashboard');
//     } else {
//       alert('Invalid credentials');
//     }
//   };

//   return (
//     <MDBContainer className="d-flex justify-content-center align-items-center vh-100">
//       <MDBCard style={{ width: '400px' }}>
//         <MDBCardBody>
//           <h4 className="text-center mb-4">Login</h4>
//           <form onSubmit={handleLogin}>
//             <MDBInput className="mb-4" label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
//             <MDBInput className="mb-4" label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
//             <MDBBtn className="w-100" type="submit">Login</MDBBtn>
//           </form>
//         </MDBCardBody>
//       </MDBCard>
//     </MDBContainer>
//   );
// };

// export default Login;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MDBContainer, MDBCard, MDBCardBody, MDBInput, MDBBtn } from "mdb-react-ui-kit";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "user" && password === "pass") {
      navigate("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <MDBContainer className="d-flex justify-content-center align-items-center vh-100">
      <MDBCard style={{ width: "400px" }}>
        <MDBCardBody>
          <h4 className="text-center mb-4">Login</h4>
          <form onSubmit={handleLogin}>
            <MDBInput className="mb-3" label="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
            <MDBInput className="mb-3" type="password" label="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <MDBBtn type="submit" className="w-100">Login</MDBBtn>
          </form>
        </MDBCardBody>
      </MDBCard>
    </MDBContainer>
  );
};

export default Login;
