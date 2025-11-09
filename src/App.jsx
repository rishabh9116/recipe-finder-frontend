import { Outlet } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import { useEffect, useState } from 'react';
import { CONFIG } from './config';

const API_BASE = CONFIG.API_BASE_URL || "http://localhost:8080/api/recipes";

function App() {
 const [initStatus, setInitStatus] = useState('initializing');

 useEffect(() => {
  let mounted = true;

  async function initializeRecipes() {
    try{
      setInitStatus('initializing');
        // Check if DB already has recipes (empty query should return all or [])
        const res = await fetch(`${API_BASE}/search?query=`);
        if (!res.ok) {
          // If backend returns non-2xx (for example not loaded), try to load anyway
          console.warn('Search endpoint returned non-OK status', res.status);
        }
        const data = await res.json();

        // If no recipes found, call load endpoint once
        if (!data || (Array.isArray(data) && data.length === 0)) {
          console.log('No recipes found in DB. Calling /load to initialize data...');
          const loadRes = await fetch(`${API_BASE}/load`, { method: 'POST' });
          if (!loadRes.ok) {
            console.error('Failed to load recipes from backend. status=', loadRes.status);
            if (mounted) setInitStatus('error');
            return;
          }
          // re-fetch after load
          const refreshed = await fetch(`${API_BASE}/search?query=`);
          const reData = await refreshed.json();
          console.log('Recipes loaded, count =', Array.isArray(reData) ? reData.length : 'unknown');
        } else {
          console.log('Recipes already exist in DB. Count =', data.length);
        }

        if (mounted) setInitStatus('ready');
      } catch (err) {
        console.error('Error initializing recipes:', err);
        if (mounted) setInitStatus('error');
      }
  }

  initializeRecipes();

  return () => { mounted = false }
 }, []);

  return (
    <div className='min-h-screen bg-gray-50 text-gray-800'>
      <Header />
       <main className='p-6'>
         {/* optional status banner for debugging */}
        {initStatus === 'initializing' && (
          <div className="mb-4 p-2 text-sm text-blue-700 bg-blue-50 rounded">
            Initializing recipes...
          </div>
        )}
        {initStatus === 'error' && (
          <div className="mb-4 p-2 text-sm text-red-700 bg-red-50 rounded">
            Failed to initialize recipes. Check backend at <code>{API_BASE}</code>.
          </div>
        )}
        <Outlet />
       </main>
    </div>
  )
}

export default App
