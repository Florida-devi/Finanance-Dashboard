// import React, { useState } from 'react';
// import { Container, Row, Col, Card } from 'react-bootstrap';
// import TransactionsTable from '../components/transactiontable';
// import TransactionForm from '../components/transactionform';
// import PieChartComponent from '../components/piechartcomponents';

// const Dashboard = () => {
//   const [transactions, setTransactions] = useState([
//     { date: '2025-06-18', type: 'Income', name: 'Freelancing', amount: 5000 },
//     { date: '2025-06-16', type: 'Expense', name: 'Groceries', amount: 1200 },
//   ]);

//   const totalIncome = transactions.filter(t => t.type === 'Income')
//     .reduce((acc, curr) => acc + curr.amount, 0);

//   const totalExpenses = transactions.filter(t => t.type === 'Expense')
//     .reduce((acc, curr) => acc + curr.amount, 0);

//   const totalBalance = totalIncome - totalExpenses;

//   const addTransaction = (newTransaction) => {
//     setTransactions([...transactions, newTransaction]);
//   };

//   return (
//     <Container className="mt-4">
//       <h3 className="mb-4">Dashboard Overview</h3>
//       <Row>
//         <Col md={4}>
//           <Card bg="success" text="white" className="mb-4 shadow">
//             <Card.Body>
//               <Card.Title>Total Balance</Card.Title>
//               <Card.Text>₹{totalBalance}</Card.Text>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col md={4}>
//           <Card bg="primary" text="white" className="mb-4 shadow">
//             <Card.Body>
//               <Card.Title>Total Income</Card.Title>
//               <Card.Text>₹{totalIncome}</Card.Text>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col md={4}>
//           <Card bg="danger" text="white" className="mb-4 shadow">
//             <Card.Body>
//               <Card.Title>Total Expenses</Card.Title>
//               <Card.Text>₹{totalExpenses}</Card.Text>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       <TransactionForm addTransaction={addTransaction} />

//       <Row style={{ height: '350px' }} className="mt-4">
//         <Col md={6} className="d-flex flex-column">
//           <h5>Transaction Table</h5>
//           <div className="flex-fill overflow-auto">
//             <TransactionsTable transactions={transactions} />
//           </div>
//         </Col>

//         <Col md={6} className="d-flex flex-column">
//           <h5>Transaction Pie Chart</h5>
//           <div className="flex-fill">
//             <PieChartComponent income={totalIncome} expenses={totalExpenses} />
//           </div>
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default Dashboard;

// import React, { useState } from 'react';
// import {
//   MDBContainer, MDBRow, MDBCol, MDBCard, MDBCardBody, MDBCardTitle, MDBCardText
// } from 'mdb-react-ui-kit';
// import TransactionForm from '../components/transactionform';
// import TransactionsTable from '../components/transactiontable';
// import PieChartComponent from '../components/piechartcomponents';

// const Dashboard = () => {
//   const [transactions, setTransactions] = useState([
//     { date: '2025-06-18', type: 'Income', name: 'Freelancing', amount: 5000 },
//     { date: '2025-06-16', type: 'Expense', name: 'Groceries', amount: 1200 },
//   ]);

//   const totalIncome = transactions
//     .filter(t => t.type === 'Income')
//     .reduce((acc, curr) => acc + curr.amount, 0);

//   const totalExpenses = transactions
//     .filter(t => t.type === 'Expense')
//     .reduce((acc, curr) => acc + curr.amount, 0);

//   const totalBalance = totalIncome - totalExpenses;

//   const addTransaction = (newTransaction) => {
//     setTransactions([...transactions, newTransaction]);
//   };

//   return (
//     <MDBContainer className="mt-4">
//       <h3 className="mb-4 text-center">Dashboard Overview</h3>
//       <MDBRow className="mb-3">
//         <MDBCol md="4">
//           <MDBCard background="success" text="white">
//             <MDBCardBody>
//               <MDBCardTitle>Total Balance</MDBCardTitle>
//               <MDBCardText>₹{totalBalance}</MDBCardText>
//             </MDBCardBody>
//           </MDBCard>
//         </MDBCol>
//         <MDBCol md="4">
//           <MDBCard background="primary" text="white">
//             <MDBCardBody>
//               <MDBCardTitle>Total Income</MDBCardTitle>
//               <MDBCardText>₹{totalIncome}</MDBCardText>
//             </MDBCardBody>
//           </MDBCard>
//         </MDBCol>
//         <MDBCol md="4">
//           <MDBCard background="danger" text="white">
//             <MDBCardBody>
//               <MDBCardTitle>Total Expenses</MDBCardTitle>
//               <MDBCardText>₹{totalExpenses}</MDBCardText>
//             </MDBCardBody>
//           </MDBCard>
//         </MDBCol>
//       </MDBRow>

//       <TransactionForm addTransaction={addTransaction} />

//       <MDBRow className="mt-4" style={{ height: '350px' }}>
//         <MDBCol md="6" className="d-flex flex-column">
//           <h5>Transaction Table</h5>
//           <div className="flex-fill overflow-auto">
//             <TransactionsTable transactions={transactions} />
//           </div>
//         </MDBCol>

//         <MDBCol md="6" className="d-flex flex-column">
//           <h5>Transaction Pie Chart</h5>
//           <div className="flex-fill">
//             <PieChartComponent income={totalIncome} expenses={totalExpenses} />
//           </div>
//         </MDBCol>
//       </MDBRow>
//     </MDBContainer>
//   );
// };

// export default Dashboard;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MDBContainer, MDBNavbar, MDBNavbarBrand, MDBBtn, MDBRow, MDBCol, MDBCard, MDBCardBody, MDBCardTitle, MDBCardText, MDBInput
} from "mdb-react-ui-kit";
import ReactECharts from "echarts-for-react";

