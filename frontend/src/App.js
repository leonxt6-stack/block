import React, { Suspense, lazy } from 'react';
import './App.css';
import LoadingScreen from './components/LoadingScreen';

const Hero = lazy(() => import('./components/Hero'));
const About = lazy(() => import('./components/About'));
const Architecture = lazy(() => import('./components/Architecture'));
const Features = lazy(() => import('./components/Features'));
const TechStack = lazy(() => import('./components/TechStack'));
const Workflow = lazy(() => import('./components/Workflow'));
const Dashboard = lazy(() => import('./components/Dashboard'));
const Contact = lazy(() => import('./components/Contact'));

function App() {
  return (
    <div className="App">
      <Suspense fallback={<LoadingScreen />}>
        <Hero />
        <About />
        <Architecture />
        <Features />
        <TechStack />
        <Workflow />
        <Dashboard />
        <Contact />
      </Suspense>
    </div>
  );
}

export default App;