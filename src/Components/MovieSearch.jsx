import React, { useState, useContext } from 'react';
import PropTypes from 'prop-types';
import { MovieContext } from '../context/MovieProvider';

const MovieSearch = ({ title, data }) => {
  // dùng context để lấy handleTrailer và modalIsOpen, setTrailerKey từ context
  const {handleTrailer,modalIsOpen,setTrailerKey} = useContext(MovieContext);

  // const opts = {
  //   height: '390',
  //   width: '640',
  //   playerVars: {
  //     autoplay: 1,
  // //   },
  // };
  return (
    <div className="text-white p-10 m-10">
      <h2 className="text-xl font-bold uppercase mb-4">{title}</h2>
      <div className="grid grid-cols-4 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {data &&
          data.map((item) => (
            <div
              key={item.id}
              className="w-[200px] h-[400px] flex-shrink-0 sm:w-[300px] sm:h-[400px] relative group overflow-hidden cursor-pointer"
              onClick={() => handleTrailer(item.id)}
            >
              <div className="w-full h-full group-hover:scale-105 transition-transform duration-500 ease-in-out">
                <div className="absolute top-0 left-0 w-full h-full bg-black/40" />
                <img
                  src={`${import.meta.env.VITE_IMG_URL}${item.poster_path}`}
                  alt={item.title || item.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-4">
                  <p className="uppercase text-md">
                    {item.title || item.name || item.original_title || item.original_name}
                  </p>
                </div>
              </div>
            </div>
          ))}
      </div>

    </div>
  );
};

MovieSearch.propTypes = {
  title: PropTypes.string,
  data: PropTypes.array,
};

export default MovieSearch;
