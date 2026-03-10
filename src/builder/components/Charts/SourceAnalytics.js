import React, { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { Bar } from "react-chartjs-2";

// Register Chart.js components + DataLabels plugin
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend, ChartDataLabels);

export default function SourceAnalytics({ selectedTab }) {
  const [hiddenDatasets, setHiddenDatasets] = useState({});

  const isMonthView = selectedTab !== "This Year"; // ✅ Check if showing single-month view

  const data = {
    labels: isMonthView
      ? ["Jan"]
      : ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    datasets: [
      {
        label: "99 Acres",
        data: isMonthView ? [120] : [120,100,90,110,130,115,125,140,135,120,125,130],
        backgroundColor: "#d7e64e",
      },
      {
        label: "Magic Bricks",
        data: isMonthView ? [80] : [80,95,85,90,100,92,110,120,115,105,110,118],
        backgroundColor: "#007bff",
      },
      {
        label: "Google",
        data: isMonthView ? [40] : [40,50,55,60,70,65,75,85,80,78,82,90],
        backgroundColor: "#a75c30",
      },
      {
        label: "Facebook",
        data: isMonthView ? [30] : [30,35,40,42,48,45,50,55,53,50,52,60],
        backgroundColor: "#c82333",
      },
      {
        label: "Housing",
        data: isMonthView ? [20] : [20,25,30,28,35,32,38,40,42,38,40,45],
        backgroundColor: "#1f77b4",
      },
    ].map((ds, i) => ({
      ...ds,
      hidden: hiddenDatasets[i] || false,
      // ✅ Thinner bars for month view
      barPercentage: isMonthView ? 0.2 : 0.9,
      categoryPercentage: isMonthView ? 0.5 : 0.9,
    })),
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      datalabels: {
        color: "#fff",
        font: { weight: "bold" },
        anchor: "center",
        align: "center",
        formatter: (value) => value,
      },
    },
    scales: {
      x: {
        stacked: true,
        ticks: { color: "#fff" },
        grid: { display: false },
      },
      y: {
        stacked: true,
        ticks: { color: "#fff" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
    },
    
    layout: {
      padding: isMonthView
        ? { left: 100, right: 100 } 
        : 0,
    },
  };

  const toggleDataset = (i) => {
    setHiddenDatasets((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  return (
    <div className="card mb-4 analytics-card">
      <div className="card-body">
        <h5 className="fw-bold">Source Analytics</h5>
        <p className="text-muted small">
          {selectedTab === "This Year" ? "Jan - Dec" : "Jan"}
        </p>

        {/* Chart */}
        <div style={{ height: "300px" }}>
          <Bar data={data} options={options} plugins={[ChartDataLabels]} />
        </div>

        {/* Dataset Toggles */}
        <div
          className="leads-centers"
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            minHeight: "100%",
          }}
        >
          <div
            className="chart-toggles"
            style={{
              width: "500px",
              marginTop: "20px",
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {data.datasets.map((ds, i) => {
              const color = ds.backgroundColor;
              const isChecked = !hiddenDatasets[i];
              return (
                <label
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    cursor: "pointer",
                    fontWeight: "500",
                  }}
                >
                  <span
                    onClick={() => toggleDataset(i)}
                    style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "4px",
                      backgroundColor: isChecked ? color : "#e5e7eb",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: "8px",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {isChecked && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </span>
                  {ds.label}
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
