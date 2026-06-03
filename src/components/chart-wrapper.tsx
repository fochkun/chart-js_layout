import React, { useLayoutEffect, useRef, memo } from 'react';
import { Chart, type ChartConfiguration } from 'chart.js/auto';
import { type ChartWrapperProps } from '../types';

export const ChartWrapper = memo(function ChartWrapper({ 
  data, 
  options, 
  type = 'bar' 
}: ChartWrapperProps) {
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const chartInstanceRef = useRef<Chart | null>(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const config: ChartConfiguration = {
      type,
      data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        ...options,
      },
    };

    chartInstanceRef.current = new Chart(canvas, config);

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    const chart = chartInstanceRef.current;
    if (!chart) return;

    chart.data = data;
    if (options) {
      chart.options = { ...chart.options, ...options };
    }
    
    chart.update();
  }, [data, options]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <canvas ref={canvasRef} />
    </div>
  );
});