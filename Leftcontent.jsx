import React from 'react'
import Leftone from './Leftone'



const Leftcontent = () => {
  const cards = [
  {
    id: 1,
    img: "https://i.pinimg.com/736x/93/49/29/934929bdc5cec611e649b21fbe105d9e.jpg",
    title: "Prime customers that have access to bank credit and are satisfied with the current product",
    buttonText: "Satisfied",
  },
  {
    id: 2,
    img: "https://i.pinimg.com/736x/1e/f9/b1/1ef9b1c640672ff52b58e82101ffcf43.jpg",
    title: "Customers who have access to credit but are not satisfied with the current product",
    buttonText: "Unsatisfied",
  },
  {
    id: 3,
    img: "https://i.pinimg.com/736x/31/d5/34/31d534d0f3672f32626855f8feed9e47.jpg",
    title: "Customers who do not currently have access to bank credit but show strong potential",
    buttonText: "Potential",
  },
  {
    id: 4,
    img: "https://i.pinimg.com/736x/0d/81/29/0d8129117fc06f0c440d64758b7d7655.jpg",
    title: "New customers who recently joined and are exploring available financial services",
    buttonText: "New Users",
  },
  {
    id: 5,
    img: "https://i.pinimg.com/1200x/80/d0/ba/80d0bad22d6035e079648f7890874edb.jpg",
    title: "Loyal customers with a strong relationship and long-term engagement history",
    buttonText: "Loyal",
  },
];
  

  return (
     <div className='w-3/2 p-2 gap-2  flex relative shrink-0 overflow-hidden flex-nowrap ' >
      {cards.map(function(pro,i){
       return<Leftone id={pro.id} title={pro.title} img={pro.img} btt={pro.buttonText}/>
       
      })}
      
   </div>
  )
}

export default Leftcontent
