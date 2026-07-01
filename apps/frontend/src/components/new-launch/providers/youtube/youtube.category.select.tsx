'use client';

import { FC, useEffect, useState } from 'react';
import { useCustomProviderFunction } from '@gitroom/frontend/components/launches/helpers/use.custom.provider.function';
import { Select } from '@gitroom/react/form/select';
import { useSettings } from '@gitroom/frontend/components/launches/helpers/use.values';
import { useT } from '@gitroom/react/translation/get.transation.service.client';

// Populates the "Category" dropdown from YouTube's assignable video categories
// via YoutubeProvider.listCategories. Optional — empty leaves the default.
export const YoutubeCategorySelect: FC<{
  name: string;
  onChange: (event: { target: { value: string; name: string } }) => void;
}> = (props) => {
  const { onChange, name } = props;
  const t = useT();
  const customFunc = useCustomProviderFunction();
  const [categories, setCategories] = useState<any[]>([]);
  const { getValues } = useSettings();
  const [current, setCurrent] = useState<string | undefined>();

  const onChangeInner = (event: {
    target: { value: string; name: string };
  }) => {
    setCurrent(event.target.value);
    onChange(event);
  };

  useEffect(() => {
    customFunc.get('listCategories').then((data) => setCategories(data || []));
    const settings = getValues()[props.name];
    if (settings) {
      setCurrent(settings);
    }
  }, []);

  if (!categories.length) {
    return null;
  }

  return (
    <Select
      name={name}
      label={t('youtube_category', 'Category (optional)')}
      onChange={onChangeInner}
      value={current}
    >
      <option value="">{t('select_default', '--Default--')}</option>
      {categories.map((category: any) => (
        <option key={category.id} value={category.id}>
          {category.name}
        </option>
      ))}
    </Select>
  );
};
