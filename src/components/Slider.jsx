import React from 'react'
import useSlider from '../utilities/sliderFunction';
import next from "../assets/next.png";
import prev from "../assets/prev.png"

function Slider() {

    const {nextSlide, prevSlide, currentSlide, data} = useSlider()
  return (
    <div>
        <div>
  <h3>{data[currentSlide].content}

        </h3>

        <p>{data[currentSlide].name}</p>
        </div>

        <div className='flex justify-center items-center gap-[10px]'>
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
  )
}

export default Slider