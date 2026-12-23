import { BrowserRouter, Routes, Route} from 'react-router-dom';

import Home from './pages/Home'; 
import MonthlyDrop from './pages/MonthlyDrop'; 
import ClassicBakes from './pages/ClassicBakes'; 
import CakeStuffedBakes from './pages/CakeStuffedBakes'; 
import CakesAndCakePots from './pages/CakesAndCakePots'; 
import ProteinBakes from './pages/ProteinBakes'; 
import MiniBakes from './pages/MiniBakes'; 
import CustomBakes from './pages/CustomBakes'; 

import './App.css'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/monthlydrop" element={<MonthlyDrop />} />
          <Route path="/classicbakes" element={<ClassicBakes />} />
          <Route path="/cakestuffedcookeis" element={<CakeStuffedBakes />} />
          <Route path="/cakes&cakepots" element={<CakesAndCakePots />} />
          <Route path="/proteinbakes" element={<ProteinBakes />} />
          <Route path="/minibakes" element={<MiniBakes />} />
          <Route path="/custombakes" element={<CustomBakes />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
