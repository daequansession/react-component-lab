import React from "react";

const WeatherIcon = (props) => {
  // The line below is the JSX code
  return <img src={props.img} alt={props.imgAlt} />;
};

export default WeatherIcon;
