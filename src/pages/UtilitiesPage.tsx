import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, ArrowLeftRight, Delete, Equal } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { ClockWidget } from '@/components/widgets/ClockWidget';
import { WeatherWidget } from '@/components/widgets/WeatherWidget';
import { NewsWidget } from '@/components/widgets/NewsWidget';
import { cn } from '@/lib/utils';

const conversions = [
  { from: 'Meters', to: 'Feet', factor: 3.28084 },
  { from: 'Kilometers', to: 'Miles', factor: 0.621371 },
  { from: 'Celsius', to: 'Fahrenheit', factor: 1, offset: (v: number) => v * 9/5 + 32 },
  { from: 'Kilograms', to: 'Pounds', factor: 2.20462 },
  { from: 'Liters', to: 'Gallons', factor: 0.264172 },
];

export function UtilitiesPage() {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [convertValue, setConvertValue] = useState('1');
  const [convertIndex, setConvertIndex] = useState(0);

  const handleNumber = (num: string) => {
    setDisplay(display === '0' ? num : display + num);
  };

  const handleOperator = (op: string) => {
    setPrevValue(parseFloat(display));
    setOperator(op);
    setDisplay('0');
  };

  const handleEquals = () => {
    if (prevValue === null || !operator) return;
    const current = parseFloat(display);
    let result = 0;
    switch (operator) {
      case '+': result = prevValue + current; break;
      case '-': result = prevValue - current; break;
      case '×': result = prevValue * current; break;
      case '÷': result = current !== 0 ? prevValue / current : 0; break;
    }
    setDisplay(String(Math.round(result * 1000000) / 1000000));
    setPrevValue(null);
    setOperator(null);
  };

  const handleClear = () => {
    setDisplay('0');
    setPrevValue(null);
    setOperator(null);
  };

  const conv = conversions[convertIndex];
  const inputVal = parseFloat(convertValue) || 0;
  const converted = conv.offset ? conv.offset(inputVal) : inputVal * conv.factor;

  const calcButtons = [
    '7', '8', '9', '÷',
    '4', '5', '6', '×',
    '1', '2', '3', '-',
    '0', '.', '=', '+',
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Utilities Hub</h1>
        <p className="text-gray-400 text-sm mt-1">Calculator, weather, news, and unit converter</p>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        <GlassCard glow>
          <div className="flex items-center gap-2 mb-4">
            <Calculator className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-semibold text-gray-300">Calculator</h3>
          </div>
          <div className="glass rounded-xl p-4 mb-4 text-right">
            <p className="font-display text-3xl font-bold text-white truncate">{display}</p>
            {operator && <p className="text-xs text-gray-500 mt-1">{prevValue} {operator}</p>}
          </div>
          <div className="grid grid-cols-4 gap-2">
            <button onClick={handleClear} className="col-span-2 py-3 rounded-xl bg-red-500/20 text-red-400 text-sm font-medium hover:bg-red-500/30 transition-all">
              <Delete className="w-4 h-4 mx-auto" />
            </button>
            <button onClick={() => setDisplay(display.slice(0, -1) || '0')} className="py-3 rounded-xl glass text-gray-400 text-sm hover:bg-white/10 transition-all">
              ⌫
            </button>
            <button onClick={() => handleOperator('÷')} className="py-3 rounded-xl bg-cyan-500/20 text-cyan-400 text-sm font-medium hover:bg-cyan-500/30 transition-all">÷</button>
            {calcButtons.slice(4).map((btn) => (
              <button
                key={btn}
                onClick={() => {
                  if (btn === '=') handleEquals();
                  else if (['+', '-', '×', '÷'].includes(btn)) handleOperator(btn);
                  else handleNumber(btn);
                }}
                className={cn(
                  'py-3 rounded-xl text-sm font-medium transition-all',
                  ['+', '-', '×', '÷', '='].includes(btn)
                    ? 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30'
                    : 'glass text-gray-200 hover:bg-white/10',
                )}
              >
                {btn === '=' ? <Equal className="w-4 h-4 mx-auto" /> : btn}
              </button>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <ArrowLeftRight className="w-5 h-5 text-purple-400" />
            <h3 className="text-sm font-semibold text-gray-300">Unit Converter</h3>
          </div>
          <select
            value={convertIndex}
            onChange={(e) => setConvertIndex(Number(e.target.value))}
            className="w-full glass rounded-xl px-4 py-2.5 text-sm text-gray-200 mb-4 focus:outline-none"
          >
            {conversions.map((c, i) => (
              <option key={i} value={i}>{c.from} → {c.to}</option>
            ))}
          </select>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-500">{conv.from}</label>
              <input
                type="number"
                value={convertValue}
                onChange={(e) => setConvertValue(e.target.value)}
                className="w-full glass rounded-xl px-4 py-2.5 text-sm text-gray-200 mt-1 focus:outline-none focus:border-cyan-500/30"
              />
            </div>
            <div className="flex justify-center">
              <ArrowLeftRight className="w-4 h-4 text-gray-500" />
            </div>
            <div>
              <label className="text-xs text-gray-500">{conv.to}</label>
              <motion.div
                key={converted}
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className="glass rounded-xl px-4 py-2.5 text-sm text-cyan-400 font-display font-bold mt-1"
              >
                {converted.toFixed(4)}
              </motion.div>
            </div>
          </div>
        </GlassCard>

        <ClockWidget />
        <WeatherWidget />
      </div>

      <NewsWidget />
    </div>
  );
}
