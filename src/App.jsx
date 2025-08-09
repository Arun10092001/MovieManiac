import React from 'react'

import './App.css'
import Fire from './assets/fire.jpg'
import Star from './assets/star.jpg'
import Party from './assets/focus.jpg'
import Navbar from './Components/Navbar/Navbar.jsx'
import MovieList from './Components/MovieList/MovieList.jsx'

const App = () => {
  return (
    <div className="app">
      <Navbar />

      <MovieList type="popular" title="Popular" emoji={Fire}/>
      <MovieList type="top_rated" title="Top Rated" emoji={Star}/>
      <MovieList type="upcoming" title="Upcoming" emoji={Party}/>
    </div>
  )
}

export default App
