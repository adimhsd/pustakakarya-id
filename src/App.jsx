import React from 'react';
import { MotionConfig } from 'framer-motion';
import Layout from './components/layout/Layout';
import SmoothScroll from './components/layout/SmoothScroll';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Founder from './components/sections/Founder';
import Ecosystem from './components/sections/Ecosystem';
import Legal from './components/sections/Legal';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <Layout>
        <Hero />
        <About />
        <Ecosystem />
        <Founder />
        <Legal />
      </Layout>
    </MotionConfig>
  );
}

export default App;
