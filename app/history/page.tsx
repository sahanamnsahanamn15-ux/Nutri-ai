"use client";

import { useEffect, useState } from "react";

export default function HistoryPage() {

  const [history, setHistory] = useState<any[]>([]);


  useEffect(() => {

    const data = localStorage.getItem("foodHistory");

    if (data) {
      setHistory(JSON.parse(data));
    }

  }, []);



  const clearHistory = () => {

    localStorage.removeItem("foodHistory");

    setHistory([]);

  };



  return (

    <div className="
    min-h-screen
    bg-gradient-to-br
    from-green-100
    via-white
    to-pink-100
    p-6
    ">


      <div className="max-w-6xl mx-auto">


        {/* Header */}

        <div className="text-center">


          <h1 className="
          text-5xl
          font-bold
          text-green-700
          ">

            📊 Nutri-AI Food History

          </h1>


          <p className="text-gray-600 mt-3">

            Track your nutrition journey and pregnancy wellness

          </p>


        </div>



        {/* Action */}

        <div className="flex justify-end mt-8">


          <button

          onClick={clearHistory}

          className="
          bg-red-500
          text-white
          px-6
          py-3
          rounded-xl
          font-bold
          "

          >

            🗑 Clear History

          </button>


        </div>



        {/* History Cards */}


        <div className="mt-8 grid md:grid-cols-2 gap-6">


        {history.length === 0 ? (

          <div className="
          bg-white
          rounded-3xl
          shadow-xl
          p-10
          text-center
          col-span-2
          ">

            <h2 className="text-2xl font-bold">

              No Food History

            </h2>

            <p className="text-gray-500 mt-3">

              Search food to start tracking nutrition

            </p>


          </div>


        ) : (


          history.map((item,index)=>(


            <div

            key={index}

            className="
            bg-white
            rounded-3xl
            shadow-xl
            p-6
            "

            >


              <div className="flex justify-between">


                <h2 className="
                text-2xl
                font-bold
                text-green-700
                ">

                  🥗 {item.food}

                </h2>


                <span className="
                bg-green-100
                px-3
                py-1
                rounded-full
                text-green-700
                ">

                  Healthy

                </span>


              </div>



              <p className="text-gray-500 mt-2">

                📅 {item.date}

              </p>



              <div className="
              grid
              grid-cols-2
              gap-4
              mt-6
              ">


                <Info

                title="🔥 Calories"

                value={item.calories || "N/A"}

                />


                <Info

                title="💪 Protein"

                value={item.protein || "N/A"}

                />


                <Info

                title="🍞 Carbs"

                value={item.carbs || "N/A"}

                />


                <Info

                title="🥑 Fat"

                value={item.fat || "N/A"}

                />


              </div>



              <div className="
              mt-6
              bg-pink-100
              rounded-xl
              p-4
              ">


                🤰

                <b> Pregnancy Insight:</b>

                <p className="mt-1 text-gray-700">

                  Balanced nutrition helps support mother and baby's health.

                </p>


              </div>



            </div>


          ))

        )}


        </div>



      </div>


    </div>

  );

}





function Info(
{
title,
value
}:any
){

return (

<div className="
bg-green-50
rounded-xl
p-4
">

<p className="text-gray-600">

{title}

</p>

<p className="
text-xl
font-bold
text-green-700
">

{value}

</p>


</div>

);

}