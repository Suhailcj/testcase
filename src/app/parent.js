import { useState } from "react";
import Child from "./child";

export default function Parent() {
  const [data, setData] = useState([]);
  return (
    <div>
      <span>parent</span>
      <Child setData={setData} />
      {data.map((x, i) => {
        return <div key={i}>{x.title}</div>;
      })}
    </div>
  );
}
