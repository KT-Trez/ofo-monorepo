import { useState } from 'react';
import type { Setting } from '../../../settings/types.ts';

export const useSetting = <TValue extends boolean | string>(setting: Setting<TValue>) => {
  const [value, setValue] = useState(setting.read);

  const changeValue = (newValue: NonNullable<TValue>) => {
    setting.save(newValue);
    setValue(newValue);
  };

  return {
    changeValue,
    value,
  };
};
