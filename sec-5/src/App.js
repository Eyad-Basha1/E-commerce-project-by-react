import { Navbar } from "./components/Navbar";
import { Products } from "./components/Products";
import { Slider } from "./components/Slider";
import { Routes, Route } from "react-router-dom";
import { About } from "./components/About";
import { ProductDetails } from "./components/ProductDetails";
import { Cart } from "./components/Cart";
import { Checkout } from "./components/Checkout";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <div className="App">
        <Navbar />
        
        <Routes>
          <Route 
          path="/"
          element ={
            <>
            {/* <Slider/> */}
        <Products/>
            </>}
          />
          <Route path="about" element={<About/>} />
          <Route path="/product/:productId" element={<ProductDetails/>} />
          <Route path="/products/:productId" element={<ProductDetails/>} />
          <Route path="/cart" element={<Cart/>} />
          <Route path="/checkout" element={<Checkout/>} />
          
          

        </Routes>
        
      </div>
    </CartProvider>
  );
}

export default App;
