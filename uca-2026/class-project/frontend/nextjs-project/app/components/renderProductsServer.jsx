import RTable from "./rTable";

export async function RenderProductsServer() {
  const productListAPIPromise = await fetch(
    "http://localhost:5001/product/list",
  );

  // create a custm promise wih internall make multiple calls and returns inly
  const productListresponse = await productListAPIPromise.json();
  const productList = productListresponse.data;
  // console.log("productsListresponse is: ", productListresponse);
  console.log("productList is: ", productList);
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
