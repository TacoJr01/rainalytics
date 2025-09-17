// app/api/calculate/route.js
import { NextResponse } from "next/server";

/**
 * POST /api/calculate
 * Body:
 * {
 *   roofArea: number (m2),
 *   location: { pincode?, city?, state? },
 *   roofType: string
 * }
 *
 * Response:
 * {
 *   input: {...},
 *   monthlyLiters: [12 numbers],
 *   expectedAnnualLiters: number,
 *   runoffCoefficient: number,
 *   sourceInfo: string
 * }
 */

const ROOF_RUNOFF = {
  concrete: 0.9,
  metal: 0.95,
  tiled: 0.8,
  asphalt: 0.85,
};

async function fetchMonthlyRainfall(location) {
  // ===== Placeholder =====
  // Return sample monthly rainfall (mm). Replace with IMD / other weather API fetch here.
  // Example: call IMD API using pincode or lat/lon and return 12 monthly mm values.
  return [15, 18, 22, 45, 120, 240, 420, 360, 150, 40, 18, 10]; // sample for monsoon-heavy region
}

export async function POST(req) {
  try {
    const body = await req.json();
    const roofArea = Number(body.roofArea || 0);
    const roofType = (body.roofType || "concrete").toLowerCase();
    const location = body.location || {};

    if (!roofArea || roofArea <= 0) {
      return NextResponse.json({ message: "Invalid roofArea" }, { status: 400 });
    }

    const runoffCoefficient = ROOF_RUNOFF[roofType] ?? 0.85;

    // Fetch monthly rainfall (mm). Replace this with real provider.
    const monthlyRain_mm = await fetchMonthlyRainfall(location);
    if (!Array.isArray(monthlyRain_mm) || monthlyRain_mm.length !== 12) {
      return NextResponse.json({ message: "Rainfall provider error" }, { status: 500 });
    }

    // Volume calculation:
    // monthly_rain_mm * roofArea_m2 = liters (because 1 mm over 1 m² = 1 liter)
    const monthlyLiters = monthlyRain_mm.map((mm) => mm * roofArea * runoffCoefficient);
    const expectedAnnualLiters = monthlyLiters.reduce((a, b) => a + b, 0);

    return NextResponse.json({
      input: { roofArea, roofType, location },
      monthlyLiters,
      expectedAnnualLiters,
      runoffCoefficient,
      sourceInfo:
        "Monthly rainfall sample data — replace fetchMonthlyRainfall with IMD/weather API for live data.",
    });
  } catch (err) {
    console.error("calculate error", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
