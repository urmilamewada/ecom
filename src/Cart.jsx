
// import Navbar from "./Navbar"
// import { useContext } from "react"
// import { CartProvider } from "./CartContext"

import { useContext } from "react"
import { CartProvider } from "./CartContext"

function Cart(){
     const {cart, removeFromCart}=useContext(CartProvider)
    return(
       
        <div className="min-h-[100vh] mx-5">
           
             <h1 className="text-3xl font-black "> My Cart</h1>
             {cart.length==0? <p>Your Cart is empty.</p>:(
                <div>
                    {cart.map((c)=>(
                        <div className="flex justify-between items-center shadow-sm shadow-gray-400 mt-5 px-5">
                            <div className="flex items-center">
                            <img src={c.image} alt="" className="h-[80px] w-[60px]"/>
                            <div>
                                <h4>{c.name}</h4>
                                <p>{c.price}</p>
                            </div>
                            </div>
                            <button className="text-red-600" onClick={()=>removeFromCart(c.id)}>Remove</button>
                        </div>
                    ))}
                </div>
             )}
             
        </div>
       
    )
}
export default Cart
// function Cart(){
//     const {cart, removeFromCart}=useContext(CartProvider)
//     return(
//         <div className="min-h-[100vh mx-5]">
//             <h1 className="font-bold">My Cart</h1>
//             {cart.length==0? <p>the cart is empty</p>:(
//                 <div >
//                     {cart.map((c)=>(
//                         <div>
//                             <div>
//                                 <img src={c.image} alt="" />
//                                 <div>
//                                     <h1>{c.name}</h1>
//                                     <p>{c.price}</p>
//                                 </div>
//                             </div>
//                             <button>Remove</button>
//                         </div>
//                     ))}
//                 </div>
//             )}
//         </div>
//     )
// }
// export default Cart