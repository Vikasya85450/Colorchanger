import { useState } from 'react'
import Card from './Components/Card.jsx'
import Colorchanger from './Components/Colorchanger.jsx'
function App() {
 
  const Colors=[
    {
    name:"Red",
    css:"bg-red-500"
  },
    {
    name:"Green",
    css:"bg-green-500"
  },
    {
    name:"Blue",
    css:"bg-blue-500"
  },
    {
    name:"Slate",
    css:"bg-slate-500"
  },
  {
    name:"Yellow",
    css:"bg-yellow-500"
  },{
    name:"Black",
    css:"bg-black"
  },
    {
    name:"Pink",
    css:"bg-pink-500"
  },
]

  return (
    <Colorchanger Colors={Colors}/>
//     <div className='flex flex-wrap '>
// <Card name="taylor swift"  desc="model and dancing " 
// img="https://images.pexels.com/photos/1755385/pexels-photo-1755385.jpeg"/>
// <Card name="sunny taylor" desc="model actress" 
// img="https://images.pexels.com/photos/547557/pexels-photo-547557.jpeg"/>
// <Card name="williams"  desc="instagram influencer"  
// img="https://images.pexels.com/photos/1120236/pexels-photo-1120236.jpeg"/>
// <Card name="Selena " desc="corporate employee" 
// img="https://images.pexels.com/photos/1833343/pexels-photo-1833343.jpeg"/>
//     </div>
  )
}

export default App;
