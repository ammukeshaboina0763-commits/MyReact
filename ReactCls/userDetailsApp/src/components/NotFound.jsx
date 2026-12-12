import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <main className='mx-auto max-w-3xl p-4'>
        <div className='flex flex-col rounded-lg border border-gray-200 bg-white p-6'>
            <h1 className='text-2xl font-bold text-gray-900'>Page not found</h1>
            <p className='text-gray-700 mt-2'>
                There is no page at this address.
            </p>

            <div>
                {/* add a timer here, that says taking you back to home in 5..4..3..2..1 and lands you to '/' */}
                {/* use useNavigate hook, useState, useEffect, setInterval to implement this feature*/}
            </div>

            <Link to='/' className='max-w-sm mt-4 rounded-lg bg-orange-600 px-4 py-2 font-semibold text-white hover:bg-orange-700'>
                Go Home
            </Link>
        </div>
    </main>
  )
}

export default NotFound