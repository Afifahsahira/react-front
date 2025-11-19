import { useState } from 'react'
import Home from '../component/Home';
import ExApi from './component/fakestore';

function App() {
  return (
    <div>
      <Navbar/>

      <Home/>

      <ExApi/>


    </div>
  );
}

export default App;