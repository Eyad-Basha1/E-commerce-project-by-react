import { useEffect, useState } from "react";
import { ProductList } from "./ProductList";
import { GetProducts } from "../services/Getproducts";

export function Products() {
  const api_url = "https://fakestoreapi.com/products";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");

  const getProducts = () => {
    return fetch(api_url)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setActiveCategory("All");
        return data;
      });
  };

  const getCategories = () => {
    return fetch(`${api_url}/categories`)
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        return data;
      });
  };
  const getProductsInCategory = (catName)=>{
    fetch(`${api_url}/category/${catName}`)
    .then((res) => res.json())
    .then((data)=>{
      setProducts(data);
      setActiveCategory(catName);
    });
  }
  useEffect(() => {
    async function fetchProducts() {
      const data = await GetProducts(); // or await getProducts()
      await getCategories();
      setProducts(data);
    }

    fetchProducts();
  }, []);

  return (
    <>
      <h2 className="text-center p-3">Our Products</h2>

      <div className="container">
        <div className="filter-buttons">
        <button 
          className={`btn ${activeCategory === "All" ? "active" : ""}`} 
          onClick={()=>{
            getProducts();
        }}
        >All
        </button>
        {
            categories.map((cat)=>{
                return(

                <button 
                  key={cat}
                  onClick={()=>{
                    getProductsInCategory(cat);
                  }}
                  className={`btn ${activeCategory === cat ? "active" : ""}`}>{cat}
                 </button>
                );
            })
        }
        </div>
        <div className="row">
          <ProductList products={products} />
        </div>
      </div>
    </>
  );
}
