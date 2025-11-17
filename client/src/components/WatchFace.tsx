import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface WatchFaceProps {
  theme: 'light' | 'dark';
}

export function WatchFace({ theme }: WatchFaceProps) {
  const timeRef = useRef<any>();
  const dateRef = useRef<any>();
  const secondsBarRef = useRef<THREE.Mesh>(null);

  const colors = useMemo(() => ({
    background: theme === 'dark' ? '#1a1a1a' : '#f0f0f0',
    text: theme === 'dark' ? '#ffffff' : '#000000',
    accent: theme === 'dark' ? '#00ff88' : '#0088ff',
    border: theme === 'dark' ? '#333333' : '#cccccc'
  }), [theme]);

  useFrame(() => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = now.getSeconds();
    
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();

    if (timeRef.current) {
      timeRef.current.text = `${hours}:${minutes}`;
    }

    if (dateRef.current) {
      dateRef.current.text = `${day}/${month}/${year}`;
    }

    if (secondsBarRef.current) {
      const scale = seconds / 60;
      secondsBarRef.current.scale.x = scale;
    }
  });

  return (
    <group>
      <RoundedBox args={[4, 5, 0.3]} radius={0.3} smoothness={4} position={[0, 0, -0.2]}>
        <meshStandardMaterial color={colors.background} />
      </RoundedBox>

      <RoundedBox args={[4.1, 5.1, 0.25]} radius={0.3} smoothness={4} position={[0, 0, -0.3]}>
        <meshStandardMaterial color={colors.border} />
      </RoundedBox>

      <Text
        ref={timeRef}
        position={[0, 0.5, 0]}
        fontSize={0.8}
        color={colors.text}
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter.json"
      >
        00:00
      </Text>

      <Text
        ref={dateRef}
        position={[0, -0.5, 0]}
        fontSize={0.3}
        color={colors.text}
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter.json"
      >
        01/01/2025
      </Text>

      <group position={[0, -1.2, 0]}>
        <mesh position={[0, 0, -0.05]}>
          <planeGeometry args={[3.5, 0.15]} />
          <meshBasicMaterial color={colors.border} />
        </mesh>
        <mesh ref={secondsBarRef} position={[-1.75, 0, 0]}>
          <planeGeometry args={[3.5, 0.15]} />
          <meshBasicMaterial color={colors.accent} />
        </mesh>
      </group>
    </group>
  );
}
