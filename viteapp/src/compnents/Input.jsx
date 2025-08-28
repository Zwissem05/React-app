import React from "react";
function Input() {
    return (
        <div className="my-10  max-w-[1240px] mx-auto">
            <div className="grid lg:grid-cols-3 ">
                <div className="lg:col-span-2 mx-10">
                    <h1 className="font-bold text-white px-4 lg:text-2xl">Want tips & tricks to optimise your flow ?</h1>
                    <p className="text-white px-4 py-2">Sign Up and register and stay up to date</p>
                </div>
                <div className=" flex flex-col sm:flex-row  justify-between items-center px-4">
                    <input type="email" placeholder="Enter your email" className="rounded-sm px-2 mx-4 my-2 h-10  w-full " />
                    <button className="   w-[200px] text-black bg-green-300 rounded-md block  h-10 lg:mx-1">Notify me </button>
                </div>

            </div>

        </div>
    )
}
export default Input