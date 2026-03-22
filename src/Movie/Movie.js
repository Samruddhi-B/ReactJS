import React, { useState } from 'react'

export default function MovieSearch() {

    const [movies,setMovies] = useState([]);
    const [search,setSearch] = useState("");
    const [error,setError] = useState("");
    const API_KEY = "8022eeb4";


    const fetchMovies = async () =>{
        if(!search) return;
        setError("");
        try{
        const res = await fetch(`https://www.omdbapi.com/?s=${search}&apikey=${API_KEY}`);
        const data = await res.json();
        if(data.Response === "False"){
            setError(data.Error);
            setMovies([]);
        }else {
            setMovies(data.Search);
            setSearch("");
        }
    } catch {
        setError("something went wrong");
    }
    } 
  return (

    
    <div>
        <div class="header">
       <img src="61015-removebg-preview.png" alt='logo'className='logo' />
       <p>CineEra</p>
       </div>

       
       <div className='container'>

        <div className='hero'>
       <h1 className="hero-title">Find Your Next Movie 🎬</h1>

         <p className="hero-subtitle">
            Search from thousands of movies and dive into the world of entertainment.
        </p>
        </div>

       <div className="search-container">
       <input value={search} placeholder='Search...' onChange={ (e) => setSearch(e.target.value)} className='search-input' />
       <button onClick={fetchMovies} className='search-button'>Search</button>
       </div>
       
       
       
             {error && <p>{error}</p>}
             <div className='image'>
                <img src='image-removebg-preview.png' alt="Movie"></img>
             </div>
             </div>
            


       <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
      
        {movies && movies.map((movie) => (
            <div key={movie.imdbID} style={{ margin: "10px" }}>
                <img src={movie.Poster}  alt={movie.Title} width="150"/>
                <p>{movie.Title}</p>
                <p>{movie.Year}</p>
                </div>
        ))}
       </div>
        </div>
  )
}
