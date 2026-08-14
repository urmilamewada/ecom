// import Banner from "./Banner"
// import Card from "./Card"
// import Navbar from "./Navbar"
// import Products from "./Products"

import Cat from "./Cat"
import Banner from "./Banner";
import Card from "./Card";
import Products from "./Products";
import { useState } from "react";

// import Banner from "./Banner";
// import Card from "./Card";
// import Navbar from "./Navbar";
// import Products from "./Products";

// function Homepage(){
//     return(
//         <div>
//             <Navbar/>
//             <Banner/>
//             <div>
//                 {Products.map((p)=>(
//                     <Card/>
//                 ))}
//             </div>
//         </div>


//     )
// }
// export default Homepage
// function Homepage(){
//     return(
//         <div>
            
//             <Banner/>
//             <div className="flex flex-wrap justify-evenly">
//                 {Products.map((p)=>(
//                     <Card product={p}/>
//                 ))}
//             </div>
//         </div>
//     )
// }
// export default Homepage
function Homepage(){
    const [category, setCategory]=useState("All")
    // let filtered=category=="All"? Products : Products.filter((p)=>p.category==category)
    let filtered=category=="All"? Products : Products.filter((p)=>p.category==category)
    return(
        <div>
            <Banner/>
            <Cat setCategory={setCategory}/>
            <div className="flex flex-wrap justify-evenly">
                {filtered.map((p)=>(
                    <Card product={p}/>
                ))}
            </div>
        </div>
    )
}
export default Homepage