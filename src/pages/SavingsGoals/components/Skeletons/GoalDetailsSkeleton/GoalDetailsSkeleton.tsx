import s from "../../GoalDetails/GoalDetails.module.css";
import Skeleton from "../../../../../features/components/Skeleton/Skeleton";
import header from "../../GoalDetails/components/GoalDetailsHeader/GoalDetailsHeader.module.css";
import content from "../../GoalDetails/components/GoalDetailsContent/GoalDetailsContent.module.css";
import form from "../../GoalDetails/components/GoalDetailsForm/GoalDetailsForm.module.css";

const GoalDetailsSkeleton = () => {
  return (
    <div className={s.container}>
      <div className={header.header}>
        <div className={header.headerInfo}>
          <Skeleton width={160} height={20} borderRadius={12} />
          <Skeleton width={200} height={13} borderRadius={8} />
        </div>

        <div className={header.actions}>
          <Skeleton width={36} height={30} borderRadius={12} />
          <Skeleton width={36} height={30} borderRadius={12} />
        </div>
      </div>

      <div className={content.content}>
        <div className={content.amounts}>
          <Skeleton width={120} height={38} borderRadius={8} />
          <Skeleton width={90} height={19} borderRadius={8} />
        </div>

        <div className={content.progressInfo}>
          <span>Progress</span>
          <Skeleton width={35} height={14} borderRadius={8} />
        </div>

        <Skeleton height={12} borderRadius={100} />

        <div className={content.remaining}>
          <span>Remaining amount</span>
          <Skeleton width={55} height={14} borderRadius={8} />
        </div>
      </div>

      <div className={form.actions}>
        <Skeleton height={44} borderRadius={14} />
        <Skeleton height={44} borderRadius={14} />
      </div>

      <div className={form.form}>
        <div className={form.field}>
          <Skeleton width={110} height={15} borderRadius={8} />

          <div className={form.inputContainer}>
            <Skeleton width="90%" height={42} borderRadius={12} />
            <Skeleton width="8%" height={42} borderRadius={14} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalDetailsSkeleton;
