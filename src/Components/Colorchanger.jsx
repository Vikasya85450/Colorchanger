import { useState } from "react"

export default function({Colors}){
    
    const [color,setColor]=useState('bg-white')
    return(
        <div className={`${color} w-screen h-[90vh] relative`}>
            <div className="bg-gray-300 h-20 w-full flex absolute justify-evenly bottom-0 items-center px-4 ">
                {
                    Colors.map((a)=>(
                        <button className={`${a. css} size-10 sm:size-16 text-white text-sm sm:text-base  rounded-lg`} onClick={()=>setColor(a.css)} >{a.name}</button>
                    ))
                }
            </div>
        </div>
    )
}