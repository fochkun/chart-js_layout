import { type ChartConfiguration } from 'chart.js';

export interface ChartWrapperProps {
  data: ChartConfiguration['data'];
  options?: ChartConfiguration['options'];
  type?: ChartConfiguration['type'];
}