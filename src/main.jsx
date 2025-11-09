import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

const Home = lazy(() => import("./pages/Home.jsx"));
const RecipeDetails = lazy(() => import('./pages/RecipeDetails.jsx'));

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route index 
        element={
        <Suspense fallback={<div className='text-center mt-10'>Loading...</div>}>
          <Home />
        </Suspense>
        } />
        <Route path="/recipe/:id" element={
          <Suspense fallback={<div className='text-center mt-10'>Loading...</div>}>
          <RecipeDetails />
          </Suspense>
          
          } />
      </Route>
    </Routes>
  </BrowserRouter>
)
