"use client"
import { useEffect, useMemo, useRef, useState } from "react";
import RTable from "./rTable";

export function RenderProducts() {
  const [productsList, setProductsList] = useState([]);
  const [likes, setLikes] = useState(0);

  let localLikes = 0;
  const localLikesUsingRef = useRef(0);
  const elementRefUsingRef = useRef({});

  useEffect(() => {
    console.log("State Likes after incrementing", likes);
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

  function updateLocalVariableLikes() {
    localLikes = localLikes + 1;
    setLikes(likes + 1);
    localLikesUsingRef.current = localLikesUsingRef.current + 1;
    // console.log("State Likes after incrementing", likes);
    console.log("Local Likes after incrementing", localLikes);
    console.log(
      "Local Likes using Ref after incrementing",
      localLikesUsingRef.current,
    );
    console.log(
      "elementRefUsingRef value is: ",
      elementRefUsingRef.current.innerHTML,
    );
  }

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
