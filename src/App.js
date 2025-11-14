import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';

import Footer from './saraswati/Footer';
import Whatsapp from './saraswati/Whatsapp';
import Navbar from './saraswati/Navbar';
import Routing from './saraswati/Routing.js';



function App() {
  return (
    <>
      <Navbar />
      <Routing/>
      <Footer />
      <Whatsapp />
    </>
  );
}

export default App;
