import Services from "./components/Services"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Hero from "./components/Hero"
import About from "./components/About"
import ImageDiv from "./components/ImageDiv"
import Slider from "./components/Slider"


function App() {


  return (
    <div className="w-full">
    <Header/>
    <Hero/>
    <About/>
    <ImageDiv/>
    <Services/>
    <Slider/>
    <Footer/>
      
    </div>
  )
}

export default App
