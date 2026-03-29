"use client";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { getProducts } from "../services/api";
import { error } from "console";

const ApiTest = () => {
  const { data, isLoading, isError ,error } = useQuery({
    //at leat we have to pass at least two data in it , here data is constructing , there is multiple data
    queryKey: ["posts"], //useState
    queryFn: getProducts, //useEffect
    // gcTime:1000, //garabge collector - 5s ke liye cache time mai rkhtha hai data ko - but we can mainpulate
    // staleTime:10000, // itne time tk api hit nhi hogi iske bbad hogi ,
    // refetchInterval:1000, // api hit hote rhegi each 1 sec pe automatic , bs tab na vchange ho ya page
    // refetchIntervalInBackground:true //agr Tab change bhi hua to phir bhi hit hoti rhegi 
  });

  if (isLoading) {
    return <div>Loading.....</div>;
  }

  if (isError) {
    return <p> Error : {error.message || "Something went wrong"}</p>
  }
  return (
    <main>
      {data?.map((item: any) => (
        <div
          key={item.id}
          className="space-y-4 text-center flex  flex-col justify-center items-center rounded-2xl border my-2  "
        >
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
