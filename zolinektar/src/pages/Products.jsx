import { useEffect, useState } from "react";
import Container from "../components/Container";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("products");
    if (saved) {
      setProducts(JSON.parse(saved));
    }
  }, []);

  return (
    <Container>
      <h1 className="text-3xl font-bold mt-10 mb-6 text-center">
        Termékeink
      </h1>
      {products.length === 0 ? (
        <p className="text-center text-gray-600">Nincs még feltöltött termék.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}   // 🔹 ezt add át
              image={product.image}
              title={product.name}
              description={product.description}
              price={product.price}
              discount={product.discount}
            />


          ))}
        </div>
      )}
    </Container>
  );
}
