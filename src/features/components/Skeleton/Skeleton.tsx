import type { CSSProperties, FC } from "react";
import s from "./Skeleton.module.css";

type Props = {
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
  borderRadius?: CSSProperties["borderRadius"];
  className?: string;
};

const Skeleton: FC<Props> = ({ width, height, borderRadius, className = "" }) => {
  return (
    <span
      className={`${s.skeleton} ${className}`}
      style={{ width, height, borderRadius }}
    />
  );
};

export default Skeleton;