const Dashboard = () => {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({ date: "", type: "Income", source: "", amount: "" });

  const income = transactions.filter(t => t.type === "Income");
  const expenses = transactions.filter(t => t.type === "Expense");

  const totalIncome = income.reduce((a, b) => a + b.amount, 0);
  const totalExpenses = expenses.reduce((a, b) => a + b.amount, 0);
  const balance = totalIncome - totalExpenses;

  const handleAdd = () => {
    if (!form.date || !form.source || !form.amount) return;
    setTransactions([...transactions, { ...form, amount: parseFloat(form.amount) }]);
    setForm({ date: "", type: "Income", source: "", amount: "" });
  };

  const pieOption = {
    tooltip: { trigger: "item" },
    series: [{
      type: "pie",
      radius: "50%",
      data: [
        { value: totalIncome, name: "Income" },
        { value: totalExpenses, name: "Expenses" },
      ],
    }],
  };

  const incomeLine = {
    xAxis: { type: "category", data: income.map(t => t.date) },
    yAxis: { type: "value" },
    series: [{ data: income.map(t => t.amount), type: "line", name: "Income" }],
  };

  const expenseLine = {
    xAxis: { type: "category", data: expenses.map(t => t.date) },
    yAxis: { type: "value" },
    series: [{ data: expenses.map(t => t.amount), type: "line", name: "Expense" }],
  };

  const comparison = {
    tooltip: { trigger: "axis" },
    legend: { data: ["Income", "Expenses"] },
    xAxis: { type: "category", data: transactions.map(t => t.date) },
    yAxis: { type: "value" },
    series: [
      { name: "Income", type: "line", data: income.map(t => t.amount) },
      { name: "Expenses", type: "line", data: expenses.map(t => t.amount) },
    ],
  };

  return (
    <MDBContainer>
      <MDBNavbar light bgColor="light" className="mb-3">
        <MDBNavbarBrand href="#">My Dashboard</MDBNavbarBrand>
        <div>
          <MDBBtn size="sm" onClick={() => navigate("/dashboard")}>Dashboard</MDBBtn>
          <MDBBtn size="sm" onClick={() => navigate("/income")} className="ms-2">Income</MDBBtn>
          <MDBBtn size="sm" onClick={() => navigate("/expenses")} className="ms-2">Expenses</MDBBtn>
        </div>
      </MDBNavbar>

      <MDBRow>
        {[{ label: "Total", value: totalIncome + totalExpenses, color: "secondary" },
          { label: "Income", value: totalIncome, color: "success" },
          { label: "Expenses", value: totalExpenses, color: "danger" },
          { label: "Balance", value: balance, color: "primary" }]
          .map((card, i) => (
            <MDBCol md="3" key={i}>
              <MDBCard background={card.color} text="white" className="mb-3">
                <MDBCardBody>
                  <MDBCardTitle>{card.label}</MDBCardTitle>
                  <MDBCardText>₹{card.value}</MDBCardText>
                </MDBCardBody>
              </MDBCard>
            </MDBCol>
          ))}
      </MDBRow>

      <MDBRow className="mb-4">
        <MDBCol md="2"><MDBInput type="date" label="Date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></MDBCol>
        <MDBCol md="2">
          <select className="form-select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option>Income</option>
            <option>Expense</option>
          </select>
        </MDBCol>
        <MDBCol md="4"><MDBInput label="Source" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} /></MDBCol>
        <MDBCol md="2"><MDBInput type="number" label="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} /></MDBCol>
        <MDBCol md="2"><MDBBtn className="w-100 mt-2" onClick={handleAdd}>Add</MDBBtn></MDBCol>
      </MDBRow>

      <MDBRow>
        <MDBCol md="6">
          <h5>Transaction Table</h5>
          <table className="table table-striped">
            <thead><tr><th>Date</th><th>Type</th><th>Source</th><th>Amount</th></tr></thead>
            <tbody>
              {transactions.map((t, i) => (
                <tr key={i}>
                  <td>{t.date}</td><td>{t.type}</td><td>{t.source}</td><td>₹{t.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </MDBCol>
        <MDBCol md="6">
          <h5>Pie Chart</h5>
          <ReactECharts option={pieOption} style={{ height: "300px" }} />
        </MDBCol>
      </MDBRow>

      <h5 className="mt-4">Income - Table & Line Chart</h5>
      <MDBRow>
        <MDBCol md="6">
          <table className="table">
            <thead><tr><th>Date</th><th>Source</th><th>Amount</th></tr></thead>
            <tbody>
              {income.map((t, i) => (
                <tr key={i}><td>{t.date}</td><td>{t.source}</td><td>₹{t.amount}</td></tr>
              ))}
            </tbody>
          </table>
        </MDBCol>
        <MDBCol md="6">
          <ReactECharts option={incomeLine} style={{ height: "300px" }} />
        </MDBCol>
      </MDBRow>

      <h5 className="mt-4">Expenses - Table & Line Chart</h5>
      <MDBRow>
        <MDBCol md="6">
          <table className="table">
            <thead><tr><th>Date</th><th>Source</th><th>Amount</th></tr></thead>
            <tbody>
              {expenses.map((t, i) => (
                <tr key={i}><td>{t.date}</td><td>{t.source}</td><td>₹{t.amount}</td></tr>
              ))}
            </tbody>
          </table>
        </MDBCol>
        <MDBCol md="6">
          <ReactECharts option={expenseLine} style={{ height: "300px" }} />
        </MDBCol>
      </MDBRow>

      <h5 className="mt-4">Comparison Line Chart</h5>
      <ReactECharts option={comparison} style={{ height: "300px" }} />
    </MDBContainer>
  );
};

export default Dashboard;
