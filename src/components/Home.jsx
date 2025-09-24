import React from 'react'
import Sidenav from './templates/Sidenav'

const Home = () => {
  return (
    document.title = "TheHdHub || Home",
    <>
    <Sidenav />
    <div className='w-[80%] h-full'></div>
    </>
  )
}

export default Home