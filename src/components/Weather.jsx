import React, { useEffect, useRef, useState } from 'react';
import './Weather.css'
import cloudIcon from '../assets/cloud.png'
import clearIcon from '../assets/clear.png'
import drizzleIcon from '../assets/drizzle.png'
import humidityIcon from '../assets/humidity.png'
import rainIcon from '../assets/rain.png'
import snowIcon from '../assets/snow.png'
import windIcon from '../assets/wind.png'
import searchIcon from '../assets/search.png'



  const Weather = () => {
    const inputRef = useRef()

    const [weatherData, setweatherData] = useState(false);

    const allIcons ={
      "01d": clearIcon,
       "01n": clearIcon,
       "02d": cloudIcon,
       "02n": cloudIcon,
       "03d": cloudIcon,
       "03n": cloudIcon,
       "04d": drizzleIcon,
       "04n": drizzleIcon,
       "09d": rainIcon,
       "09n": rainIcon,
       "10d": humidityIcon,
       "13d": snowIcon,
       "13n": snowIcon,
       

    }
    const search = async(city)  => {
      if(city === ""){
        alert("Enter City Name");
        return;
      }
      try {
           const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${
             import.meta.env.VITE_APP_ID
           }`;


        const response = await fetch(url);
        const data = await response.json();

        if(!response.ok){
          alert(data.message);
          return;
        }
        console.log(data);
        const icon = allIcons[data.weather[0].icon] || clearIcon;

        setweatherData({
          humidity: data.main.humidity,
          windSpeed: data.wind.speed,
          temperature: Math.floor(data.main.temp),
          location:data.name,
          icon: icon
        })
      } catch (error) {
         setweatherData(false);
         console.error("error in fetching weather data");
        
      }
    }

    useEffect(()=>{
      search("Liverpool");
    },[])


  return (
    <div className="weather">
      <div className="search-bar">
        <input ref={inputRef} placeholder="Search" />
        <img src={searchIcon} onClick={() => search(inputRef.current.value)} />
      </div>
      {weatherData ? (
        <>
          <img src={weatherData.icon} className="weatherIcon" />
          <p className="temperature">{weatherData.temperature}</p>
          <p className="location">{weatherData.location}</p>
          <div className="weather-data">
            <div className="col">
              <img src={humidityIcon} />
              <div>
                <p> {weatherData.humidity}</p>
                <span>Humidity</span>
              </div>
            </div>
            <div className="col">
              <img src={windIcon} />
              <div>
                <p> {weatherData.windSpeed}</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      ) : (
        <></>
      )}
    </div>
  );
};


export default Weather