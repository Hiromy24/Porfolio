import React from 'react'

const dock = () => {
  return (
    <nav className="flex bg-gray-800 p-2 justify-evenly justify-items-center text-white fixed bottom-4 w-[20%] left-1/2 transform -translate-x-1/2 rounded-full">
        <button className="hover:bg-gray-900 bg-gray-700 w-12 h-12 rounded-full fas fa-home hover:text-gray-200"> </button>
        <button className="hover:bg-gray-900 bg-gray-700 w-12 h-12 rounded-full"> </button>
        <button className="hover:bg-gray-900 bg-gray-700 w-12 h-12 rounded-full"> </button>
        <button className="hover:bg-gray-900 bg-gray-700 w-12 h-12 rounded-full"> </button>
        

    </nav>
  )
}

export default dock