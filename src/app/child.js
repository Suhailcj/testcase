import { useEffect } from "react";

export default function Child({ setData }) {
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((x) => x.json())
      .then((x) => setData(x));
  }, []);

  return <div>child</div>;
}
