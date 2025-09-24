import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', consumption: 1200 },
  { month: 'Feb', consumption: 1100 },
  { month: 'Mar', consumption: 1300 },
  { month: 'Apr', consumption: 1000 },
  { month: 'Mei', consumption: 950 },
  { month: 'Jun', consumption: 1050 },
  { month: 'Jul', consumption: 1150 },
  { month: 'Aug', consumption: 1250 },
  { month: 'Sep', consumption: 1100 },
  { month: 'Okt', consumption: 1200 },
  { month: 'Nov', consumption: 1350 },
  { month: 'Dec', consumption: 1400 }
];

export function EnergyConsumptionChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="month" 
            tick={{ fontSize: 12 }}
            tickLine={{ stroke: '#d1d5db' }}
          />
          <YAxis 
            tick={{ fontSize: 12 }}
            tickLine={{ stroke: '#d1d5db' }}
            label={{ value: 'kWh', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              fontSize: '14px'
            }}
            labelStyle={{ color: '#374151' }}
          />
          <Line 
            type="monotone" 
            dataKey="consumption" 
            stroke="#00a8b6" 
            strokeWidth={3}
            dot={{ fill: '#00a8b6', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#00a8b6', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}