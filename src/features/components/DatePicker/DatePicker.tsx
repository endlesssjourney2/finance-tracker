import type { Dayjs } from "dayjs";
import { Popover } from "radix-ui";
import { useState, type FC } from "react";
import s from "./DatePicker.module.css";
import { DayPicker } from "@daypicker/react";
import "@daypicker/react/style.css";
import dayjs from "dayjs";
import { IconCalendar } from "@tabler/icons-react";

type Props = {
  date: Dayjs;
  onChange: (date: Dayjs) => void;
  disabled?: boolean;
  shortDate?: boolean;
};

const DatePicker: FC<Props> = ({
  date,
  onChange,
  disabled = false,
  shortDate = false,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger type="button" className={s.trigger} disabled={disabled}>
        {!shortDate ? date.format("D MMMM YYYY") : date.format("D MMM YYYY")}
        <IconCalendar size={15} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className={s.content} sideOffset={8} align="start">
          <DayPicker
            showOutsideDays
            animate
            mode="single"
            required
            selected={date.toDate()}
            disabled={disabled}
            onSelect={(date) => {
              if (!date) return;
              onChange(dayjs(date));
              setOpen(false);
            }}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};

export default DatePicker;
