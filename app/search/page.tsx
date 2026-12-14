"use client";

import { useState } from "react";


export default function SearchPage() {


  const [food,setFood] = useState("");
  const [result,setResult] = useState<any>(null);
  const [loading,setLoading] = useState(false);



  const searchFood = async()=>{


    if(!food) return;


    setLoading(true);


    try{


      const response = await fetch(
        `/api/food?food=${encodeURIComponent(food)}`
      );


      const data = await response.json();


      setResult(data);



      // SAVE FOOD HISTORY

      if(data.food){


        const oldHistory = JSON.parse(
          localStorage.getItem("foodHistory") || "[]"
        );


        const newFood = {

          food:data.food,

          calories:data.nutrition?.calories,

          protein:data.nutrition?.protein,

          carbs:data.nutrition?.carbs,

          fat:data.nutrition?.fat,

          fiber:data.nutrition?.fiber,

          sugar:data.nutrition?.sugar,

          date:new Date().toLocaleString()

        };



        oldHistory.unshift(newFood);



        localStorage.setItem(
          "foodHistory",
          JSON.stringify(oldHistory)
        );


      }



    }

    catch(error){


      setResult({

        error:"Unable to fetch food"

      });


    }



    setLoading(false);


  };




return(


<div className="
min-h-screen
bg-gradient-to-br
from-green-100
via-white
to-pink-100
p-6
">


<div className="max-w-5xl mx-auto">



<h1 className="
text-5xl
font-bold
text-center
text-green-700
">

🥗 Nutri-AI Food Scanner

</h1>


<p className="
text-center
text-gray-600
mt-3
">

Smart nutrition analysis using USDA database

</p>





<div className="
bg-white
rounded-3xl
shadow-xl
p-8
mt-8
">



<div className="flex gap-3">


<input

className="
flex-1
border-2
border-green-300
rounded-xl
p-4
"

placeholder="Search food (Apple, Rice, Samosa)"

value={food}

onChange={(e)=>setFood(e.target.value)}

/>



<button

onClick={searchFood}

className="
bg-green-600
text-white
px-8
rounded-xl
font-bold
"

>

Analyze

</button>



</div>





{loading &&

<p className="
text-center
text-green-600
mt-5
">

🤖 AI analysing nutrition...

</p>

}






{result?.food &&

<div className="mt-8">


<h2 className="
text-3xl
font-bold
text-green-700
">

{result.food}

</h2>




<div className="
grid
md:grid-cols-3
gap-5
mt-6
">


<Card title="🔥 Calories" value={result.nutrition?.calories} unit="kcal"/>

<Card title="💪 Protein" value={result.nutrition?.protein} unit="g"/>

<Card title="🍞 Carbs" value={result.nutrition?.carbs} unit="g"/>

<Card title="🥑 Fat" value={result.nutrition?.fat} unit="g"/>

<Card title="🌿 Fiber" value={result.nutrition?.fiber} unit="g"/>

<Card title="🍬 Sugar" value={result.nutrition?.sugar} unit="g"/>



</div>





<div className="
mt-8
bg-pink-100
rounded-2xl
p-5
">


<h3 className="font-bold text-xl">

🤰 Pregnancy Nutrition Insight

</h3>


<p className="mt-2">

Food information is tracked for your nutrition journey.

</p>


</div>




</div>

}




{result?.error &&

<p className="text-red-500 mt-5">

{result.error}

</p>

}




</div>



</div>


</div>


);


}





function Card(
{
title,
value,
unit
}:any
){


return(

<div className="
bg-green-50
rounded-2xl
p-5
shadow
">


<h3 className="font-semibold">

{title}

</h3>


<p className="
text-3xl
font-bold
text-green-700
mt-3
">

{value || "N/A"}

<span className="text-sm ml-2">

{unit}

</span>


</p>


</div>


);


}