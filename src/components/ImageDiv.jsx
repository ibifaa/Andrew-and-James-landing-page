import React from 'react'
import image from "../assets/image 2.png"

function ImageDiv() {
  return (
    <div className='w-[100%]'>
        <img className='w-full' src={image} alt="image div" />
    </div>
  )
}

export default ImageDiv