import React from 'react'
import useSlider from '../utilities/sliderFunction';
import next from "../assets/next.png";
import prev from "../assets/prev.png"

function Slider() {

    const {nextSlide, prevSlide, currentSlide, data} = useSlider()
  return (
    <div className='flex flex-col justify-center w-[90%]  md:w-[40%] items-center mx-auto'>
    <div className='p-[20px] my-[20px] bg-[#F6F6F6] text-center'>
        <div>
  <h3 className='text-[32px] py-[20px] font-bold'>{data[currentSlide].content}

        </h3>

        <p className='text-[32px] py-[20px] font-bold'>{data[currentSlide].name}</p>
        </div>

        <div className='flex justify-center items-center gap-[10px] py-[40px]'>
        <button onClick={prevSlide}>
            <img src={prev} alt="previous arrow" />
        </button>

        <div className="flex gap-2">
  {[0, 1, 2, 3].map((i) => (
    <div
      key={i}
      className={`h-[10px] w-[10px] rounded-full transition
        ${currentSlide === i ? "bg-black opacity-100" : "bg-black opacity-25"}
      `}
    />
  ))}
</div>
        <button onClick={nextSlide}>
            <img src={next} alt="next arrow" />
        </button>
        </div>

        
      
    </div>
    </div>
  )
}

export default Slider