import { useContext } from 'react'


function WeatherCard({ label, value }) {
    return (
        <div className="weather-card">
            <p className="weather-label">{label}</p>
            <p className="weather-value">{value}</p>
        </div>
    )
}

export default WeatherCard