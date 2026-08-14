// function Card({product}){
//     return(
//         <div>
//             <div className="card bg-base-100 w-96 shadow-sm">
//   <figure>
//     <img
//       src={product.image}
//       className="h-[250px] w-[280px]"
//       alt="Shoes" />
//   </figure>
//   <div className="card-body">
//     <h2 className="card-title">
//       {product.name}

import { useContext } from "react"
import { Link } from "react-router-dom"
import { CartProvider } from "./CartContext"


//     </h2>
//     <p>{product.price}</p>
//     <div className="card-actions justify-between">
//       <div className="badge badge-outline">View Details</div>
//       <div className="badge badge-outline">Buy now</div>
//     </div>
//   </div>
// </div>
//         </div>
//     )
// }
// export default Card
function Card({product}){
  const {addToCart}=useContext(CartProvider)
  return(
    <div>
      <div class="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src={product.image}
      className="h-[250px] w-[280px]"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">
      {product.name}
      
    </h2>
    <p>{product.price}</p>
    <div class="card-actions justify-between">
      <Link to={`/product/${product.id}`} className="btn bg-red-500 text-white">View detailes</Link>
      <button onClick={()=>addToCart(product)} className="btn bg-red-500 text-white">Add to Cart</button>
    </div>
  </div>
</div>
    </div>
  )
}
export default Card
