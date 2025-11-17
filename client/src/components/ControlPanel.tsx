import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Mic, MicOff, Moon, Sun, Trash2, Zap, Vibrate, Battery } from 'lucide-react';
import { NoiseEvent } from '@/hooks/useNoiseDetection';
import type { AlertType } from '@/App';

interface ControlPanelProps {
  isListening: boolean;
  sensitivity: number;
  theme: 'light' | 'dark';
  noiseHistory: NoiseEvent[];
  permissionGranted: boolean | null;
  alertType: AlertType;
  vibrationEnabled: boolean;
  batterySaverMode: boolean;
  onStartListening: () => void;
  onStopListening: () => void;
  onSensitivityChange: (value: number) => void;
  onThemeToggle: () => void;
  onClearHistory: () => void;
  onAlertTypeChange: (type: AlertType) => void;
  onVibrationToggle: () => void;
  onBatterySaverToggle: () => void;
}

export function ControlPanel({
  isListening,
  sensitivity,
  theme,
  noiseHistory,
  permissionGranted,
  alertType,
  vibrationEnabled,
  batterySaverMode,
  onStartListening,
  onStopListening,
  onSensitivityChange,
  onThemeToggle,
  onClearHistory,
  onAlertTypeChange,
  onVibrationToggle,
  onBatterySaverToggle
}: ControlPanelProps) {
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  const getIntensityColor = (intensity: string) => {
    switch (intensity) {
      case 'low': return 'text-green-500';
      case 'medium': return 'text-yellow-500';
      case 'high': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getIntensityLabel = (intensity: string) => {
    switch (intensity) {
      case 'low': return 'Baixo';
      case 'medium': return 'Médio';
      case 'high': return 'Alto';
      default: return '';
    }
  };

  return (
    <div className="absolute top-4 right-4 w-80 space-y-4 z-10">
      <Card className={theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white'}>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Controles</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={onThemeToggle}
              className="h-8 w-8"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {permissionGranted === false && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-md">
              <p className="text-sm text-red-600 dark:text-red-400">
                Permissão de microfone negada. Por favor, habilite o acesso ao microfone nas configurações do navegador.
              </p>
            </div>
          )}

          <div className="flex items-center justify-between">
            <Label htmlFor="listening">Detecção de Ruído</Label>
            <Button
              id="listening"
              variant={isListening ? 'destructive' : 'default'}
              size="sm"
              onClick={isListening ? onStopListening : onStartListening}
              className="w-32"
            >
              {isListening ? (
                <>
                  <MicOff className="h-4 w-4 mr-2" />
                  Parar
                </>
              ) : (
                <>
                  <Mic className="h-4 w-4 mr-2" />
                  Iniciar
                </>
              )}
            </Button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="sensitivity">Sensibilidade</Label>
              <span className="text-sm font-mono">{sensitivity}%</span>
            </div>
            <Slider
              id="sensitivity"
              min={10}
              max={90}
              step={5}
              value={[sensitivity]}
              onValueChange={(value) => onSensitivityChange(value[0])}
              className="w-full"
            />
            <p className="text-xs text-muted-foreground">
              Ajuste a sensibilidade da detecção de ruído
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="alert-type">Tipo de Alerta Visual</Label>
            <Select value={alertType} onValueChange={onAlertTypeChange}>
              <SelectTrigger id="alert-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pulse">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4" />
                    Pulso
                  </div>
                </SelectItem>
                <SelectItem value="flash">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4" />
                    Flash
                  </div>
                </SelectItem>
                <SelectItem value="wave">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4" />
                    Onda
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Vibrate className="h-4 w-4" />
              <Label htmlFor="vibration">Vibração</Label>
            </div>
            <Switch
              id="vibration"
              checked={vibrationEnabled}
              onCheckedChange={onVibrationToggle}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Battery className="h-4 w-4" />
              <Label htmlFor="battery-saver">Economia de Bateria</Label>
            </div>
            <Switch
              id="battery-saver"
              checked={batterySaverMode}
              onCheckedChange={onBatterySaverToggle}
            />
          </div>
        </CardContent>
      </Card>

      <Card className={theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white'}>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Histórico de Ruídos</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClearHistory}
              className="h-8 w-8"
              disabled={noiseHistory.length === 0}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-64">
            {noiseHistory.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                Nenhum ruído detectado ainda
              </p>
            ) : (
              <div className="space-y-2">
                {[...noiseHistory].reverse().map((event, index) => (
                  <div
                    key={`${event.timestamp}-${index}`}
                    className={`p-3 rounded-md border ${
                      theme === 'dark' 
                        ? 'bg-gray-800 border-gray-700' 
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono">
                        {formatTime(event.timestamp)}
                      </span>
                      <span className={`text-xs font-semibold ${getIntensityColor(event.intensity)}`}>
                        {getIntensityLabel(event.intensity)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all ${
                            event.intensity === 'low' 
                              ? 'bg-green-500' 
                              : event.intensity === 'medium' 
                              ? 'bg-yellow-500' 
                              : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.min(100, event.level)}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {Math.round(event.level)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
