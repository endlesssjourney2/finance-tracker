import s from "./TransactionTableSkeleton.module.css";

const TransactionTableSkeleton = () => {
  return (
    <>
      {Array.from({ length: 6 }, (_, index) => (
        <tr key={index}>
          <td className={s.td}>
            <div className={`${s.skeleton} ${s.title}`} />
          </td>

          <td className={s.td}>
            <div className={`${s.skeleton} ${s.category}`} />
          </td>

          <td className={s.td}>
            <div className={`${s.skeleton} ${s.amount}`} />
          </td>

          <td className={s.td}>
            <div className={`${s.skeleton} ${s.date}`} />
          </td>

          <td className={`${s.td} ${s.actionsCell}`}>
            <div className={`${s.skeleton} ${s.button}`} />
            <div className={`${s.skeleton} ${s.button}`} />
          </td>
        </tr>
      ))}
    </>
  );
};

export default TransactionTableSkeleton;
