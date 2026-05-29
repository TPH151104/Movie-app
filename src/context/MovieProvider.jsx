import {createContext} from 'react'
 import { useState } from 'react';
import YouTube from 'react-youtube';
import Modal from 'react-modal';
import PropTypes from 'prop-types';

// tạo context để lưu trữ data
const MovieContext = createContext();

// tạo provider để cung cấp data cho các component khác
const MovieProvider = ({children}) => {
    const [modalIsOpen, setIsModalOpen] = useState(false);
    const [trailerKey, setTrailerKey] = useState('');

    const opts = {
      height: '390',
      width: '640',
      playerVars: {
        autoplay: 1,
      },
    };

    // dùng useEffect để gọi api, trong fetch movie có use state để cập nhật data, do đó useE
   const handleTrailer = async(id) =>{
    setTrailerKey('');
    try {
      const url = `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`;
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
        },
      };

      const res = await fetch(url, options);
      const response = await res.json();
      setTrailerKey(response.results?.[0]?.key || '');
      setIsModalOpen(true);
    } catch (error) {
      setIsModalOpen(false);
      console.log(error);
    }
  };

  

  return (
    // thuộc tính cung cấp thì nằm trong cái value của thẻ context
    <MovieContext.Provider value={{ handleTrailer, modalIsOpen, setTrailerKey }}>
      {children}
      <Modal
        isOpen={modalIsOpen}
        //khi mở modal lên thì nó sẽ thành true
        onRequestClose={() => setIsModalOpen(false)}
        style={{
          overlay: {
            position: 'fixed',
            zIndex: 9999,
          },
          content: {
            top: '50%',
            left: '50%',
            right: 'auto',
            bottom: 'auto',
            marginRight: '-50%',
            transform: 'translate(-50%, -50%)',
          },
        }}
        contentLabel="Example Modal"
      >
        <YouTube videoId={trailerKey} opts={opts}></YouTube>
      </Modal>
    </MovieContext.Provider> 
  );
};

// thêm propTypes để kiểm tra type 
MovieContext.propTypes = {
  children: PropTypes.node,
};

// export để dùng chung cho các component khác
export {MovieContext,MovieProvider}