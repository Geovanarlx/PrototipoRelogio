import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import "@fontsource/inter";
import { useNoiseDetection } from "@/hooks/useNoiseDetection";
import { Scene } from "@/components/Scene";
import { ControlPanel } from "@/components/ControlPanel";

function App() {
  const [sensitivity, setSensitivity] = useState(50);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  const {
    isListening,
    noiseLevel,
    isNoiseDetected,
    noiseHistory,
    permissionGranted,
    startListening,
    stopListening,
    clearHistory
  } = useNoiseDetection(sensitivity);

  const handleThemeToggle = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div 
      className={theme === 'dark' ? 'dark' : ''}
      style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}
    >
      <Canvas
        camera={{
          position: [0, 0, 8],
          fov: 45,
          near: 0.1,
          far: 1000
        }}
        gl={{
          antialias: true,
          powerPreference: "default"
        }}
      >
        <Suspense fallback={null}>
          <Scene 
            theme={theme}
            isNoiseDetected={isNoiseDetected}
            noiseLevel={noiseLevel}
          />
        </Suspense>
      </Canvas>

      <ControlPanel
        isListening={isListening}
        sensitivity={sensitivity}
        theme={theme}
        noiseHistory={noiseHistory}
        permissionGranted={permissionGranted}
        onStartListening={startListening}
        onStopListening={stopListening}
        onSensitivityChange={setSensitivity}
        onThemeToggle={handleThemeToggle}
        onClearHistory={clearHistory}
      />
    </div>
  );
}

export default App;
