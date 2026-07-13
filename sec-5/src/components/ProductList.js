import ProductCard from "./ProductCard";
export function ProductList(props){
    const{products}=props
    console.log (products)
    return(
           <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
      
       
    )
}