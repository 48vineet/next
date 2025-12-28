"use client";
import { useSearchParams } from "next/navigation";

const Productlist = () => {
  let prams = useSearchParams();
  console.log("Client:", Object.fromEntries(prams.entries()));

  return (
    <div>
      <h1>Client Data</h1>
    </div>
  );
};

export default Productlist;
