import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Register chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const OrdersChart = ({ allOrders }) => {

  /* ===============================
     1️⃣ Aggregate data per stock
     =============================== */
  const stockMap = {};

  allOrders.forEach(({ name, price, qty, mode }) => {
    const orderValue = price * qty;

    if (!stockMap[name]) {
      stockMap[name] = { BUY: 0, SELL: 0 };
    }

    stockMap[name][mode] += orderValue;
  });

  /* ===============================
     2️⃣ Prepare chart data
     =============================== */
  const labels = Object.keys(stockMap);

  const buyData = labels.map(stock => stockMap[stock].BUY);
  const sellData = labels.map(stock => stockMap[stock].SELL);

  /* ===============================
     3️⃣ Chart.js data
     =============================== */
  const data = {
    labels,
    datasets: [
      {
        label: "BUY Order Value (₹)",
        data: buyData,
        backgroundColor: "rgba(40, 167, 69, 0.8)", // green
      },
      {
        label: "SELL Order Value (₹)",
        data: sellData,
        backgroundColor: "rgba(220, 53, 69, 0.8)", // red
      },
    ],
  };

  /* ===============================
     4️⃣ Chart options
     =============================== */
  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "BUY vs SELL Order Value per Stock",
      },
      tooltip: {
        callbacks: {
          label: (context) =>
            `₹ ${context.raw.toLocaleString()}`,
        },
      },
      legend: {
        position: "top",
      },
    },
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
        ticks: {
          callback: (value) => `₹${value / 1000}K`,
        },
      },
    },
  };

  return <Bar options={options} data={data} />;
};

export default OrdersChart;
