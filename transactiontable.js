// import React from 'react';
// import { Table } from 'react-bootstrap';

// const TransactionsTable = ({ transactions }) => {
//   return (
//     <Table striped bordered hover>
//       <thead>
//         <tr>
//           <th>Date</th>
//           <th>Type</th>
//           <th>Name</th>
//           <th>Amount (₹)</th>
//         </tr>
//       </thead>
//       <tbody>
//         {transactions.map((t, index) => (
//           <tr key={index}>
//             <td>{t.date}</td>
//             <td>{t.type}</td>
//             <td>{t.name}</td>
//             <td>{t.amount}</td>
//           </tr>
//         ))}
//       </tbody>
//     </Table>
//   );
// };

// export default TransactionsTable;

import React from 'react';
import { MDBTable, MDBTableHead, MDBTableBody } from 'mdb-react-ui-kit';

const TransactionsTable = ({ transactions }) => (
  <MDBTable striped>
    <MDBTableHead>
      <tr>
        <th>Date</th>
        <th>Type</th>
        <th>Name</th>
        <th>Amount (₹)</th>
      </tr>
    </MDBTableHead>
    <MDBTableBody>
      {transactions.map((t, index) => (
        <tr key={index}>
          <td>{t.date}</td>
          <td>{t.type}</td>
          <td>{t.name}</td>
          <td>{t.amount}</td>
        </tr>
      ))}
    </MDBTableBody>
  </MDBTable>
);

export default TransactionsTable;
