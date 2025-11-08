import { useState } from 'react'
import AccordionCard from './components/AccordionCard';
import bg_desktop from './assets/background-pattern-desktop.svg';
import bg_mobile from './assets/background-pattern-mobile.svg';

function App() {

  return (
    <>
      <section className='w-full h-screen bg-soft-pink relative'>
        {screen.width >= 1024 ?
          <img src={bg_desktop} alt="background desktop" className='w-full'/>
        : 
          <img src={bg_mobile} alt="background mobile" className='w-full'/>
        }
        <AccordionCard />
      </section>
    </>
  )
}

export default App
