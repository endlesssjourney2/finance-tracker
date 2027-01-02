import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions,
} from "chart.js";
import { useState, type FC } from "react";
import { Pie } from "react-chartjs-2";
import s from "../Chart.module.css";
import type { CategoryTotal } from "../../../../../types/Analytics";
import type { TransactionType } from "../../../../../types/Transactions";
import { formatCurrency } from "../../../../../helpers/formatCurrency";
import { addAmounts } from "../../../../../helpers/money";
import type { Currency } from "../../../../../types/Currency";

ChartJS.register(ArcElement, Tooltip, Legend);

type Props = {
  categoriesTotalExpense: CategoryTotal[];
  categoriesTotalIncome: CategoryTotal[];
  currency: Currency;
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

const CategoriesPieChart: FC<Props> = ({
  categoriesTotalExpense,
  categoriesTotalIncome,
  currency,
}) => {
  const [type, setType] = useState<TransactionType>("expense");

  const categoriesTotal =
    type === "expense" ? categoriesTotalExpense : categoriesTotalIncome;

  const total = categoriesTotal.reduce((acc, curr) => addAmounts(acc, curr.amount), 0);

  const data: ChartData<"pie"> = {
    labels: categoriesTotal.map((v) => v.category),
    datasets: [
      {
        label: type === "expense" ? "Expense" : "Income",
        data: categoriesTotal.map((v) => v.amount),
        backgroundColor: COLORS,
        borderColor: "#161f2a",
        borderWidth: 1,
        hoverOffset: 2,
      },
    ],
  };

  const options: ChartOptions<"pie"> = {
    maintainAspectRatio: false,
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
            const amount = context.parsed;
            const percentage = total > 0 ? (amount / total) * 100 : 0;
            return `${context.dataset.label}: ${formatCurrency(amount, currency)} (${percentage.toFixed(1)}%)`;
          },
        },
      },
    },
  };

  return (
    <div className={s.container}>
      <div className={s.header}>
        <h2 className={s.title}>Categories</h2>
        <div className={s.typeSelect}>
          <button
            type="button"
            className={`${s.typeBtn} ${type === "income" ? s.income : ""}`}
            onClick={() => setType("income")}
          >
            Income
          </button>

          <button
            type="button"
            className={`${s.typeBtn} ${type === "expense" ? s.expense : ""}`}
            onClick={() => setType("expense")}
          >
            Expense
          </button>
        </div>
      </div>

      <div className={s.chart}>
        {categoriesTotal.length === 0 ? (
          <div className={s.empty}>
            {type === "expense"
              ? "No expenses for this period"
              : "No income for this period"}
          </div>
        ) : (
          <Pie data={data} options={options} />
        )}
      </div>
    </div>
  );
};

export default CategoriesPieChart;
