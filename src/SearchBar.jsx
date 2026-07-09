import { useState } from 'react'

function SearchBar() {
    const [city, setCity] = useState('')
    return (
        <div>
            <input
                value={city}
                placeholder="Enter city name"
                onChange={(e) => setCity(e.target.value)}
            />
            <button>Search</button>
        </div>
    )
}

export default SearchBar