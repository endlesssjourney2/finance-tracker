import Skeleton from "../../../../../../features/components/Skeleton/Skeleton";
import s from "../TransactionTableRow/TransactionTableRow.module.css";

const TransactionTableSkeleton = () => {
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => (
        <tr key={i}>
          <td className={s.td}>
            <Skeleton width={"70%"} height={12} borderRadius={6} />
          </td>

          <td className={s.td}>
            <Skeleton width={"55%"} height={12} borderRadius={6} />
          </td>

          <td className={s.td}>
            <Skeleton width={"50%"} height={12} borderRadius={6} />
          </td>

          <td className={s.td}>
            <Skeleton width={"60%"} height={12} borderRadius={6} />
          </td>

          <td className={`${s.td} ${s.actionsCell}`}>
            <Skeleton width={36} height={30} borderRadius={12} />
            <Skeleton width={36} height={30} borderRadius={12} />
          </td>
        </tr>
      ))}
    </>
  );
};

export default TransactionTableSkeleton;
