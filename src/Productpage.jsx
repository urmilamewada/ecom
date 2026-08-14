import { useContext } from "react"
import { useParams } from "react-router"
import { CartProvider } from "./CartContext"
import Products from "./Products"

function Productpage(){
    const {id}=useParams()
    let product=Products.find((p)=>p.id==id)
    const {addToCart}=useContext(CartProvider)
    return(
        <div className="h-[60vh] flex justify-center items-center">
            {!product? <p>Not product is found</p> : (
                <div className="flex justify-center items-center py-2 shadow-sm shadow-gray-500 w-[95%] h-[300px]">
                    <img src={product.image} alt="" className="h-[500ppx] w-[300px]" />
                    <div className="py-10 m-6 ">
                        <h2 className="text-2xl font-bold">{product.name}</h2><br />
                        <p>{product.Discription}</p><br />
                        <p className="text-2xl font-bold">{product.price}</p><br />
                        <button className="bg-red-700 text-white font-bold btn w-[150px] h-[40px] border-r-2" onClick={()=>addToCart(product)}>Add to Cart</button>
                    </div>
                </div>
            )}
        </div>
    )
}
export default Productpage