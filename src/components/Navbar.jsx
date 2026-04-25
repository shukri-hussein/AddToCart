import { FaYoutube } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import Products from "../pages/Products";

function Navbar (){
    return<>
    <div className="w-full h-20 border shadow-lg flex justify-between px-6 items-center">
    <div className="flex flex-co items-center">
         <FaYoutube  className="text-red-600 text-2xl"/>
        <span>@Kafia</span>
        </div>
        <ul className="flex items-center gap-10">
            {
                Products_category.map((category) => {
                    return(
                        <li key={category.value}><NavLink to={` /${category.value} `}>{category.value}</NavLink></li>
                        
                    )
                })
            }
           
        </ul>
        <div>
           <FaShoppingCart className="text-2xl"/> 
        </div>
    </div>
    </>
}

export default Navbar;