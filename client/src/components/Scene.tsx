import { WatchFace } from './WatchFace';
import { NoiseIndicator } from './NoiseIndicator';
import { NoiseLevelVisualizer } from './NoiseLevelVisualizer';
import { OrbitControls } from '@react-three/drei';
import type { AlertType } from '@/App';

interface SceneProps {
  theme: 'light' | 'dark';
  isNoiseDetected: boolean;
  noiseLevel: number;
  alertType: AlertType;
  vibrationEnabled: boolean;
}

export function Scene({ theme, isNoiseDetected, noiseLevel, alertType, vibrationEnabled }: SceneProps) {
  return (
    <>
      <color attach="background" args={[theme === 'dark' ? '#0a0a0a' : '#e8e8e8']} />
      
      <ambientLight intensity={theme === 'dark' ? 0.3 : 0.5} />
      <directionalLight 
        position={[5, 5, 5]} 
        intensity={theme === 'dark' ? 0.5 : 0.8}
        castShadow
      />
      <pointLight 
        position={[0, 2, 2]} 
        intensity={theme === 'dark' ? 0.3 : 0.5}
        color={theme === 'dark' ? '#ffffff' : '#ffeeaa'}
      />

      <WatchFace theme={theme} />
      <NoiseIndicator 
        isDetected={isNoiseDetected} 
        level={noiseLevel} 
        theme={theme}
        alertType={alertType}
        vibrationEnabled={vibrationEnabled}
      />
      <NoiseLevelVisualizer 
        level={noiseLevel} 
        isDetected={isNoiseDetected} 
        theme={theme} 
      />

      <OrbitControls 
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.5}
      />
    </>
  );
}
