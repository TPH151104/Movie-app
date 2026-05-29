import { useEffect, useState } from 'react';
import './App.css';
import Banner from './Components/Banner';
import Header from './Components/Header';
import MovieList from './Components/MovieList';
import MovieSearch from './Components/MovieSearch';
import { MovieProvider } from './context/MovieProvider';

function App() {
  const [movie, setMovie] = useState([]);
  const [movieRate, setMovieRate] = useState([]);

  const [movieSearch, setMovieSearch] = useState([]);

  const handleSearch = async(searchValue) => {
    setMovieSearch([]);//khởi tạo giá trị ban đầu là rỗng trước 
    try {
      const url = `https://api.themoviedb.org/3/search/movie?query=${searchValue}&include_adult=false&language=vi&page=1`;
       const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
        },       
      };
      const searchMovie = await fetch(url, options);
      const data = await searchMovie.json();
      setMovieSearch(data.results || []);

    } catch (error) {
      console.log(error);
    }
  }


  useEffect(() => {
    const fetchMovie = async () => {
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
        },
      };
      const url1 = 'https://api.themoviedb.org/3/movie/popular?language=vi-US&page=1';
      const url2 = 'https://api.themoviedb.org/3/tv/top_rated?language=vi-US&page=1';

      //res1 lấy data của fetch(url1, options), tương tự res2 cx vậy
      const [res1, res2] = await Promise.all([
        fetch(url1, options),
        fetch(url2, options),
        ]);

      const data1 = await res1.json();
      const data2 = await res2.json();

      setMovie(data1.results);
      setMovieRate(data2.results);
      
    }; 

    fetchMovie();
  }, []);

  return (
    <MovieProvider>
    <div className="App bg-black pb-10">
      <Header onSearch={handleSearch} />
      <Banner />
      {movieSearch.length > 0 ? (
        <MovieSearch title="Search Movie" data={movieSearch} />
      ) : (
        <>
          <MovieList title="Hot Film" data={movie} />
          <MovieList title="Nominated Film" data={movieRate} type="tv" />
        </>
      )}
      {/* dùng <> </> để fix lỗi 2 thẻ  */}
    </div>
    </MovieProvider>
  );
}

export default App;
