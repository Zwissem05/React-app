import React from "react";
import{
    FaDribbbleSquare,
    FaFacebookSquare,
    FaGithubSquare,
    FaInstagram,
    FaTwitterSquare

}
from 'react-icons/fa'
function footer() {
    return (
        <div className="max-w-[1240px] bg-black mx-auto my-5 ">
            <div className="grid md:grid-cols-3 items-center ">
                    <div>

                    <h1 className="text-green-300 font-bold text-3xl p-5  ">REACT.</h1>
                    <div className="flex justify-between p-5 ">
                    <FaDribbbleSquare size={30} color="white" />
                    <FaFacebookSquare size={30} color="white" />
                    <FaGithubSquare size={30} color="white" />
                    <FaInstagram size={30} color="white" />
                    <FaTwitterSquare size={30} color="white" />
                    </div>
                    </div>
                    <div className="md:col-span-2 text-white flex justify-between  text-sm md:text-md mx-5 ">
                    
                    <ul className="p-1  flex flex-col justify-center items-center ">
                        <p className="text-gray-500 font-bold md:text-xl p-3">Acceuil </p>
                        <li>Analytics</li>
                        <li>Marketing</li>
                        <li>Commerce</li>
                        <li>Insights</li>
                    </ul>
                    <ul className="p-1  flex flex-col justify-center items-center">
                    <p className="text-gray-500 font-bold md:text-xl p-3">Company </p>

                        <li>Analytics</li>
                        <li>Marketing</li>
                        <li>Commerce</li>
                        <li>Insights</li>
                    </ul>
                    <ul className="p-1  flex flex-col justify-center items-center">
                    <p className="text-gray-500 font-bold md:text-xl p-3">Recources </p>

                        <li>Analytics</li>
                        <li>Marketing</li>
                        <li>Commerce</li>
                        <li>Insights</li>
                    </ul>
                    <ul className="p-1 flex flex-col justify-center items-center">
                    <p className="text-gray-500 font-bold md:text-xl p-3">Contact</p>

                        <li>Analytics</li>
                        <li>Marketing</li>
                        <li>Commerce</li>
                        <li>Insights</li>
                    </ul>
                    </div>

            </div>


        </div>
    )
}
export default footer