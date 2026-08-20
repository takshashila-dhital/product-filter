import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";


function Home() {

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("all");


  useEffect(() => {

    fetch("https://fakestoreapi.com/products")

      .then((response) => {

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        return response.json();
      })

      .then((data) => {

        setProducts(data);

        setLoading(false);
      })

      .catch((error) => {

        setError(error.message);

        setLoading(false);
      });

  }, []);


  const filteredProducts = products.filter((product) => {

    const matchesSearch =
      product.title
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });


  if (loading) {
    return <h2>Loading products...</h2>;
  }


  if (error) {
    return <h2>{error}</h2>;
  }


  return (
    <>
      <Navbar />

      <main>

        <h2>Products</h2>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterPanel
          category={category}
          setCategory={setCategory}
        />


        <div className="product-grid">

          {filteredProducts.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))}

        </div>

      </main>
    </>
  );
}

export default Home;