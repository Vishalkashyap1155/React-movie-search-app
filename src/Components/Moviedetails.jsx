import React from 'react'
import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import "./MovieDetails.css"

const Moviedetails = () => {
    
const [singleMovieObject, setSingleMovieObject] = useState(null)
const [loader, setLoader] = useState(false)
const [error, seterror] = useState("")
    const param = useParams()

    const id = param.imdbID;
      const key = "d3efa11c";
     const url =   `http://www.omdbapi.com/?apikey=${key}&i=${id}`
    //  const url =   `http://www.omdbapi.com/?apikey=${key}&i=tt16234500`

    
const movieDetails = async ()=>{
setLoader(true)

    try{
        const response = await fetch(url)
        if(!response.ok){
            throw new Error("Movie details is not found")
        }

        const data = await response.json()
        console.log(data)
        setSingleMovieObject(data)
    }catch(error){
console.log(error.message)
seterror(error.message)
setSingleMovieObject(null)
    }
    setLoader(false)
}

useEffect(() => {
    seterror("")
movieDetails()

}, [id])

useEffect(() => {
    if(singleMovieObject && id){
        document.body.title = singleMovieObject.Title;
    }
  

}, [singleMovieObject,id])


  return (
    <div>
      <div className="singleMOvieDetails">
     {error.trim().length != 0 && <div className= "error">{error}</div> }
      {loader && <div className="loader">Loading.....</div> }
{singleMovieObject && <div  className="container-box">
       <button className='backBtn'> <Link to="/">Back to Home</Link></button>

       <div className="movie-dl-cont">
            <div className="poster">
               <img src={singleMovieObject.Poster} alt="" /> 
            </div>
               <div className='movie-dl'>
               <h1>{singleMovieObject.Title}</h1>
               <div className="imp-content">
               <p className="rating"><span>Imdb Rating : </span>{singleMovieObject.Ratings[0]?.Value}</p>
               <p className="gener"><span>Gener : </span> {singleMovieObject.Genre}</p>
               <p className="director"><span>Director : </span>{singleMovieObject.Director}</p>
               <p className="actoros"><span>Actors : </span>{singleMovieObject.Actors}</p>
               <p className="plot"><span>Plot : </span> {singleMovieObject.Plot}</p>
               </div>
            </div>
        </div>
        
        </div>
        }
        
      </div>
    </div>
  )
}

export default Moviedetails
