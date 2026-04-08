import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ─── Particle Field (Ambient Dust) ─────────────────────────────────────────────
const ParticleField: React.FC = () => {
  const points = useRef<THREE.Points>(null);
  const COUNT = 1500;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const yellow = new THREE.Color('#EFFF00');
    const white  = new THREE.Color('#ffffff');

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      pos[i3]     = (Math.random() - 0.5) * 60;
      pos[i3 + 1] = Math.random() * 20; // Stay above ground
      pos[i3 + 2] = (Math.random() - 0.5) * 100;

      const c = Math.random() > 0.8 ? yellow : white;
      col[i3]     = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  useFrame(({ clock }) => {
    if (!points.current) return;
    points.current.position.z += 0.05; // Gentle drift
    if (points.current.position.z > 20) points.current.position.z = -20;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};

// ─── Scrolling Road ────────────────────────────────────────────────────────────
const ScrollingRoad: React.FC = () => {
  const roadRef = useRef<THREE.Group>(null);
  const markersRef = useRef<THREE.Group>(null);
  const SPEED_BASE = 0.4;
  const [scrollVelocity, setScrollVelocity] = React.useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrollVelocity(prev => Math.min(prev + 0.5, 10)); // Boost speed on scroll
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((_, delta) => {
    if (!markersRef.current) return;
    
    // Decelerate boost
    setScrollVelocity(v => v * 0.95);
    const currentSpeed = (SPEED_BASE + scrollVelocity) * delta * 60;

    markersRef.current.children.forEach((marker) => {
      marker.position.z += currentSpeed;
      // Loop markers
      if (marker.position.z > 10) {
        marker.position.z = -50;
      }
    });

    if (roadRef.current) {
      roadRef.current.position.z = (roadRef.current.position.z + currentSpeed * 0.2) % 10;
    }
  });

  const markers = useMemo(() => {
    const list = [];
    for (let i = 0; i < 15; i++) {
      list.push(i * -4); // Space markers out
    }
    return list;
  }, []);

  return (
    <group position={[0, -1.2, 0]}>
      {/* Asphalt Base */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -20]}>
        <planeGeometry args={[12, 100]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.8} />
      </mesh>

      {/* Road Lines */}
      <group ref={markersRef}>
        {markers.map((z, i) => (
          <mesh key={i} position={[0, 0.01, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.2, 2]} />
            <meshStandardMaterial 
              color="#EFFF00" 
              emissive="#EFFF00" 
              emissiveIntensity={4} 
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>

      {/* Side Lines */}
      <mesh position={[-5.8, 0.01, -20]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.1, 100]} />
        <meshStandardMaterial color="#ffffff" opacity={0.3} transparent />
      </mesh>
      <mesh position={[5.8, 0.01, -20]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.1, 100]} />
        <meshStandardMaterial color="#ffffff" opacity={0.3} transparent />
      </mesh>
    </group>
  );
};

// ─── Street Lights ────────────────────────────────────────────────────────────
const StreetLights: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  const lights = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: i % 2 === 0 ? -7 : 7,
      z: i * -15,
    }));
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.children.forEach((light) => {
      light.position.z += 0.4;
      if (light.position.z > 15) light.position.z = -75;
    });
  });

  return (
    <group ref={groupRef}>
      {lights.map((l) => (
        <group key={l.id} position={[l.x, -1.2, l.z]}>
          {/* Post */}
          <mesh position={[0, 4, 0]}>
            <cylinderGeometry args={[0.05, 0.1, 8]} />
            <meshStandardMaterial color="#222" />
          </mesh>
          {/* Arm */}
          <mesh position={[l.x > 0 ? -1 : 1, 8, 0]} rotation={[0, 0, l.x > 0 ? Math.PI/2 : -Math.PI/2]}>
            <cylinderGeometry args={[0.03, 0.03, 2]} />
            <meshStandardMaterial color="#222" />
          </mesh>
          {/* Light Source */}
          <mesh position={[l.x > 0 ? -2 : 2, 7.8, 0]}>
            <sphereGeometry args={[0.2]} />
            <meshStandardMaterial 
              color="#EFFF00" 
              emissive="#EFFF00" 
              emissiveIntensity={8} 
              toneMapped={false}
            />
            <pointLight distance={15} intensity={5} color="#EFFF00" />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// ─── Scroll Camera Controller ──────────────────────────────────────────────────
const CameraController: React.FC = () => {
  const { camera } = useThree();

  useEffect(() => {
    // Lower Camera POV
    camera.position.set(0, 0.8, 10);
    camera.lookAt(0, 1, -10);

    const cam = { z: 10, y: 0.8, pitch: 1 };

    const tween = gsap.to(cam, {
      z: 6,
      y: 0.5,
      pitch: 1.2,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5,
      },
      onUpdate: () => {
        camera.position.set(0, cam.y, cam.z);
        camera.lookAt(0, cam.pitch, -10);
      },
    });

    return () => { tween.kill(); };
  }, [camera]);

  return null;
};

// ─── Main Scene ────────────────────────────────────────────────────────────────
const CinematicScene: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <fog attach="fog" args={['#050505', 10, 60]} />

        <PerspectiveCamera makeDefault fov={55} near={0.1} far={200} />
        <CameraController />

        {/* Lighting */}
        <ambientLight intensity={0.2} />
        <spotLight position={[0, 10, 0]} intensity={2} color="#EFFF00" />
        
        {/* Scene elements */}
        <ParticleField />
        <ScrollingRoad />
        <StreetLights />

        {/* Post-processing */}
        <EffectComposer>
          <Bloom
            luminanceThreshold={0.5}
            luminanceSmoothing={1.2}
            intensity={2}
            blendFunction={BlendFunction.SCREEN}
          />
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={new THREE.Vector2(0.0008, 0.0008)}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default CinematicScene;
