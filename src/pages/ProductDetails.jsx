import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  useEffect(() => {

    fetch(`https://fakestoreapi.com/products/${id}`)

      .then((response) => {

        if (!response.ok) {
          throw new Error("Product not found");
        }

        return response.json();
      })

      .then((data) => {

        setProduct(data);

        setLoading(false);
      })

      .catch((error) => {

        setError(error.message);

        setLoading(false);
      });

  }, [id]);


  if (loading) {
    return <h2>Loading product...</h2>;
  }


  if (error) {
    return <h2>{error}</h2>;
  }


  return (
    <main>

      <img
        src={product.image}
        alt={product.title}
        width="300"
      />

      <h1>{product.title}</h1>

      <h2>Rs. {product.price}</h2>

      <p>{product.description}</p>

      <p>
        Category: {product.category}
      </p>

    </main>
  );
}


export default ProductDetails;