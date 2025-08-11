// utils.ts
import clsx from "clsx";

// ฟังก์ชันนี้จะช่วยรวม class names แบบ dynamic
export function cn(...classes: (string | undefined | false | null)[]) {
  return clsx(classes);
}
