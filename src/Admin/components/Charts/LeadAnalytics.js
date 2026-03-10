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

export default function LeadAnalytics({ selectedTab }) {
  const [hiddenDatasets, setHiddenDatasets] = useState({});

  // ✅ Conditionally adjust bar width (thinner for month view)
  const isMonthView = selectedTab !== "This Year";

  const data = {
    labels: isMonthView
      ? ["Jan"]
      : ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    datasets: [
      {
        label: "Active Leads",
        data: isMonthView ? [70] : [70,90,85,95,100,80,110,120,105,95,100,110],
        backgroundColor: "#22c55e",
      },
      {
        label: "Prospect Leads",
        data: isMonthView ? [40] : [40,50,45,60,70,55,65,80,75,60,70,65],
        backgroundColor: "#6366f1",
      },
      {
        label: "Booked Leads",
        data: isMonthView ? [30] : [30,40,35,50,55,45,60,70,65,55,60,50],
        backgroundColor: "#3b82f6",
      },
      {
        label: "Invoices Sent",
        data: isMonthView ? [20] : [20,25,30,28,35,30,40,45,42,38,40,50],
        backgroundColor: "#ec4899",
      },
      {
        label: "Site Visits",
        data: isMonthView ? [50] : [50,55,60,65,70,68,75,80,85,78,82,90],
        backgroundColor: "#f59e0b",
      },
    ].map((ds, i) => ({
      ...ds,
      hidden: hiddenDatasets[i] || false,
      // 👇 Apply thinner bars only in month view
      barPercentage: isMonthView ? 0.2 : 0.9,
      categoryPercentage: isMonthView ? 0.5 : 0.9,
    })),
  };

  const options = {
    responsive: true,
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
        grid: {
          display: false, // Remove vertical grid lines
        },
      },
      y: {
        stacked: true,
        ticks: { color: "#fff" },
        grid: {
          display: false, // Remove horizontal grid lines
        },
      },
    },
  };

  const toggleDataset = (i) => {
    setHiddenDatasets((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  // Check if all datasets are visible
  const allVisible = data.datasets.every((_, i) => !hiddenDatasets[i]);

  // Toggle all datasets
  const toggleAllDatasets = () => {
    if (allVisible) {
      // Hide all
      const newHidden = {};
      data.datasets.forEach((_, i) => {
        newHidden[i] = true;
      });
      setHiddenDatasets(newHidden);
    } else {
      // Show all
      setHiddenDatasets({});
    }
  };

  return (
    <div className="card mb-4 analytics-card">
      <div className="card-body">
        <h5 className="fw-bold">Lead Analytics</h5>
        <p className="text-muted small">
          {selectedTab === "This Year" ? "Jan - Dec" : "Jan"}
        </p>

        {/* Chart */}
        <Bar data={data} options={options} plugins={[ChartDataLabels]} />

        {/* Toggles */}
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
            {/* Select All Resources Checkbox */}
            <label
              style={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
                fontWeight: "500",
              }}
            >
              <span
                onClick={toggleAllDatasets}
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "4px",
                  backgroundColor: allVisible ? "#6366f1" : "#e5e7eb",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: "8px",
                  transition: "all 0.2s ease",
                }}
              >
                {allVisible && (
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
              Select All Resources
            </label>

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