import { useState, type FC } from "react";
import type { Transaction, Transactions } from "../../../../types/Transactions";
import s from "./RecentTransactions.module.css";
import dayjs from "dayjs";
import { IconArrowDownLeft, IconArrowUpRight } from "@tabler/icons-react";
import TransactionDetailsModal from "../../../Transactions/components/TransactionDetailsModal/TransactionDetailsModal";
import { formatCurrency } from "../../../../helpers/formatCurrency";

type Props = {
  transactions: Transactions;
};

const RecentTransactions: FC<Props> = ({ transactions }) => {
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(
    null,
  );

  return (
    <>
      <div className={s.container}>
        <div className={s.header}>
          <h2 className={s.title}>Recent transactions</h2>
          <span className={s.subtitle}>Your latest financial activity</span>
        </div>

        {transactions.length === 0 ? (
          <div className={s.empty}>No transactions yet</div>
        ) : (
          <ul className={s.list}>
            {transactions.map((t) => (
              <li key={t.id} className={s.item}>
                <button
                  className={s.transaction}
                  onClick={() => setSelectedTransaction(t)}
                >
                  <span className={`${s[t.type]} ${s.icon}`}>
                    {t.type === "income" ? (
                      <IconArrowDownLeft size={22} />
                    ) : (
                      <IconArrowUpRight size={22} />
                    )}
                  </span>

                  <span className={s.info}>
                    <span className={s.transactionTitle}>{t.title}</span>
                    <span className={s.category}>{t.category}</span>
                  </span>

                  <span className={s.details}>
                    <span className={`${s.amount} ${s[t.type]}`}>
                      {t.type === "income" ? "+" : "-"}
                      {formatCurrency(t.amount, t.currency)}
                    </span>

                    <span className={s.date}>{dayjs(t.date).format("D MMMM YYYY")}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {selectedTransaction && (
        <TransactionDetailsModal
          transaction={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      )}
    </>
  );
};

export default RecentTransactions;
