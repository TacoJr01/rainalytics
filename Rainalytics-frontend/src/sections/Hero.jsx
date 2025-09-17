"use client";

import { useState, useEffect } from 'react';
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

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Hero = () => {
  const [isCalculating, setIsCalculating] = useState(false);
  
  useEffect(() => {
    // Animation effect for the main CTA
    setTimeout(() => {
      setIsCalculating(true);
    }, 1500);
    
    setIsCalculating(false);
  }, []);

  // Chart data and options
  const chartData = {
    labels: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
    datasets: [
      {
        label: 'Harvest Potential',
        data: [30, 27, 34, 50, 60, 87, 80, 70, 65, 45, 55, 35],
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

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Monthly Harvest Potential',
        color: '#dbeafe',
        font: {
          size: 14,
          weight: 'bold',
        },
      },
      tooltip: {
        backgroundColor: 'rgba(30, 41, 59, 0.8)',
        titleColor: '#dbeafe',
        bodyColor: '#dbeafe',
        borderColor: 'rgba(96, 165, 250, 0.3)',
        borderWidth: 1,
        padding: 10,
        cornerRadius: 6,
        callbacks: {
          label: function(context) {
            return `Harvest: ${context.parsed.y}%`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#bfdbfe',
          font: {
            size: 10,
          },
        },
      },
      y: {
        display: false,
        max: 100,
        min: 0,
      },
    },
    layout: {
      padding: {
        top: 30,
        bottom: 15,
      },
    },
  };

  // Function to create gradient for bars
  function createGradient(ctx, chartArea) {
    const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
    gradient.addColorStop(0, '#2563eb'); // blue-600
    gradient.addColorStop(0.5, '#c084fc'); // purple-400
    gradient.addColorStop(1, '#f87171'); // red-400
    return gradient;
  }

  const handleCalculateClick = () => {
    // Logic to redirect to calculate page
    console.log("Redirecting to calculate page");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-20 w-80 h-80 bg-indigo-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-0 right-20 w-80 h-80 bg-violet-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-blob animation-delay-6000"></div>
      </div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Column - Content */}
        <div className="text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Transform Rain into
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-300 via-purple-300 to-violet-300">
              Sustainable Resource
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-2xl mx-auto lg:mx-0">
            Unlock your rooftop's rainwater harvesting potential with our precise calculator. 
            Get personalized solutions to optimize water collection and recharge.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button 
              onClick={handleCalculateClick}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
            >
              {isCalculating ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Calculating Your Potential...
                </>
              ) : (
                "Calculate Your Potential"
              )}
            </button>
            
            <button className="border-2 border-blue-400 text-blue-100 hover:bg-blue-500 hover:bg-opacity-20 hover:text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300">
              Learn More
            </button>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-6 text-blue-200">
            <div className="flex items-center backdrop-blur-sm bg-blue-900 bg-opacity-30 rounded-full px-4 py-2">
              <svg className="w-5 h-5 mr-2 text-blue-300" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
              </svg>
              <span>Precision Analytics</span>
            </div>
            <div className="flex items-center backdrop-blur-sm bg-purple-900 bg-opacity-30 rounded-full px-4 py-2">
              <svg className="w-5 h-5 mr-2 text-purple-300" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
              </svg>
              <span>Smart Solutions</span>
            </div>
            <div className="flex items-center backdrop-blur-sm bg-indigo-900 bg-opacity-30 rounded-full px-4 py-2">
              <svg className="w-5 h-5 mr-2 text-indigo-300" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
              </svg>
              <span>Real-time Insights</span>
            </div>
          </div>
        </div>
        
        {/* Right Column - Visual with Chart.js */}
        <div className="relative">
          <div className="bg-gradient-to-br from-blue-800/30 to-purple-900/30 backdrop-blur-md rounded-2xl shadow-2xl p-6 max-w-md mx-auto border border-white/10">
            <div className="bg-blue-900/40 rounded-lg p-4 mb-6 backdrop-blur-sm h-64 relative">
              <div className="absolute top-3 right-3">
                <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded-full">Live</span>
              </div>
              <Bar data={chartData} options={chartOptions} />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-800/30 p-4 rounded-lg backdrop-blur-sm border border-blue-500/20">
                <div className="text-2xl font-bold text-white">125,000L</div>
                <div className="text-sm text-blue-200">Annual Harvest</div>
              </div>
              <div className="bg-purple-800/30 p-4 rounded-lg backdrop-blur-sm border border-purple-500/20">
                <div className="text-2xl font-bold text-white">85%</div>
                <div className="text-sm text-purple-200">Efficiency</div>
              </div>
            </div>
          </div>
          
          {/* Floating elements */}
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-500 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-purple-500 rounded-full opacity-30"></div>
        </div>
      </div>

      {/* Custom styles for animations */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animation-delay-6000 {
          animation-delay: 6s;
        }
      `}</style>
    </div>
  );
};

export default Hero;