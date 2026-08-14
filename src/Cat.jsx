// import { useState } from "react"

import { useState } from "react"
import "./cat.css"

// function Cat(){
//     const [categories, setCategories]=useState(["Mobile", "Laptop", "TV", "Accessories"])
//     return(
//         <div>
//             {categories.map((c)=>(
//                 <button>{c}</button>
//             ))}
//         </div>

//     )
// }
// export default Cat
function Cat({setCategory}){
    const [categories,setCategories]=useState(["All","Mobile","TV","Laptop","Accessories"])
    return(
        <div className="shadow-sm shadow-gray-600 mb-6 py-2">
            <div className="flex justify-evenly w-[500px] h-[40px]">
            {categories.map((c)=>(
                <button onClick={()=>setCategory(c)} className="px-4 btn bg-gray-200 categ">{c}</button>
            ))}
        </div>

        </div>
        
    )
}
export default Cat