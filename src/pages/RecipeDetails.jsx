import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

const RecipeDetails = () => {
    const { id } = useParams();
    const [recipe,setRecipe] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:8080/api/recipes/${id}`).then((res) => {
            setRecipe(res.data);
        })
    }, [id]);

    if(!recipe) return <p className='text-center mt-10'>Loading...</p>

  return (
    <div className='max-w-3xl mx-auto mt-10 bg-white shadow rounded-xl p-6'>
      <h2 className='text-3xl font-bold mb-3'>{recipe.name}</h2>        
      <p className='text-gray-600 mb-4'>Cuisine: {recipe.cuisine}</p>
      <img
        src={recipe.image}
        alt={recipe.name}
        className='w-full h-64 object-cover rounded-xl'
      />
    </div>
  )
}

export default RecipeDetails