import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { useContext } from 'react';
import { MovieContext } from '../context/MovieProvider';


const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};

const MovieList = ({ title, data }) => {
  const {handleTrailer,modalIsOpen,setTrailerKey} = useContext(MovieContext);
  return (
    <div className="text-white p-10 m-10">
      <h2 className="text-xl font-bold uppercase mb-4">{title}</h2>
      {/* <p className="text-sm text-zinc-400">Loaded movies: {movies.length}</p> */}
      <Carousel responsive={responsive} className='flex items-center space-x-2 overflow-x-auto overflow-y-hidden pb-4'>
        {data && data.length > 0 && data.map((item)=>(
          <div key={item.id} className='w-[200px] h-[400px] flex-shrink-0 sm:w-[300px] sm:h-[400px] relative group overflow-hidden' onClick={()=> handleTrailer(item.id)}>
            <div className='w-full h-full group-hover:scale-105 transition-transform duration-500 ease-in-out cursor-pointer'>
              <div className='absolute top-0 left-0 w-full h-full bg-black/40 '/>
              <img src={`${import.meta.env.VITE_IMG_URL}${item.poster_path}`} alt={item.title} className='w-full h-full object-cover'/>
              <div className='absolute bottom-2 left-4'>
                <p className='uppercase text-md'> {item.title || item.name || item.original_title || item.original_name}</p>       
              </div>
            </div>
          </div>    
        ))}
        </Carousel>
    </div> 
  );
};

MovieList.propTypes = {
  title: PropTypes.string,
  data: PropTypes.array,
    type: PropTypes.string,

};

export default MovieList;
