// import { ShoppingCart } from "lucide-react"
// import { useContext } from "react"
// import { CartProvider } from "./CartContext"
// import { Link } from "react-router-dom"

import { useContext } from "react"
import { Link } from "react-router-dom"
import { CartProvider } from "./CartContext"
import { ShoppingCart } from "lucide-react"

// function Navbar(){
//     const {cart}=useContext(CartProvider)
//     return(
        
//             <div className="bg-red-700 h-[50px] flex items-center text-white justify-between p-6">
//                 <h2 className="text-2xl">Reliance Digital</h2>
//                 <Link to="/cart">
//                    
//                     <span className="absolute top-0 right-4">{cart.length}</span>
//                     <ShoppingCart/>
//                 </Link>
                
                
//             </div>
        
//     )
// }
// export default Navbar
function Navbar(){
    const {cart}=useContext(CartProvider)
    return(
        <div className="bg-red-600 text-white flex items-center justify-between px-5  h-[60px]">
            <Link to="/" className="font-bold text-2xl">Reliance digital</Link>
            <Link to="/cart">
            <span className="absolute top-0 right-3">{cart.length}</span>
            <ShoppingCart/>
            </Link>
            
        </div>
    )
}
export default Navbar
