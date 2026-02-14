import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Box, Line } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { Shield, ArrowRight } from 'lucide-react';

const BlockchainNode = ({ position, index }) => {
  const meshRef = useRef();
  const glowRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.3 + index;
    meshRef.current.rotation.y = time * 0.5 + index;
    
    const pulse = Math.sin(time * 2 + index) * 0.5 + 0.5;
    glowRef.current.scale.setScalar(1 + pulse * 0.2);
  });

  return (
    <group position={position}>
      <Box ref={meshRef} args={[0.8, 0.8, 0.8]}>
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </Box>
      <Box ref={glowRef} args={[1, 1, 1]} scale={1.2}>
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.2}
          side={THREE.BackSide}
        />
      </Box>
    </group>
  );
};

const ConnectionLine = ({ start, end }) => {
  const points = [new THREE.Vector3(...start), new THREE.Vector3(...end)];
  
  return (
    <Line
      points={points}
      color="#7c3aed"
      lineWidth={2}
      transparent
      opacity={0.6}
    />
  );
};

const ParticleField = () => {
  const particlesRef = useRef();
  const count = 100;
  
  const positions = React.useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame((state) => {
    particlesRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#00f0ff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
};

const BlockchainScene = () => {
  const nodes = [
    [-3, 2, 0],
    [0, 3, -2],
    [3, 2, 0],
    [-2, -1, 1],
    [2, -1, 1],
  ];

  const connections = [
    [nodes[0], nodes[1]],
    [nodes[1], nodes[2]],
    [nodes[2], nodes[4]],
    [nodes[4], nodes[3]],
    [nodes[3], nodes[0]],
  ];

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00f0ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7c3aed" />
      
      <ParticleField />
      
      {nodes.map((pos, idx) => (
        <BlockchainNode key={idx} position={pos} index={idx} />
      ))}
      
      {connections.map((conn, idx) => (
        <ConnectionLine key={idx} start={conn[0]} end={conn[1]} />
      ))}
      
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 4}
      />
    </>
  );
};

const Hero = () => {
  const scrollToSection = () => {
    const aboutSection = document.getElementById('about');
    aboutSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen overflow-hidden" data-testid="hero-section">
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
          <BlockchainScene />
        </Canvas>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950 z-10" />

      <div className="relative z-20 h-full flex flex-col items-center justify-center px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-center max-w-5xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full glass border border-cyber-cyan/30"
          >
            <Shield className="w-5 h-5 text-cyber-cyan" />
            <span className="text-cyber-cyan text-sm font-mono uppercase tracking-wider">
              Next-Gen Cloud Security
            </span>
          </motion.div>

          <h1 className="font-unbounded text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
            <span className="text-white">Blockchain-Enabled</span>
            <br />
            <span className="text-glow text-cyber-cyan">DDoS Protection</span>
            <br />
            <span className="text-slate-400 text-3xl sm:text-4xl md:text-5xl">for Cloud Infrastructure</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            AI + Blockchain Powered Cloud Security
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button
              onClick={scrollToSection}
              data-testid="cta-button"
              className="group px-8 py-4 bg-cyber-cyan text-black font-bold uppercase tracking-widest rounded-lg hover:bg-cyber-cyan-light shadow-[0_0_20px_-5px_rgba(6,182,212,0.5)] transition-all active:scale-95 flex items-center gap-2"
            >
              Explore Solution
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={scrollToSection}
              data-testid="learn-more-button"
              className="px-8 py-4 border border-slate-700 bg-transparent text-cyber-cyan hover:border-cyber-cyan hover:text-cyber-cyan-light hover:bg-cyber-cyan/5 uppercase tracking-widest rounded-lg transition-all"
            >
              Learn More
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, repeat: Infinity, duration: 2 }}
          className="absolute bottom-10"
        >
          <div className="w-6 h-10 border-2 border-cyber-cyan/50 rounded-full p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-cyber-cyan rounded-full mx-auto"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;