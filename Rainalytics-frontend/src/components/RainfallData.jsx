import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const RainfallData = ({ rainfallData, annualRainfall }) => {
  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Rainfall (mm)',
        data: rainfallData,
        backgroundColor: 'rgba(59, 130, 246, 0.6)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(30, 41, 59, 0.9)',
        titleColor: '#dbeafe',
        bodyColor: '#dbeafe',
        borderColor: 'rgba(96, 165, 250, 0.3)',
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#bfdbfe',
        },
      },
      y: {
        grid: {
          color: 'rgba(96, 165, 250, 0.1)',
        },
        ticks: {
          color: '#bfdbfe',
        },
      },
    },
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white">Rainfall Data</h3>
      
      <div className="bg-blue-900/30 p-4 rounded-lg backdrop-blur-sm">
        <div className="mb-4">
          <h4 className="text-blue-200 font-medium">Annual Rainfall</h4>
          <p className="text-2xl font-bold text-white">{annualRainfall} mm</p>
        </div>
        
        <div className="h-64">
          <Bar data={chartData} options={chartOptions} />
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="bg-blue-800/20 p-3 rounded-lg">
            <p className="text-sm text-blue-200">Wettest Month</p>
            <p className="text-white font-semibold">July (180mm)</p>
          </div>
          <div className="bg-blue-800/20 p-3 rounded-lg">
            <p className="text-sm text-blue-200">Driest Month</p>
            <p className="text-white font-semibold">December (20mm)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RainfallData;