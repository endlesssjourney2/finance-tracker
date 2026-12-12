import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions,
} from "chart.js";
import type { FC } from "react";
import { Pie } from "react-chartjs-2";
import s from "../Chart.module.css";

ChartJS.register(ArcElement, Tooltip, Legend);

type Props = {
  categoriesTotal: {
    category: string;
    amount: number;
  }[];
};

const COLORS = [
  "#60a5fa",
  "#a78bfa",
  "#34d399",
  "#fbbf24",
  "#fb7185",
  "#38bdf8",
  "#fb923c",
  "#2dd4bf",
  "#e879f9",
  "#a3e635",
];

const CategoriesPieChart: FC<Props> = ({ categoriesTotal }) => {
  const data: ChartData<"pie"> = {
    labels: categoriesTotal.map((v) => v.category),
    datasets: [
      {
        label: "Expenses",
        data: categoriesTotal.map((v) => v.amount),
        backgroundColor: COLORS,
        borderColor: "#161f2a",
        borderWidth: 2,
        hoverOffset: 2,
      },
    ],
  };

  const options: ChartOptions<"pie"> = {
    maintainAspectRatio: false,
    responsive: true,
    interaction: {
      mode: "point",
      intersect: false,
    },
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
      },
    },
  };

  return (
    <div className={s.container}>
      <h2 className={s.title}>Categories</h2>
      <div className={s.chart}>
        {categoriesTotal.length === 0 ? (
          <div className={s.empty}>No expenses for this period</div>
        ) : (
          <Pie data={data} options={options} />
        )}
      </div>
    </div>
  );
};

export default CategoriesPieChart;
