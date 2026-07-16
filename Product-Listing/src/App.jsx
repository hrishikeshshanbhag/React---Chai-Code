import { useEffect } from "react";
import { useState } from "react";
import Loading from "./components/Loading";
import Product from "./components/Product";

function App() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const getProducts = async () => {
      const controller = new AbortController();
      try {
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/randomproducts",
          { signal: controller.signal },
        );
        const data = await response.json();
        setProducts(data.data.data);
      } catch (error) {
        if (error.name !== "AbortError") setError(error.message);
      } finally {
        controller.abort();
        setLoading(false);
      }
    };
    getProducts();
    return () => {
      controller.abort();
    };
  }, []);
  return (
    <main className='min-h-screen bg-gray-50 px-4 py-8 text-gray-950 sm:px-6 lg:px-10'>
      <section className='mx-auto max-w-7xl'>
        <div className='mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
          <div>
            <p className='text-sm font-semibold uppercase tracking-wide text-emerald-600'>
              Product Listing
            </p>
            <h1 className='mt-2 text-3xl font-bold tracking-tight sm:text-4xl'>
              Explore products
            </h1>
          </div>
          <p className='rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-500 shadow-sm'>
            {products.length} items
          </p>
        </div>

        {error && (
          <div className='mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700'>
            {error}
          </div>
        )}

        {loading ? (
          <Loading />
        ) : (
          <div className='grid gap-6 lg:grid-cols-2'>
            {products.map((product) => (
              <Product
                title={product.title}
                description={product.description}
                price={product.price}
                discountPercentage={product.discountPercentage}
                rating={product.rating}
                stock={product.stock}
                brand={product.brand}
                category={product.category}
                key={product.id}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
