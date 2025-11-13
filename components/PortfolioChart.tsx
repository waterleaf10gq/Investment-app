import React from 'react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Brush } from 'recharts';
import type { ChartDataPoint } from '../types';

interface PortfolioChartProps {
  data: ChartDataPoint[];
  positive: boolean;
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-neutral-800 text-white p-2 rounded-md shadow-lg">
          <p className="font-bold font-mono text-sm">${payload[0].value.toLocaleString('en-US', {minimumFractionDigits: 2})}</p>
          <p className="text-xs text-neutral-400">{label}</p>
        </div>
      );
    }
  
    return null;
  };

export const PortfolioChart: React.FC<PortfolioChartProps> = ({ data, positive }) => {
    const color = positive ? '#00B96B' : '#FF4D4F';

  return (
    <div style={{ width: '100%', height: 250 }}>
      <ResponsiveContainer>
        <AreaChart
          data={data}
          margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
        >
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.2}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="name" tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis hide={true} domain={['dataMin - 1000', 'dataMax + 1000']}/>
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#6B7280', strokeDasharray: '3 3' }} />
          <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2} fillOpacity={1} fill="url(#chartGradient)" />
          <Brush dataKey="name" height={25} stroke={color} fill="#F3F4F6" tickFormatter={() => ''}>
            <AreaChart>
                <Area dataKey="value" fill={color} stroke={color} fillOpacity={0.3} />
            </AreaChart>
          </Brush>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};