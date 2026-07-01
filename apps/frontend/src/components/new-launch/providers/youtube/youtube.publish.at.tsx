'use client';

import { FC, useEffect, useState } from 'react';
import { useSettings } from '@gitroom/frontend/components/launches/helpers/use.values';
import { useT } from '@gitroom/react/translation/get.transation.service.client';

// Scheduled-publish picker. The stored value is a full ISO string; conversion
// happens here (local <-> ISO) so the backend never has to guess a timezone.
const pad = (n: number) => String(n).padStart(2, '0');

const isoToLocalInput = (iso?: string) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
};

export const YoutubePublishAt: FC<{
  name: string;
  onChange: (event: { target: { value: string; name: string } }) => void;
}> = ({ name, onChange }) => {
  const t = useT();
  const { getValues } = useSettings();
  const [local, setLocal] = useState('');

  useEffect(() => {
    setLocal(isoToLocalInput(getValues()[name]));
  }, []);

  const handle = (e: { target: { value: string } }) => {
    const value = e.target.value;
    setLocal(value);
    // datetime-local is interpreted in the browser's local time; toISOString()
    // yields the correct UTC instant for YouTube's status.publishAt.
    const iso = value ? new Date(value).toISOString() : '';
    onChange({ target: { value: iso, name } });
  };

  return (
    <div className="flex flex-col gap-[6px]">
      <div className="text-[14px]">
        {t(
          'youtube_publish_at',
          'Scheduled publish (optional — video stays private until this time)'
        )}
      </div>
      <div className="bg-newBgColorInner h-[42px] border-newTableBorder border rounded-[8px] text-textColor flex items-center justify-center">
        <input
          type="datetime-local"
          value={local}
          onChange={handle}
          className="h-full bg-transparent outline-none flex-1 text-[14px] text-textColor px-[16px]"
        />
      </div>
    </div>
  );
};
