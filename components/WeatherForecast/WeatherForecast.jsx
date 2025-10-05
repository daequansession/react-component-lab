import WeatherForecast from "../WeatherForecast/WeatherForecast.css";
import React from "react";
import WeatherIcon from "../WeatherIcon/WeatherIcon.jsx";
import "./WeatherForecast.css";

const WeatherForecast = (props) => {
  return (
    <div className="weather">
      <WeatherIcon img={props.img} imgAlt={props.imgAlt} />
      <WeatherData
        day={props.day}
        conditions={props.condition}
        time={props.time}
      />
    </div>
  );
};

export default WeatherForecast;
