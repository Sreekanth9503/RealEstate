import React from "react";
import { Routes, Route } from "react-router";
import Home from './Home';
import Details from './Details';
import Gallery from './Gallery';
import Proporties from './Proporties';
import Contact from './Contact';
import Saraswati from './Saraswati';
import Arohan from './Arohan';

const Routing = () => {
  return (
    <Routes>
      <Route path="/" Component={Home} />
      <Route path="/details" Component={Details} />
      <Route path="/gallery" Component={Gallery} />
      <Route path="/proporties" Component={Proporties}/>
      <Route path="/contact" Component={Contact} />
      <Route path="/saraswati" Component={Saraswati} />
      <Route path="/arohan" Component={Arohan} />
    </Routes>
  );
};

export default Routing;
