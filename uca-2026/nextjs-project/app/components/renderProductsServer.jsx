import RTable from "./rTable";

export function RenderProductsServer({ productList }) {
  return (
    <>
      {productList.length === 0 ? (
        <h3>Loading data from server...</h3>
      ) : (
        <RTable productsList={productList}></RTable>
      )}
    </>
  );
}
