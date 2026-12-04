document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("category-chart");
  if (!canvas || !window.Chart || !Array.isArray(window.categoryChartData)) return;
  new Chart(canvas, {
    type: "bar",
    data: {
      labels: window.categoryChartData.map((item) => item[0]),
      datasets: [{ label: "Reports", data: window.categoryChartData.map((item) => item[1]),
        backgroundColor: "#7773e5", borderRadius: 7, maxBarThickness: 30 }]
    },
    options: { indexAxis: "y", responsive: true, plugins: { legend: { display: false } },
      scales: { x: { beginAtZero: true, ticks: { precision: 0 } } } }
  });
  const trendCanvas = document.getElementById("resolution-chart");
  if (trendCanvas && Array.isArray(window.resolutionTrendData)) {
    new Chart(trendCanvas, {
      type: "line",
      data: {
        labels: window.resolutionTrendData.map((item) => item[0]),
        datasets: [{ label: "Resolved reports", data: window.resolutionTrendData.map((item) => item[1]),
          borderColor: "#5856d6", backgroundColor: "rgba(88,86,214,.12)", fill: true, tension: .3 }]
      },
      options: { responsive: true, plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } }
    });
  }
});
