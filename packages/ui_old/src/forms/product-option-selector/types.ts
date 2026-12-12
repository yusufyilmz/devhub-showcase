export type ProductOptionItem = {
  value: string;
  label: string;
  swatch?: string;
  disabled?: boolean;
};

export type ProductOptionProps = ProductOptionItem & {
  name: string;
  checked?: boolean;
  defaultChecked?: boolean;
  required?: boolean;
  className?: string;
  onValueChange?: (value: string) => void;
};

export type ProductOptionSelectorProps = {
  label: string;
  description?: string;
  options: readonly ProductOptionItem[];
  variant?: "pills" | "swatches";
  name?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  onValueChange?: (value: string) => void;
};
