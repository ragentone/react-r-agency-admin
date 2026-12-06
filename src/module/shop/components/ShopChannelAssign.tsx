import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopOption } from '../channel.options';
import { ShopMultiSelect } from './ShopMultiSelect';
import { ShopSelect } from './ShopSelect';

const NONE = 'none';

/** One section of a channel: an optional standard choice above a multi select with search. */
export const ShopChannelAssign: React.FC<{
  id: string;
  label: string;
  hint: string;
  options: IShopOption[];
  selected: string[];
  onChange: (value: string[]) => void;
  standard?: {
    label: string;
    value: string | null;
    /** Given: the standard may be empty and this label stands for "none". */
    noneLabel?: string;
    onChange: (value: string | null) => void;
  };
}> = ({ id, label, hint, options, selected, onChange, standard }) => {
  const { t } = useTranslation('shop');
  const standardOptions = standard?.noneLabel
    ? [{ value: NONE, label: standard.noneLabel }, ...options]
    : options;
  return (
    <div className="space-y-5 p-4">
      {standard && (
        <ShopSelect
          id={`${id}-standard`}
          label={standard.label}
          value={standard.value ?? NONE}
          options={standardOptions}
          onChange={next => standard.onChange(next === NONE ? null : next)}
        />
      )}
      <ShopMultiSelect
        id={id}
        label={label}
        hint={hint}
        options={options}
        value={selected}
        onChange={onChange}
        placeholder={t('channels.pickMany')}
        searchPlaceholder={t('channels.searchMany')}
        emptyText={t('channels.nothingFound')}
      />
    </div>
  );
};
