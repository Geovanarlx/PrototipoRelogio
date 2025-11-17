import { useEffect, useState, useRef, useCallback } from 'react';

export interface NoiseEvent {
  timestamp: number;
  level: number;
  intensity: 'low' | 'medium' | 'high';
}

export function useNoiseDetection(sensitivity: number = 50, batterySaverMode: boolean = false) {
  const [isListening, setIsListening] = useState(false);
  const [noiseLevel, setNoiseLevel] = useState(0);
  const [isNoiseDetected, setIsNoiseDetected] = useState(false);
  const [noiseHistory, setNoiseHistory] = useState<NoiseEvent[]>([]);
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);

  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const microphoneRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  
  const isNoiseDetectedRef = useRef(false);
  const lastEventTimeRef = useRef(0);
  const sensitivityRef = useRef(sensitivity);
  const batterySaverRef = useRef(batterySaverMode);

  useEffect(() => {
    sensitivityRef.current = sensitivity;
  }, [sensitivity]);

  useEffect(() => {
    batterySaverRef.current = batterySaverMode;
  }, [batterySaverMode]);

  const getIntensity = (level: number): 'low' | 'medium' | 'high' => {
    if (level < 33) return 'low';
    if (level < 66) return 'medium';
    return 'high';
  };

  const analyzeAudioLoop = useCallback(() => {
    if (!analyserRef.current) {
      animationFrameRef.current = null;
      return;
    }

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);

    const average = dataArray.reduce((sum, value) => sum + value, 0) / dataArray.length;
    const normalizedLevel = (average / 255) * 100;

    setNoiseLevel(normalizedLevel);

    const threshold = 100 - sensitivityRef.current;
    const detected = normalizedLevel > threshold;
    const currentDetectedState = isNoiseDetectedRef.current;
    const now = Date.now();
    const cooldown = batterySaverRef.current ? 1000 : 500;
    
    if (detected && !currentDetectedState && (now - lastEventTimeRef.current) > cooldown) {
      const event: NoiseEvent = {
        timestamp: now,
        level: normalizedLevel,
        intensity: getIntensity(normalizedLevel)
      };
      
      lastEventTimeRef.current = now;
      isNoiseDetectedRef.current = true;
      setNoiseHistory(prev => [...prev.slice(-19), event]);
      setIsNoiseDetected(true);
    } else if (!detected && currentDetectedState) {
      isNoiseDetectedRef.current = false;
      setIsNoiseDetected(false);
    }

    animationFrameRef.current = requestAnimationFrame(analyzeAudioLoop);
  }, []);

  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const audioContext = new AudioContext();
      audioContextRef.current = audioContext;

      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.8;
      analyserRef.current = analyser;

      const microphone = audioContext.createMediaStreamSource(stream);
      microphoneRef.current = microphone;

      microphone.connect(analyser);

      setPermissionGranted(true);
      setIsListening(true);
      
      isNoiseDetectedRef.current = false;
      lastEventTimeRef.current = 0;
      
      animationFrameRef.current = requestAnimationFrame(analyzeAudioLoop);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      setPermissionGranted(false);
    }
  };

  const stopListening = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    if (microphoneRef.current) {
      microphoneRef.current.disconnect();
      microphoneRef.current = null;
    }

    if (analyserRef.current) {
      analyserRef.current = null;
    }

    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    setIsListening(false);
    setNoiseLevel(0);
    setIsNoiseDetected(false);
  };

  const clearHistory = () => {
    setNoiseHistory([]);
  };

  useEffect(() => {
    return () => {
      stopListening();
    };
  }, []);

  return {
    isListening,
    noiseLevel,
    isNoiseDetected,
    noiseHistory,
    permissionGranted,
    startListening,
    stopListening,
    clearHistory
  };
}
