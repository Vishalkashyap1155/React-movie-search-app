import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import Pagination from './Components/Pagination'
import { Route,Routes } from 'react-router-dom'
import { Link } from 'react-router-dom'
import Moviedetails from './Components/Moviedetails.jsx'
import NotFound from './Components/NotFound.jsx'

function App() {
  const [movie, setMovie] = useState("Batman");
  const [movies, setMovies] = useState([]);
  const [loader, setLoader] = useState(false)
  const [error, seterror] = useState("")
  const [mnotfound, setMnotFound] = useState(false)
  const [page, setPage] = useState(1)

  const key = "d3efa11c"
  const url = `http://www.omdbapi.com/?apikey=${key}&s=${movie}&page=${page}`;

  useEffect(() => {
    if (movie.trim() === "") {
      setPage(1)
      
      seterror("")
      setMovies([])
      return;
    } else {
      getMoviesList()
    }

  }, [page, movie])


  const getMoviesList = async () => {

    setLoader(true)
    setMnotFound(false)
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Movie is not found")
      }

      const data = await response.json()

      if (data.Response == "False") {
        throw new Error(data.Error)
      } else {
        setMovies(data.Search)
      }
    } catch (error) {
      seterror(error.message + " And movies is not found.")
      setMnotFound(true)
    }
    setLoader(false)
  }

  return (
    <>
      <Navbar page={page} setPage={setPage} mnotfound={mnotfound} setMnotFound={setMnotFound} error={error} seterror={seterror} loader={loader} movie={movie} setMovie={setMovie} />
   
   
    <Routes> 
    <Route
    path='/'
    element = {
      <div className="container-box">
        <div className="container">
          {loader && <div className='loader'>Loading....</div>}
          {mnotfound ? <div >{error}</div> : movies.map(item => {

            return (   <Link key={item.imdbID} to={`/movie/${item.imdbID}`} >
            
            <div  className="poster">
           
              <div className="img">
                <img src={item.Poster} alt={item.Title} />
              </div>

              <div className='movie-details'><h1>{item.Title}</h1>
                <p>Re. on {item.Year}</p>
              </div>
           
            </div>
   </Link>
            )})}

        </div>

        {(movies.length > 0 && error.length <= 0) && <Pagination loader={loader} page={page} setPage={setPage} movies={movies} />}

      </div>
         }

    />

      <Route
    path="/test"
    element={<h1 style={{ padding: "20px" }}>Test Page</h1>}
  />

  <Route
  path='/movie/:imdbID'
  element = {<Moviedetails/>}
  />

<Route 
path='*'

element = {<NotFound/>}
/>
    
    </Routes>

  

    </>
  )
}

export default App
