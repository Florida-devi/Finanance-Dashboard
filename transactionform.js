// import React, { useState } from 'react';
// import { Form, Button, Row, Col } from 'react-bootstrap';

// const TransactionForm = ({ addTransaction }) => {
//   const [formData, setFormData] = useState({
//     date: '',
//     type: 'Income',
//     name: '',
//     amount: ''
//   });

//   const handleChange = (e) => {
//     setFormData({...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     addTransaction({ ...formData, amount: parseFloat(formData.amount) });
//     setFormData({ date: '', type: 'Income', name: '', amount: '' });
//   };

//   return (
//     <Form onSubmit={handleSubmit} className="mt-3">
//       <Row>
//         <Col md={3}>
//           <Form.Control type="date" name="date" value={formData.date} onChange={handleChange} required />
//         </Col>
//         <Col md={2}>
//           <Form.Select name="type" value={formData.type} onChange={handleChange}>
//             <option>Income</option>
//             <option>Expense</option>
//           </Form.Select>
//         </Col>
//         <Col md={3}>
//           <Form.Control type="text" placeholder="Name" name="name" value={formData.name} onChange={handleChange} required />
//         </Col>
//         <Col md={2}>
//           <Form.Control type="number" placeholder="Amount" name="amount" value={formData.amount} onChange={handleChange} required />
//         </Col>
//         <Col md={2}>
//           <Button type="submit" variant="success" className="w-100">Add</Button>
//         </Col>
//       </Row>
//     </Form>
//   );
// };

// export default TransactionForm;

import React, { useState } from 'react';
import { MDBRow, MDBCol, MDBInput, MDBBtn } from 'mdb-react-ui-kit';

const TransactionForm = ({ addTransaction }) => {
  const [formData, setFormData] = useState({
    date: '',
    type: 'Income',
    name: '',
    amount: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTransaction({ ...formData, amount: parseFloat(formData.amount) });
    setFormData({ date: '', type: 'Income', name: '', amount: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <MDBRow className="align-items-center mb-3">
        <MDBCol md="3">
          <MDBInput label="Date" type="date" name="date" value={formData.date} onChange={handleChange} required />
        </MDBCol>
        <MDBCol md="2">
          <select name="type" className="form-select" value={formData.type} onChange={handleChange}>
            <option>Income</option>
            <option>Expense</option>
          </select>
        </MDBCol>
        <MDBCol md="3">
          <MDBInput label="Name" name="name" value={formData.name} onChange={handleChange} required />
        </MDBCol>
        <MDBCol md="2">
          <MDBInput label="Amount" type="number" name="amount" value={formData.amount} onChange={handleChange} required />
        </MDBCol>
        <MDBCol md="2">
          <MDBBtn type="submit" color="success" className="w-100">Add</MDBBtn>
        </MDBCol>
      </MDBRow>
    </form>
  );
};

export default TransactionForm;
