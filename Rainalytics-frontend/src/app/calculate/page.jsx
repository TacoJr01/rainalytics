"use client"
import React, { useState } from "react";
import CalculateForm from "@/components/CalculateForm";
import ResultCard from "@/components/ResultCard";

export default function CalculatePage() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleCalculate(payload) {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      // Simulate API call with mock data
      setTimeout(() => {
        const mockResult = {
          expectedAnnualLiters: Math.round(payload.roofArea * 1000 * 0.8),
          monthlyLiters: Array(12).fill(0).map(() => Math.round(payload.roofArea * 1000 * 0.8 / 12 * (0.8 + Math.random() * 0.4))),
          runoffCoefficient: "0.85",
          sourceInfo: "Based on average rainfall data for the region",
          input: payload
        };
        setResult(mockResult);
        setLoading(false);
      }, 1500);
    } catch (e) {
      setError(e.message);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Rooftop Rainwater Harvesting Calculator
          </h1>
          <p className="text-blue-200">
            Enter roof details and location to estimate how much rainwater you can harvest.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <CalculateForm onCalculate={handleCalculate} loading={loading} />
            {error && (
              <div className="mt-4 text-sm text-red-300 bg-red-900/30 p-3 rounded-lg backdrop-blur-sm border border-red-500/20">
                {error}
              </div>
            )}
          </div>

          <div>
            {loading && (
              <div className="bg-gradient-to-br from-blue-800/30 to-purple-900/30 backdrop-blur-md rounded-2xl shadow-xl p-6 border border-white/10 text-blue-200 flex items-center justify-center h-64">
                <div className="text-center">
                  <svg className="animate-spin h-8 w-8 text-white mx-auto mb-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <p>Calculating your harvest potential...</p>
                </div>
              </div>
            )}

            {result && <ResultCard result={result} />}
            
            {!result && !loading && (
              <div className="bg-gradient-to-br from-blue-800/30 to-purple-900/30 backdrop-blur-md rounded-2xl shadow-xl p-6 border border-white/10 text-blue-200 h-64 flex items-center justify-center">
                <div className="text-center">
                  <svg className="h-12 w-12 text-blue-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                  <p>Results will appear here after calculation.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}