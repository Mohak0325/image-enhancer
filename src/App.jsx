import './App.css'
import Home from './components/Home'
function App() {

  return (
    <>
      <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100 py-8 px-4'>

        <div className='text-center mb-8'>
          <h1 className='text-5xl font-bold text-center text-gray-800 mb-2'>Image Enhancer</h1>
          <p className='text-lg text-gray-500'>
            Enhance your images using advanced AI technology.
          </p>
        </div>

        <Home/>
        
        <div className='text-sm text-gray-500 mt-6'>
          &copy; 2024 Image Enhancer. All rights reserved.
        </div>
      </div>
      
    </>
  )
}

export default App
