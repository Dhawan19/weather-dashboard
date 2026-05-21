const searchBtn = document.getElementById("searchBtn");

const cityInput = document.getElementById("cityInput");

const weatherResult = document.getElementById("weatherResult");

/* Fetch Weather */
async function getWeather(city){

    try{

        const response = await fetch(

            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY&units=metric`

        );

        if(!response.ok){

            throw new Error("City not found");

        }

        const data = await response.json();

        displayWeather(data);

    }

    catch(error){

        weatherResult.innerHTML = `

            <p>${error.message}</p>

        `;

    }

}

/* Display Weather */
function displayWeather(data){

    const {

        name,

        main,

        wind,

        weather

    } = data;

    weatherResult.innerHTML = `

        <h2>${name}</h2>

        <p>
            Temperature:
            ${main.temp} °C
        </p>

        <p>
            Humidity:
            ${main.humidity}%
        </p>

        <p>
            Wind Speed:
            ${wind.speed} km/h
        </p>

        <p>
            Condition:
            ${weather[0].description}
        </p>

    `;

}

/* Search Button */
searchBtn.addEventListener("click",()=>{

    const city = cityInput.value.trim();

    if(city !== ""){

        getWeather(city);

    }

});