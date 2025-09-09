
import './App.css'
import { Navbar } from './Components/Navbar'
import './index.css'
import  HeroSection  from './Components/HeroSection'
import FeatureSection from './Components/FeatureSection'
import Workflow from './Components/Workflow'
import Pricing from './Components/Pricing'
import Test from './Components/Test'
import Footer from './Components/Footer'

function App() {


  return (
   <div>
   
    <Navbar/>
    <div className="max-w-7xl mx-auto pt-20 px-6">
      <HeroSection/>
    </div>
    <FeatureSection/>
    <Workflow/>
    <Pricing/>
    <Test/>
    <Footer/>
   </div>
  )
}

export default App
