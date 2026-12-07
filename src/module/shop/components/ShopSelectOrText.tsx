import { useState } from 'react';

import { ShopField } from './ShopField';
import { ShopSelect } from './ShopSelect';

/** Value of the "own text" entry of the list (never stored). */
const CUSTOM = 'custom';

interface IShopSelectOrTextProps {
  id: string;
  label: string;
  /** The stored text: a preset, or the customer's own text. */
  value: string;
  presets: { value: string; label: string }[];
  customLabel: string;
  hint?: string;
  error?: string | null;
  maxLength?: number;
  onChange: (value: string) => void;
}

/** Preset list with an "own text" entry: pick a preset, or type your own text below the list. */
export const ShopSelectOrText = ({
  id,
  label,
  value,
  presets,
  customLabel,
  hint,
  error,
  maxLength,
  onChange,
}: IShopSelectOrTextProps) => {
  const isPreset = presets.some(preset => preset.value === value);
  const [chosenCustom, setChosenCustom] = useState(false);
  // Own text: chosen in the list, or a stored text that is no preset.
  const typing = chosenCustom || (value !== '' && !isPreset);
  const pick = (next: string) => {
    if (next === CUSTOM) {
      setChosenCustom(true);
      if (isPreset) onChange('');
      return;
    }
    setChosenCustom(false);
    onChange(next);
  };

  return (
    <div className="flex flex-col gap-3">
      <ShopSelect
        id={id}
        label={label}
        value={typing ? CUSTOM : value}
        options={[
          ...presets,
          { value: CUSTOM, label: customLabel },
        ]}
        error={typing ? null : error}
        onChange={pick}
      />
      {typing && (
        <ShopField
          id={`${id}-text`}
          label={customLabel}
          hint={hint}
          value={value}
          maxLength={maxLength}
          error={error}
          onChange={onChange}
        />
      )}
    </div>
  );
};
