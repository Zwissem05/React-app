import React, { useEffect, useRef } from "react";
import Typed from "typed.js"
function Animation() {
  // Créer une référence pour l'élément qui contiendra l'animation
  const el = useRef(null);

  useEffect(() => {
    const options = {
      strings: ['BTB', 'BTC', 'SASS'],
      typeSpeed: 120,
      backSpeed: 140, // Correction: backSpadd → backSpeed
      loop: true
    };

    // Initialiser Typed.js
    const typed = new Typed(el.current, options);

    // Nettoyer lors du démontage du composant
    return () => {
      typed.destroy();
    };
  }, []);
  return (
    <div className="max-w-[1240px]  text-white mx-auto">
      <div className="max-w-[800px] flex flex-col justify-center items-center mx-auto mt-[100px] ">
        <h2 className=" text-green-300 p-2 md:text-3xl sm:2xl text-xl font-bold ">GROWING WITH DATA ANALYSTICS </h2>
        <h1 className="p-4 font-bold md:text-5xl"> GROW WITH DATA</h1>
        <p className="p-1 text-gray-400 md:text-2xl sm:text-xl">Fast, Flexible financing for <span className="md:p-2 text-green-600" ref={el}></span></p>
      </div>
      <p className="text-center p-2 sm:text-sm md:text-lg
       md:p-3 text-gray-600">Moniter your data analytics to increase revenue for BTB ,BTC & SASS platforms</p>

       <button className="bg-green-300 mx-auto block p-2 mt-5  mb-10 text-black rounded-md w-[180px]">Get satarted</button>

    </div>
  )
}
export default Animation