export default function RTable(props) {
  return (
    <>
      <table>
        <thead>
          <tr>
            <th>Sr. No.</th>
            <th>Product Name</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {props.productsList.map((item) => {
            return (
              <tr key={item.name}>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>{item.description}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
