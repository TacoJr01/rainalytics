"use client";
import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function MonthlyChart({ monthly }) {
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Liters',
        data: monthly,
        backgroundColor: (context) => {
          const chart = context.chart;
          const {ctx, chartArea} = chart;
          if (!chartArea) {
            return null;
          }
          return createGradient(ctx, chartArea);
        },
        borderRadius: 4,
        borderSkipped: false,
      },
    ],
  };

  const options = {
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
        padding: 10,
        cornerRadius: 6,
      }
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
          callback: function(value) {
            return value.toLocaleString() + 'L';
          }
        },
      },
    },
  };

  function createGradient(ctx, chartArea) {
    const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
    gradient.addColorStop(0, '#2563eb'); // blue-600
    gradient.addColorStop(0.5, '#c084fc'); // purple-400
    gradient.addColorStop(1, '#f87171'); // red-400
    return gradient;
  }

  return (
    <div className="h-64">
      <Bar data={data} options={options} />
    </div>
  );
}