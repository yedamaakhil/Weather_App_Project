function searchBtn(){
     let input = document.getElementById("cityInput"); 
     getWeather(input.value); 
    
    }

async function getWeather(value){ 
    const url = `https://open-weather13.p.rapidapi.com/city?city=${value}&lang=EN`; 

    const options = { 
        method: 'GET', 
        headers: { 'x-rapidapi-key': 'da77decc43msh1d07ab45f7e5484p1cfaa5jsn3381606e30de', 
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com' 
        } 
    }; 
    
    try { 
        
        const response = await fetch(url, options); 
        
        const result = await response.json(); 
        ShowTemp(result); 
    } catch (error) { 
        console.log(error); 
    } 
}

function ShowTemp(data){ 
    let city = document.getElementById("city"); 
    city.innerHTML=`<h2> City : ${data.name}</h2>`; 
    
    let temp = document.getElementsByClassName("temp")[0]; 
    temp.innerHTML=`<h3> Temperature : ${data.main.temp} °C </h3>`; 
    
    let desc = document.getElementsByClassName("desc")[0]; 
    desc.innerHTML=`<h3> Weather : ${data.weather[0].description} </h3>`; 
    
    let weatherIcon = document.getElementById("weatherIcon"); 
    weatherIcon.src=`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`; 
    
    let humidity = document.getElementById("humidity"); 
    humidity.innerHTML=`<h3> Humidity : ${data.main.humidity} % </h3>`; 
    
    let wind = document.getElementById("wind"); 
    wind.innerHTML=`<h3> Wind Speed : ${(data.wind.speed * 3.6).toFixed(1)} km/h </h3>`; 
    
    let pressure = document.getElementById("pressure"); 
    pressure.innerHTML=`<h3> Pressure : ${data.main.pressure} hPa </h3>`; 
}
