import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Seasons from './pages/Seasons';
import SeasonDetail from './pages/SeasonDetail';
import Drivers from './pages/Drivers';
import DriverDetail from './pages/DriverDetail';
import Constructors from './pages/Constructors';
import ConstructorDetail from './pages/ConstructorDetail';
import Circuits from './pages/Circuits';
import CircuitDetail from './pages/CircuitDetail';
import Records from './pages/Records';
import About from './pages/About';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/seasons" element={<Seasons />} />
          <Route path="/seasons/:year" element={<SeasonDetail />} />
          <Route path="/drivers" element={<Drivers />} />
          <Route path="/drivers/:id" element={<DriverDetail />} />
          <Route path="/constructors" element={<Constructors />} />
          <Route path="/constructors/:id" element={<ConstructorDetail />} />
          <Route path="/circuits" element={<Circuits />} />
          <Route path="/circuits/:id" element={<CircuitDetail />} />
          <Route path="/records" element={<Records />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
