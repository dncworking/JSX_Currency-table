function TransactionTable({ data }) {
  return (
    <table>
      <thead>
        <tr style={{ backgroundColor: "#a0558f", color: "white" }}>
          <th style={{ border: "1px solid #ddd", padding: "8px" }}>Type</th>
          <th style={{ border: "1px solid #ddd", padding: "8px" }}>Amount</th>
          <th style={{ border: "1px solid #ddd", padding: "8px" }}>Currency</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id} style={{ backgroundColor: "#e6cce0" }}>
            <td style={{ border: "1px solid #ddd", padding: "8px" }}>
              {item.type}
            </td>
            <td style={{ border: "1px solid #ddd", padding: "8px" }}>
              {item.amount}
            </td>
            <td style={{ border: "1px solid #ddd", padding: "8px" }}>
              {item.currency}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default TransactionTable;
