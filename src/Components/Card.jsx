import React from 'react'

function Card({name,desc,img}) {
  return (
   <div class="w-max-sm   overflow-hidden shadow-lg bg-gray-500 pb-2 m-2 rounded">
  <img class="w-full  h-100" src={img}/>
  <div class="px-6 py-4">
    <div class="font-bold text-xl mb-2 bg-amber-300">{name}</div>
    <p class="text-gray-700 text-base">
      {desc}
    </p>
  </div>
  <div class="px-6 pt-4 pb-2">
    <span class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">#photography</span>
    <span class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">#travel</span>
    <span class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">#winter</span>
  <span class="inline-block bg-gray-200 rounded-full  text-sm font-semibold text-gray-700 "><button className=' bg-red-500 rounded p-1' >message</button></span>
  </div>
</div>
  )
}

export default Card