'use client'
import { useState, useRef, useEffect } from "react"

export default function Home(){

const[name, setName] = useState('');


const handlieClick =()=>{
  localStorage.setItem('name', name);  
}



return(
  <div>
  <input value={name} onChange={(e)=>setName(e.target.value)}></input>
  <button onClick={handlieClick}>Click Me</button>
  </div>
)

}
