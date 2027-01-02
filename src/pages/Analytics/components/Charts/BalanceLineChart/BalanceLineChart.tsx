import type { FC } from "react";
import type { MonthlyTotal } from "../../../../../types/Analytics";
import {
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartData,
  type ChartOptions,
} from "chart.js";
import { Line } from "react-chartjs-2";
import s from "../Chart.module.css";
import { formatCurrency } from "../../../../../helpers/formatCurrency";
import { subtractAmounts } from "../../../../../helpers/money";
import type { Currency } from "../../../../../types/Currency";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

type Props = {
  monthlyTotals: MonthlyTotal[];
  currency: Currency;
};

const BalanceLineChart: FC<Props> = ({ monthlyTotals, currency }) => {
  const data: ChartData<"line"> = {
    labels: monthlyTotals.map((v) => v.date),
    datasets: [
      {
        label: "Balance",
        data: monthlyTotals.map((v) => subtractAmounts(v.income, v.expense)),

        tension: 0.4,
        borderColor: "#60a5fa",
        borderWidth: 3,

        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: "#93c5fd",
        pointBorderColor: "#60a5fa",
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    maintainAspectRatio: false,
    responsive: true,
    interaction: {
      mode: "index",
      intersect: false,
    },
    plugins: {
      legend: {
        display: false,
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
      <h2 className={s.title}>Balance</h2>
      <div className={s.chart}>
        {monthlyTotals.length === 0 ? (
          <div className={s.empty}>No transactions for this period</div>
        ) : (
          <Line data={data} options={options} />
        )}
      </div>
    </div>
  );
};

export default BalanceLineChart;
