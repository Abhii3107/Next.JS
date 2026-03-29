"use client";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { getProducts } from "../services/api";

const ApiTest = () => {
  const { data } = useQuery({        //at leat we have to pass at least two data in it , here data is constructing , there is multiple data
    queryKey: ["posts"], //useState
    queryFn: getProducts,//useEffect
  });
  return(
    <main  >
        {data?.map((item:any) => (
        <div key={item.id} className="space-y-4 text-center flex  flex-col justify-center items-center rounded-2xl border my-2  ">
          <p>{item.id}</p>
          <h3>{item.title}</h3>
          <img src={item.image} width={100} />
          <p>₹ {item.price}</p>
          <p>{item.category}</p>
          <p>⭐ {item.rating.rate}</p>
        </div>
      ))}
    </main>
  );
};

export default ApiTest;


/*  old method
"use client";

import { useEffect, useState } from "react";

const ApiTest = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.log("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      {products.map((item) => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>₹ {item.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ApiTest;

*/
