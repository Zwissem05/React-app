import React from "react";
import coding from "../assets/laptop.jpg"
function analytics()
{
return(
<div className=" w-full mx-auto bg-white"> 
<div className="grid  md:grid-cols-2 items-center ">
    <img  src={coding} alt="/" width={300}  className="mx-auto "/>
    <div className="flex flex-col justify-center items-start py-2 md:pl-0  px-20">
    <p className="text-green-400 font-bold md:text-3xl md:pt-20   text-xl">Data Analytics Dashbord</p>
    <h1 className="md:text-4xl  font-bold text-xl py-3">Manage Data Analytics Center</h1>
    <p>lorem is the text is are you saying that is it for teh other thing you can be waiting for others to help you in this mess
        lorem is the text is are you saying that is it for teh other thing you can be waiting for others to help you in this mess.
    </p>
           <button className="bg-green-300  block mx-auto p-2 mt-5  mb-10 text-black rounded-md w-[180px] md:mx-0">Get started</button>

 </div>
</div>

</div>
)
}
export default analytics