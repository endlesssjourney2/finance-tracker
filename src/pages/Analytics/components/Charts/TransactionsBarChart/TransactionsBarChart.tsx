import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
  type ChartData,
  type ChartOptions,
} from "chart.js";
import type { FC } from "react";
import { Bar } from "react-chartjs-2";
import type { MonthlyTotal } from "../../../../../types/Analytics";
import s from "../Chart.module.css";
import type { Currency } from "../../../../../types/Currency";
import { formatCurrency } from "../../../../../helpers/formatCurrency";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

type Props = {
  monthlyTotals: MonthlyTotal[];
  currency: Currency;
};

const TransactionsBarChart: FC<Props> = ({ monthlyTotals, currency }) => {
  const data: ChartData<"bar"> = {
    labels: monthlyTotals.map((v) => v.date),
    datasets: [
      {
        label: "Income",
        data: monthlyTotals.map((v) => v.income),
        backgroundColor: "#34d399",
        borderRadius: 12,
      },
      {
        label: "Expenses",
        data: monthlyTotals.map((v) => v.expense),
        backgroundColor: "#fb7185",
        borderRadius: 12,
      },
    ],
  };

  const options: ChartOptions<"bar"> = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#a7b3c5",
          padding: 16,
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: "#161f2a",
        titleColor: "#f1f5f9",
        bodyColor: "#a7b3c5",
        borderColor: "#2d3b4d",
        borderWidth: 1,
        cornerRadius: 12,
        padding: 12,
        callbacks: {
          label: (context) => {
            const amount = context.parsed.y;
            if (amount === null) return "";
            return `${context.dataset.label}: ${formatCurrency(amount, currency)}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#8695a8",
        },
      },
      y: {
        grid: {
          color: (v) => (v.tick.value === 0 ? "#8695a8" : "#0d1117"),
        },
        ticks: {
          color: "#8695a8",
          callback: (value) => formatCurrency(Number(value), currency),
        },
      },
    },
  };

  return (
    <div className={s.container}>
      <h2 className={s.title}>Income & expenses</h2>
      {monthlyTotals.length === 0 ? (
        <div className={s.empty}>No transactions for this period</div>
      ) : (
        <Bar data={data} options={options} />
      )}
    </div>
  );
};

export default TransactionsBarChart;
