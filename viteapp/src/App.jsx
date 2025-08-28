import React from "react";
import Navbar from "./compnents/Navbar";
import Animation from "./compnents/animation"
import Analytics from  "./compnents/Analysits"
import Input from  "./compnents/Input"
import Image from "./compnents/Images";
import Footer from "./compnents/footer"
import "./App.css"

function App()
{
  return(
    <div>
      <Navbar />
      <Animation />
      <Analytics />
      <Input />
      <Image />
      <Footer />
    </div>
    
  )
}
export default  App