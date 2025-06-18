import React, { useEffect, useRef } from 'react';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';

import Header from './components/Header';
import Mainn from './components/Mainn';
import Hero from './components/Hero';
import Skiils from './components/Skiils';
import Pro from './components/Pro';
import Contactt from './components/Contactt';
import Chatbot from './components/Chatbot';

const App = () => {
  const scrollRef = useRef(null);
  const scrollInstance = useRef(null);

  useEffect(() => {
    scrollInstance.current = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,    // Cleanup on unmount

      lerp: 0.08,
      multiplier: 1,
    });

    return () => {
      if (scrollInstance.current) scrollInstance.current.destroy();
    };
  }, []);

  return (
    <>
      <Header />
      <Chatbot />
      <main ref={scrollRef} data-scroll-container>
        <section id="home" data-scroll-section><Mainn /></section>
        <section id="about" className="pt-20" data-scroll-section><Hero /></section>
        <section id="Skills" className="pt-20" data-scroll-section><Skiils /></section>
        <section id="Projects" className="pt-20" data-scroll-section><Pro /></section>
        <section id="contact" className="pt-20" data-scroll-section><Contactt /></section>
      </main>
    </>
  );
};

export default App;
