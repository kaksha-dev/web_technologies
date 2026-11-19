import Link from "next/link";
// import { useEffect, useState } from "react";
import { RenderProducts } from "./components/renderProducts";
import { RenderProductsServer } from "./components/renderProductsServer";

export default async function Home() {
  // const [hostname, setHostname] = useState("");
  // useEffect(() => {
  //   console.log("Home page - Client side code", window?.location?.hostname);
  // });
  console.log("Home page - Server side code");
  const productListAPIPromise = await fetch(
    "http://localhost:5001/product/list",
  );

  // create a custm promise wih internall make multiple calls and returns inly
  const productListresponse = await productListAPIPromise.json();
  const productList = productListresponse.data;
  // console.log("productsListresponse is: ", productListresponse);
  console.log("productList is: ", productList);

  // useEffect(() => {
  //   console.log("setting hostname in useEffect");
  //   (() => {
  //     setHostname(window?.location?.hostname);
  //   })();
  // }, []);

  // function getSlotData() {
  //   if (typeof window !== "undefined") {
  //     return hostname;
  //   } else {
  //     return "";
  //   }
  // }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {/* <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        Hello world again!
      </main> */}
      <p>Client side components</p>
      <RenderProducts></RenderProducts>
      <br />
      <br />
      <p>Server side components</p>
      <div style={{backgroundColor: 'yellow'}}>
        <RenderProductsServer productList={productList}></RenderProductsServer>
      </div>
      {/* <div>{getSlotData()}</div>
      <div>
        <Link href="/dashboard">Go to Dashboard</Link>
      </div> */}
    </div>
  );
}
