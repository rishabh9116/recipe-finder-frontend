import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { CONFIG } from '../config';

const SearchBar = () => {
    const [query,setQuery] = useState("");
    const[results,setResults] = useState([]);
    const[showDropdown,setShowDropdown] = useState(false);
    const navigate = useNavigate();

    // debouce logic
    useEffect(() => {
        if(query.length < 3) {
            setResults([]);
            return;
        }

        const delay = setTimeout(() => {
            fetchRecipes(query);
        }, CONFIG.DEBOUNCE_DELAY);

        return () => clearTimeout(delay);

    },[query]);

    const fetchRecipes = async (text) => {
        try {
            const res = await axios.get(
                `${CONFIG.API_BASE_URL}/search?query=${text}`
            );
            setResults(res.data);
            setShowDropdown(true);
        }catch(err) {
            console.error(err);
        }
    }

    const handleSelect = (recipeId) => {
        setQuery("");
        setShowDropdown(false);
        navigate(`/recipe/${recipeId}`);
    }
  return (
   <div className="relative w-80">
     <input 
        type='text'
        placeholder='Search recipes...'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
     />

     {showDropdown && results.length > 0 && (
        <ul className='absolute z-10 bg-white border border-gray-200 rounded-lg mt-1 w-full max-h-60 overflow-y-auto shadow-md'>
          {results.map((r) => (
            <li
            key={r.id}
            onClick={() => handleSelect(r.id)}
            className='px-3 py-2 hover:bg-blue-50 cursor-pointer'
            >
                <span className='font-semibold'>{r.name}</span>
                <span className='text-gray-500 text-sm ml-2'>({r.cuisine})</span>
            </li>
          ))

          }
        </ul>
     )}
   </div>
  )
}

export default SearchBar