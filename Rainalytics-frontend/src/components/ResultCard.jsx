"use client";
import React from "react";
import MonthlyChart from "@/components/MonthlyChart";

export default function ResultCard({ result }) {
  const monthly = result.monthlyLiters || [];
  const totalLiters = result.expectedAnnualLiters || monthly.reduce((a, b) => a + b, 0);

  return (
    <div className="bg-gradient-to-br from-blue-800/30 to-purple-900/30 backdrop-blur-md rounded-2xl shadow-xl p-6 border border-white/10">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Estimate</h2>
          <p className="text-sm text-blue-200">
            Roof area: <span className="font-medium">{result.input.roofArea} m²</span>
            {" • "}Roof type: <span className="font-medium">{result.input.roofType}</span>
          </p>
        </div>

        <div className="text-right">
          <div className="text-2xl font-bold text-white">
            {Math.round(totalLiters).toLocaleString()} L
          </div>
          <div className="text-sm text-blue-200">Annual Harvest (estimated)</div>
        </div>
      </div>

      <div className="mt-6">
        <MonthlyChart monthly={monthly} />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
        <div className="bg-blue-900/30 backdrop-blur-sm p-3 rounded-lg border border-blue-500/20">
          <div className="font-medium text-blue-100">Runoff coefficient</div>
          <div className="text-white">{result.runoffCoefficient}</div>
        </div>
        <div className="bg-blue-900/30 backdrop-blur-sm p-3 rounded-lg border border-blue-500/20">
          <div className="font-medium text-blue-100">Source / Notes</div>
          <div className="text-xs text-blue-200">{result.sourceInfo}</div>
        </div>
      </div>

      <div className="mt-4 text-xs text-blue-300">
        Tip: Use storage and recharge guidance to decide how much of this water to collect
        vs. let recharge groundwater. Replace rainfall provider with IMD/other APIs for
        local accuracy.
      </div>
    </div>
  );
}