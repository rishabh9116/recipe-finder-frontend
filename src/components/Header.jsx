import React from 'react'
import SearchBar from './SearchBar';

const Header = () => {
  return (
     <header className='bg-white shadow-sm p-4 flex justify-between items-center'>
        <h1 className='text-2xl font-bold text-blue-600'>Recipe Finder</h1>
        <SearchBar />
    </header>
  )
}

export default Header