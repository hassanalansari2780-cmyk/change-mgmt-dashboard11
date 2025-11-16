import { clsx } from "clsx";

export function cn(...inputs: (string | null | undefined | false)[]) {
  return clsx(inputs);
}
