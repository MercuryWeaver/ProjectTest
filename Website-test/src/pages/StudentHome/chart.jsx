// components/Chart.jsx
import { useRef, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Chart as ReactChart } from 'react-chartjs-2';

// Register Chart.js components once (do this outside the component)
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

/**
 * Reusable Chart component
 * @param {string} type - 'line' | 'bar' | 'pie' | 'doughnut' | 'radar' | 'polarArea'
 * @param {object} data - Chart.js data object
 * @param {object} options - Chart.js options object
 * @param {string} className - optional CSS class
 */
export default function Chart({ type = 'line', data, options = {}, className = '' }) {
  const chartRef = useRef(null);

  // Optional: cleanup on unmount
  useEffect(() => {
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, []);

  const defaultOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: false,
      },
    },
  };

  return (
    <div className={`chart-container ${className}`} style={{ position: 'relative', height: '400px' }}>
      <ReactChart
        ref={chartRef}
        type={type}
        data={data}
        options={{ ...defaultOptions, ...options }}
      />
    </div>
  );
}