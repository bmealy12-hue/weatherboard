import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import SearchBar from './SearchBar'
import WeatherCard from './WeatherCard'

function App() {
  return (
    <div>
      <h1>WeatherBoard</h1>
      <SearchBar />
      <WeatherCard />
    </div>
  )
}

export default App