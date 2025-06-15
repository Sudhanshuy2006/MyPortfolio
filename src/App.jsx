import React from 'react'
import Header from './components/Header'
import Mainn from './components/Mainn'
import Hero from './components/Hero'
import Skiils from './components/Skiils'
import Pro from './components/Pro'
import Contactt from './components/Contactt'

const App = () => {
  return (
    <>
      <Header />
      <main className="scroll-smooth">
        <section id="home"><Mainn /></section>
        <section id="about" className="pt-20"><Hero /></section>
        <section id="Skills" className="pt-20"><Skiils /></section>
        <section id="Projects" className="pt-20"><Pro /></section>
        <section id="contact" className="pt-20"><Contactt /></section>
      </main>
    </>
  )
}

export default App
