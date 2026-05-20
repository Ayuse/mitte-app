import cx from "classnames";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: Parameters<typeof cx>) => {
  return twMerge(cx(...inputs));
};
