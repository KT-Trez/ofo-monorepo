export type Setting<TValue extends string> = {
  read: () => TValue;
  save: (value: TValue) => void;
};

export type SettingsStore = {
  getItemSync: (key: string) => string | null;
  setItemSync: (key: string, value: string) => void;
};
