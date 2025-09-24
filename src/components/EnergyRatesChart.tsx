import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { month: 'Jan', elektriciteit: 0.21, gas: 0.78 },
  { month: 'Feb', elektriciteit: 0.22, gas: 0.82 },
  { month: 'Mar', elektriciteit: 0.20, gas: 0.75 },
  { month: 'Apr', elektriciteit: 0.19, gas: 0.73 },
  { month: 'Mei', elektriciteit: 0.18, gas: 0.71 },
  { month: 'Jun', elektriciteit: 0.17, gas: 0.69 },
  { month: 'Jul', elektriciteit: 0.18, gas: 0.72 },
  { month: 'Aug', elektriciteit: 0.19, gas: 0.74 },
  { month: 'Sep', elektriciteit: 0.21, gas: 0.78 },
  { month: 'Okt', elektriciteit: 0.22, gas: 0.81 },
  { month: 'Nov', elektriciteit: 0.23, gas: 0.85 },
  { month: 'Dec', elektriciteit: 0.23, gas: 0.85 }
];

export function EnergyRatesChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="month" 
            tick={{ fontSize: 12 }}
            tickLine={{ stroke: '#d1d5db' }}
          />
          <YAxis 
            tick={{ fontSize: 12 }}
            tickLine={{ stroke: '#d1d5db' }}
            label={{ value: '€', angle: -90, position: 'insideLeft' }}
            domain={[0, 1]}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              fontSize: '14px'
            }}
            labelStyle={{ color: '#374151' }}
            formatter={(value: number, name: string) => [
              `€${value.toFixed(2)}`, 
              name === 'elektriciteit' ? 'Elektriciteit (per kWh)' : 'Gas (per m³)'
            ]}
          />
          <Legend 
            formatter={(value: string) => 
              value === 'elektriciteit' ? 'Elektriciteit' : 'Gas'
            }
          />
          <Area
            type="monotone"
            dataKey="elektriciteit"
            stackId="1"
            stroke="#00a8b6"
            fill="#00a8b6"
            fillOpacity={0.6}
          />
          <Area
            type="monotone"
            dataKey="gas"
            stackId="2"
            stroke="#f97316"
            fill="#f97316"
            fillOpacity={0.6}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}