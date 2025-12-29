import { useState } from "react"
import data from "../data/sliderData"

 function useSlider() {

    const [currentSlide, setCurrentSlide] = useState(0)

    const nextSlide =()=>{

        setCurrentSlide((prev) => (prev + 1)%data.length);
    }

    const prevSlide = ()=>{
        setCurrentSlide((prev)=> (prev===0)?data.length-1:prev-1)

    }

     return {
    nextSlide,
    prevSlide,
    currentSlide,
    data,
  };
    
    
}

export default useSlider;