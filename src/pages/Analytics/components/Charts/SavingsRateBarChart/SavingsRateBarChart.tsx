import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
  type ChartData,
  type ChartOptions,
} from "chart.js";
import type { FC } from "react";
import { Bar } from "react-chartjs-2";
import type { MonthlyTotal } from "../../../../../types/Analytics";
import { subtractAmounts } from "../../../../../helpers/money";
import s from "../Chart.module.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

type Props = {
  monthlyTotals: MonthlyTotal[];
};

const SavingsRateBarChart: FC<Props> = ({ monthlyTotals }) => {
  const savingsData = monthlyTotals.map((v) =>
    v.income > 0 ? (subtractAmounts(v.income, v.expense) / v.income) * 100 : null,
  );

  const data: ChartData<"bar"> = {
    labels: monthlyTotals.map((v) => v.date),
    datasets: [
      {
        label: "Rate %",
        data: savingsData,
        backgroundColor: savingsData.map((v) =>
          v !== null && v < 0 ? "#fb7185" : "#34d399",
        ),
        borderRadius: 12,
      },
    ],
  };

  const options: ChartOptions<"bar"> = {
    responsive: true,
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
          label: (v) =>
            v.parsed.y === null ? "" : `Savings rate: ${v.parsed.y.toFixed(2)}%`,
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
          callback: (v) => `${v}%`,
        },
      },
    },
  };

  return (
    <div className={s.container}>
      <h2 className={s.title}>Savings Rate</h2>
      {monthlyTotals.length === 0 ? (
        <div className={s.empty}>No transactions for this period</div>
      ) : (
        <Bar data={data} options={options} />
      )}
    </div>
  );
};

export default SavingsRateBarChart;
