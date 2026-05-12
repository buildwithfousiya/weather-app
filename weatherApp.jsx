import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";

export default function WeatherApp() {
    const [weatherinfo, setWeatherinfo] = useState({
        city: "Delhi",
        feelslike: 26,
        humidity: 62,
        temp: 25,
        tempmin: 24,
        tempmax: 27,
        weather: "rain"
    });
    let updateInfo = (newInfo) => {
        setWeatherinfo(newInfo);
    }

    return (
        <div style={{ textAlign: "center" }}>
            <h2>Weather App</h2>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherinfo} />
        </div>
    );
}
