import type { FC } from "react";
import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";

type Props = {
  size?: number;
  color?: string;
  speed?: number;
};

const Loader: FC<Props> = ({
  size = 13,
  speed = 2,
  color = "var(--color-bg-secondary)",
}) => {
  return <Ring size={size} stroke={2} bgOpacity={0} speed={speed} color={color} />;
};

export default Loader;
