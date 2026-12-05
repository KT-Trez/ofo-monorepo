export type Setting<TValue extends boolean | string | null> = {
  read: () => TValue;
  save: (value: NonNullable<TValue>) => void;
};

export type SettingsStore = {
  getItemSync: (key: string) => string | null;
  setItemSync: (key: string, value: string) => void;
};
