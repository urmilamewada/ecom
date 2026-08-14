// import { createContext, useState } from "react"

import { createContext, useState } from "react"
export const CartProvider=createContext()

// import { createContext, useState } from "react"
// export const CartProvider=createContext()


// export const CartProvider=createContext()

// function CartContext({children}){
//     const [cart, setCart]=useState([])

//     function addToCart(p){
//         setCart([...cart, p])
//     }

//     function removeFromCart(id){
//         setCart(cart.filter((c)=>c.id!=id))
//     }

//     return(
//         <CartProvider.Provider value={{cart, addToCart, removeFromCart}}>
//             {children}
//         </CartProvider.Provider>


//     )
// }
// export default CartContext
// function CartContext({children}){
//     const [cart,setCart]=useState([])
//     function addToCart(p){
//         setCart([...cart, p])

//     }
//     function removeFromCart(id){
//         setCart(cart.filter((c)=>c.id!=id))

//     }
//     return(
//         <CartProvider.Provider value={{cart, addToCart, removeFromCart}}>
//             {children}
//         </CartProvider.Provider>
//     )
// }
// export default CartContext
function CartContext({children}){
    const [cart,setCart]=useState([])

    function addToCart(p){
        setCart([...cart, p])
    }

    function removeFromCart(id){
        setCart(cart.filter((c)=>c.id!=id))
    }

    return(
        <CartProvider.Provider value={{cart,addToCart,removeFromCart}}>
            {children}
        </CartProvider.Provider>
    )
}
export default CartContext