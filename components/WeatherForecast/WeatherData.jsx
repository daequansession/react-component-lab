import React from "react";
import WeatherForecast from "../WeatherForecast/WeatherForecast.css";

const WeatherData = (props) => {
  return (
    <>
      <h1>{props.day}</h1>
      <p>conditions: {props.conditions} </p>
      <p>time: {props.time}</p>
    </>
  );
};

export default WeatherData;
