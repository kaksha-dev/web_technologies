"use client"
import { useEffect, useMemo, useRef, useState } from "react";
import RTable from "./rTable";

export function RenderProducts() {
  const [productsList, setProductsList] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setProductsList([
        {
          name: "Product 1",
          price: "$10.00",
          description: "This is a great product.",
          image: "https://dummyimage.com/500x4:3&text=Product+1",
        },
        {
          name: "Product 2",
          price: "$20.00",
          description: "This product is even better.",
          image: "https://dummyimage.com/500x4:3&text=Product+2",
        },
        {
          name: "Product 3",
          price: "$20.00",
          description: "This product is even more better.",
          image: "https://dummyimage.com/500x4:3&text=Product+3",
        },
      ]);
    }, 0);
  }, []);

  useMemo(() => {
    // generate value / compute the value depending on the defination of this function
  }, []);

  return (
    <>
      {productsList.length === 0 ? (
        <h3>Loading data from server...</h3>
      ) : (
        <RTable productsList={productsList}></RTable>
      )}
      {/* <Button clickEventHandler={updateLocalVariableLikes} text="">
        Update local variable Likes
      </Button> */}
    </>
  );
}
