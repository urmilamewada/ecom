

// import { BrowserRouter, Routes,Route } from "react-router-dom"
// import Cart from "./Cart"
// import Homepage from "./Homepage"
// import CartContext from "./CartContext"

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Homepage from "./Homepage";
import Cart from "./Cart";
import CartContext from "./CartContext";
import Navbar from "./Navbar";
import Footer from "./footer";
import Productpage from "./Productpage";

// function App(){
//   return(
//     <CartContext>
//       <BrowserRouter>
//     <Routes>
//       <Route path="/" element={<Homepage/>}/>
//       <Route path="/cart" element={<Cart/>}/>
//     </Routes>
//     </BrowserRouter>

//     </CartContext>
    
//   )
// }
// export default App
function App(){
  return(
    <CartContext>
       <BrowserRouter>
       <Navbar/>
    <Routes>
      <Route path="/"  element={<Homepage/>}/>
       <Route path="/cart"  element={<Cart/>}/>
       <Route path="/product/:id" element={<Productpage/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
    </CartContext>
   
  )
}
export default App