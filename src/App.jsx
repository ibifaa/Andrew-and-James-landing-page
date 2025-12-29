import Services from "./components/Services"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Hero from "./components/Hero"
import About from "./components/About"
import ImageDiv from "./components/ImageDiv"
import Slider from "./components/Slider"
import Testimonial from "./components/Testimonial"
import Consultation from "./components/Consultation"
import ImageDivider from "./components/ImageDivider"


function App() {


  return (
    <div className="w-full">
    <Header/>
    <Hero/>
    <About/>
    <ImageDiv/>
    <Services/>
    <Testimonial/>
     <Slider/>
     <Consultation/>
     <ImageDivider/>
    <Footer/>
      
    </div>
  )
}

export default App
