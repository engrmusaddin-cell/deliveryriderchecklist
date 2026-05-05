import { type InputHTMLAttributes } from "react";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  checked?: boolean;
  onCheckedChange?: () => void;
}

export function Checkbox({ checked, onCheckedChange, className = "", ...props }: CheckboxProps) {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={onCheckedChange}
      className={`w-4 h-4 accent-green-600 cursor-pointer ${className}`}
      {...props}
    />
  );
}
