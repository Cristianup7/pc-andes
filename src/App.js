import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

// Las líneas del error están aquí. Asegúrate que sean idénticas a estas:
import NavigationBar from './components/Navbar';
import Banner from './components/Banner';
import Informacion from './components/Informacion';
import Cotizador from './components/Cotizador';
import Footer from './components/Footer';

// ... el resto de tu código de App.js ...

function App() {
  return (
    <div className="App">
      <NavigationBar />
      <div id="inicio">
        <Banner />
      </div>
      <Informacion />
      <Cotizador />
      <Footer />
    </div>
  );
}

export default App;
