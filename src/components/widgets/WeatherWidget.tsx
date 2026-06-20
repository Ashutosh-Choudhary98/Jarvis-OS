import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cloud, CloudRain, Sun, CloudSun, Wind, Droplets, Loader2 } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';

interface WeatherData {
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  city: string;
  code: number;
}

const weatherIcons: Record<number, typeof Sun> = {
  0: Sun,
  1: CloudSun,
  2: CloudSun,
  3: Cloud,
  61: CloudRain,
  63: CloudRain,
  80: CloudRain,
};

export function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const pos = await new Promise<GeolocationPosition>((resolve, reject) =>
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 }),
        ).catch(() => null);

        const lat = pos?.coords.latitude ?? 37.7749;
        const lon = pos?.coords.longitude ?? -122.4194;

        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`,
        );
        const data = await res.json();
        const current = data.current;

        const geoRes = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
        ).catch(() => null);
        const geoData = geoRes ? await geoRes.json() : null;
        const city = geoData?.address?.city || geoData?.address?.town || 'San Francisco';

        const descriptions: Record<number, string> = {
          0: 'Clear Sky',
          1: 'Mainly Clear',
          2: 'Partly Cloudy',
          3: 'Overcast',
          61: 'Light Rain',
          63: 'Moderate Rain',
          80: 'Rain Showers',
        };

        setWeather({
          temp: Math.round(current.temperature_2m),
          feelsLike: Math.round(current.apparent_temperature),
          humidity: current.relative_humidity_2m,
          windSpeed: Math.round(current.wind_speed_10m),
          description: descriptions[current.weather_code] || 'Clear',
          city,
          code: current.weather_code,
        });
      } catch {
        setWeather({
          temp: 22,
          feelsLike: 24,
          humidity: 65,
          windSpeed: 12,
          description: 'Partly Cloudy',
          city: 'Demo City',
          code: 2,
        });
      } finally {
        setLoading(false);
      }
    }
    fetchWeather();
  }, []);

  const Icon = weather ? weatherIcons[weather.code] || CloudSun : CloudSun;

  return (
    <GlassCard hover className="h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-300">Weather</h3>
        {loading && <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />}
      </div>
      {weather && (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
              <Icon className="w-7 h-7 text-cyan-400" />
            </div>
            <div>
              <motion.p
                className="text-3xl font-display font-bold text-white"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {weather.temp}°C
              </motion.p>
              <p className="text-xs text-gray-400">{weather.city}</p>
            </div>
          </div>
          <p className="text-sm text-gray-300">{weather.description}</p>
          <div className="grid grid-cols-3 gap-2">
            <div className="text-center p-2 rounded-lg bg-white/5">
              <Droplets className="w-3.5 h-3.5 text-cyan-400 mx-auto mb-1" />
              <p className="text-xs text-gray-400">{weather.humidity}%</p>
            </div>
            <div className="text-center p-2 rounded-lg bg-white/5">
              <Wind className="w-3.5 h-3.5 text-purple-400 mx-auto mb-1" />
              <p className="text-xs text-gray-400">{weather.windSpeed} km/h</p>
            </div>
            <div className="text-center p-2 rounded-lg bg-white/5">
              <Sun className="w-3.5 h-3.5 text-amber-400 mx-auto mb-1" />
              <p className="text-xs text-gray-400">{weather.feelsLike}° feel</p>
            </div>
          </div>
        </div>
      )}
    </GlassCard>
  );
}
