import axios from "axios";
import { useState, useEffect } from "react";
import Table from "./components/Table"


const Test = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get("https://fakestoreapi.com/products");
      setData(response.data);console.log(response.data);
    };
    
    fetchData();
  }, []);

  return (
    <div>
      <Table
      data={data} 
      columns={["id" , "price" , "title"]}
      />
    </div>
  );
};

export default Test;