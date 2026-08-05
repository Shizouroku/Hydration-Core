function getToday(){

    return new Date().toLocaleDateString("tr-TR", {
        timeZone:"Europe/Istanbul"
    });

}


let today = getToday();


let lastDay = localStorage.getItem("lastDay");

let waterAmount = Number(localStorage.getItem("water")) || 0;

let streakCount =
Number(localStorage.getItem("streak")) || 0;


let completedToday =
localStorage.getItem("completedToday") === "true";


const goal = 4;


const crystals = document.querySelectorAll(".crystal");

const water = document.querySelector(".water");

const display = document.querySelector(".core-text span");

const streak = document.querySelector(".streak strong");




// Yeni gün kontrolü

if(lastDay !== today){


    let lastCompleted =
    localStorage.getItem("lastCompletedDay");


    if(lastCompleted){


        let yesterday = new Date();

        yesterday.setDate(
            yesterday.getDate()-1
        );


        let yesterdayText =
        yesterday.toLocaleDateString(
            "tr-TR",
            {
                timeZone:"Europe/Istanbul"
            }
        );



        if(lastCompleted !== yesterdayText){


            streakCount = 0;


            localStorage.setItem(
                "streak",
                streakCount
            );


        }


    }



    waterAmount = 0;

    completedToday = false;



    localStorage.setItem(
        "water",
        0
    );


    localStorage.setItem(
        "completedToday",
        false
    );



    localStorage.setItem(
        "crystals",
        JSON.stringify([])
    );



    localStorage.setItem(
        "lastDay",
        today
    );


}






streak.textContent =
streakCount + " DAYS";






let savedCrystals =
JSON.parse(localStorage.getItem("crystals"))
|| [];






crystals.forEach((crystal,index)=>{



    if(savedCrystals[index]){

        crystal.classList.add("active");

    }




    crystal.addEventListener("click",()=>{



        // sadece ilk tıklamada doldur

        if(!crystal.classList.contains("active")){



            crystal.classList.add("active");


            waterAmount += 0.5;



            updateWater();


            saveData();



        }



    });



});






updateWater();








function updateWater(){



    display.textContent =
    waterAmount.toFixed(1)+" L";



    water.style.height =
    ((waterAmount / goal)*100)+"%";





    if(waterAmount >= goal && !completedToday){

        completeGoal();

    }



}










function completeGoal(){



    completedToday = true;



    streakCount++;


console.log("STREAK DEĞERİ:", streakCount);

    streak.textContent =
    streakCount+" DAYS";




    localStorage.setItem(
        "completedToday",
        true
    );



    localStorage.setItem(
        "streak",
        streakCount
    );



    localStorage.setItem(
        "lastCompletedDay",
        today
    );




    document.querySelector(".core")
    .classList.add("complete");



}









function saveData(){



    localStorage.setItem(
        "water",
        waterAmount
    );



    localStorage.setItem(
        "crystals",

        JSON.stringify(

            [...crystals].map(

                crystal =>
                crystal.classList.contains("active")

            )

        )

    );



}
