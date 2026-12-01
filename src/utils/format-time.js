import { format } from "date-fns";

// ----------------------------------------------------------------------

export const fDate = (date, newFormat) => {
  const fm = newFormat || "dd MMM yyyy";

  return date ? format(new Date(date), fm) : "-";
};
