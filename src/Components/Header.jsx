import React from 'react'
import PropTypes from 'prop-types'
function Header ({onSearch}) {
  //tạo state để lưu giá trị tìm kiếm
  const [textSearch,setSearchText] = React.useState('');

  return (
    <div className='p-4 bg-black flex items-center justify-between'>
      <div className='flex items-center space-x-4'>
        <h1 className='text-[30px] uppercase font-bold text-red-600'>Movie</h1>
        <nav className='flex items-center space-x-5'>
          <a href='#' className='text-white'>Home</a>
          <a href='#' className='text-white'>About</a>
          <a href='#' className='text-white'>Contact</a>
        </nav>
      </div>
      <div className='flex items-center space-x-4'>
        <input type="text" placeholder='Search' className='p-4 text-black' onChange={(e)=> setSearchText(e.target.value)} value = {textSearch}/>
        <button className='p-2 text-white bg-red-600' onClick={()=> onSearch(textSearch)}>Search</button>
      </div>
    </div>
  )
}
Header.propTypes = {
  onSearch: PropTypes.func,
}

export default Header