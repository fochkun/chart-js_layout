import { useState } from 'react';
import { ChartWrapper } from './components/chart-wrapper';
import { type ChartData } from 'chart.js';

function App() {
  const [dataMultiplier, setDataMultiplier] = useState(1);

  const chartData: ChartData<'bar'> = {
    labels: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май'],
    datasets: [
      {
        label: 'Какие-то показатели',
        data: [12 * dataMultiplier, 19 * dataMultiplier, 3 * dataMultiplier, 5 * dataMultiplier, 2 * dataMultiplier],
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: { display: true },
      title: { display: true, text: 'Какие-то значения' },
    },
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>React + Chart.js Wrapper Demo</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        Этот компонент не имеет внутреннего состояния. Он инициализирует Chart.js один раз 
        и обновляет его через <code>chart.update()</code> при изменении пропсов.
      </p>

      <button 
        onClick={() => setDataMultiplier(prev => prev + 1)}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          marginBottom: '2rem',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px'
        }}
      >
        Обновить данные (Multiplier: {dataMultiplier})
      </button>

      <div style={{ width: '600px', height: '400px', border: '1px solid #ddd', borderRadius: '8px', padding: '1rem' }}>
        <ChartWrapper 
          type="bar" 
          data={chartData} 
          options={chartOptions} 
        />
      </div>
    </div>
  );
}

export default App;
