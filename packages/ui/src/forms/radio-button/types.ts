export type RadioButtonOptions = {
  name: string;
  value: string;
  isChecked?: boolean;
  onToggle?: () => void;
  defaultChecked?: boolean;
  disabled?: boolean;
  label?: string;
};
