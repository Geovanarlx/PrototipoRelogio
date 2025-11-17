import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

interface NoiseIndicatorProps {
  isDetected: boolean;
  level: number;
  theme: 'light' | 'dark';
}

export function NoiseIndicator({ isDetected, level, theme }: NoiseIndicatorProps) {
  const indicatorRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const pulseRef = useRef(0);

  const intensity = useMemo(() => {
    if (level < 33) return 'low';
    if (level < 66) return 'medium';
    return 'high';
  }, [level]);

  const colors = useMemo(() => ({
    low: '#00ff88',
    medium: '#ffaa00',
    high: '#ff3366',
    inactive: theme === 'dark' ? '#333333' : '#cccccc'
  }), [theme]);

  useFrame((state, delta) => {
    if (isDetected) {
      pulseRef.current += delta * 5;
      const pulse = Math.sin(pulseRef.current) * 0.5 + 0.5;
      
      if (indicatorRef.current) {
        const scale = 1 + pulse * 0.3;
        indicatorRef.current.scale.set(scale, scale, scale);
      }

      if (glowRef.current) {
        const glowScale = 1.5 + pulse * 0.5;
        glowRef.current.scale.set(glowScale, glowScale, 1);
        (glowRef.current.material as THREE.MeshBasicMaterial).opacity = 0.3 + pulse * 0.3;
      }
    } else {
      if (indicatorRef.current) {
        indicatorRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
      }
      if (glowRef.current) {
        (glowRef.current.material as THREE.MeshBasicMaterial).opacity *= 0.95;
      }
    }
  });

  const activeColor = isDetected ? colors[intensity] : colors.inactive;

  return (
    <group position={[0, 1.8, 0]}>
      <mesh ref={glowRef} position={[0, 0, -0.05]}>
        <circleGeometry args={[0.5, 32]} />
        <meshBasicMaterial 
          color={activeColor} 
          transparent 
          opacity={0} 
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={indicatorRef}>
        <circleGeometry args={[0.3, 32]} />
        <meshStandardMaterial 
          color={activeColor}
          emissive={isDetected ? activeColor : '#000000'}
          emissiveIntensity={isDetected ? 0.8 : 0}
        />
      </mesh>

      <Text
        position={[0, -0.6, 0]}
        fontSize={0.2}
        color={theme === 'dark' ? '#ffffff' : '#000000'}
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter.json"
      >
        {isDetected ? `RUÍDO ${intensity.toUpperCase()}` : 'SILÊNCIO'}
      </Text>
    </group>
  );
}
