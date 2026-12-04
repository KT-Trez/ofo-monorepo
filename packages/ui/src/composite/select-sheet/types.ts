export type SelectSheetOption<TValue extends string> = {
  label: string;
  value: TValue;
};

export type SelectSheetProps<TValue extends string> = {
  closeLabel: string;
  isOpen: boolean;
  onClose: () => void;
  onSelect: (value: TValue) => void;
  options: readonly SelectSheetOption<TValue>[];
  title: string;
  value: TValue;
};
