import React, { userState, useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from 'react-icons/ai'
function Navbar() {
    const [nav, setNav] = useState(false)
    const handleNav = () => {
        setNav(!nav)
    }

    return (
        <div className="text-white flex justify-between h-24 items-center max-w-[1240px] mx-auto px-4 ">
            <h1 className="text-green-300 font-bold text-3xl">REACT.</h1>
            <ul className="text-white hidden sm:flex ">
                <li className="px-4"> Home</li>
                <li className="px-4">Company</li>
                <li className="px-4">Recources</li>
                <li className="px-4">About</li>
                <li className="px-4">Contact</li>

            </ul>
 <div className="sm:hidden" onClick={handleNav}>
                {nav ? <AiOutlineClose size={20} /> : <AiOutlineMenu size={20} />} 
            </div>
            <div className={nav ? "fixed h-full left-0 top-0 w-[60%] bg-black mt-0 px-4 ease-in-out  duration-500 sm:hidden" : "fixed left-[-100%] sm:hidden"} >
            <h1 className="text-green-300 font-bold text-3xl mt-4">REACT.</h1>


                <ul className=" uppercase mt-6  sm:hidden" >
                    <li className=" py-3 border-b border-b-gray-600 "> Home</li>
                    <li className=" py-3 border-b border-b-gray-600">Company</li>
                    <li className=" py-3 border-b border-b-gray-600">Recources</li>
                    <li className=" py-3 border-b border-b-gray-600">About</li>
                    <li className=" py-3 border-b border-b-gray-600">Contact</li>

                </ul>
            </div>            

        </div>

    )
}
export default Navbar