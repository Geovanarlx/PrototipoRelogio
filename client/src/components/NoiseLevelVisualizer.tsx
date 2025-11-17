import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface NoiseLevelVisualizerProps {
  level: number;
  isDetected: boolean;
  theme: 'light' | 'dark';
}

export function NoiseLevelVisualizer({ level, isDetected, theme }: NoiseLevelVisualizerProps) {
  const barsRef = useRef<THREE.Group>(null);
  const targetHeights = useRef<number[]>(new Array(12).fill(0));

  useFrame((state, delta) => {
    if (!barsRef.current) return;

    const normalizedLevel = level / 100;
    
    targetHeights.current = targetHeights.current.map((_, index) => {
      const barIntensity = Math.max(0, normalizedLevel - (index * 0.08));
      return barIntensity * 2;
    });

    barsRef.current.children.forEach((child, index) => {
      if (child instanceof THREE.Mesh) {
        const targetHeight = targetHeights.current[index];
        const currentScale = child.scale.y;
        child.scale.y = THREE.MathUtils.lerp(currentScale, targetHeight, delta * 8);
      }
    });
  });

  const getBarColor = (index: number) => {
    const ratio = index / 12;
    if (ratio < 0.33) return isDetected ? '#00ff88' : (theme === 'dark' ? '#1a4d3a' : '#c0e0d0');
    if (ratio < 0.66) return isDetected ? '#ffaa00' : (theme === 'dark' ? '#4d3a1a' : '#e0d0c0');
    return isDetected ? '#ff3366' : (theme === 'dark' ? '#4d1a2a' : '#e0c0d0');
  };

  return (
    <group ref={barsRef} position={[0, -1.8, 0]}>
      {Array.from({ length: 12 }).map((_, index) => (
        <mesh key={index} position={[(index - 5.5) * 0.25, 0, 0]}>
          <boxGeometry args={[0.15, 1, 0.15]} />
          <meshStandardMaterial 
            color={getBarColor(index)}
            emissive={isDetected ? getBarColor(index) : '#000000'}
            emissiveIntensity={isDetected ? 0.3 : 0}
          />
        </mesh>
      ))}
    </group>
  );
}
