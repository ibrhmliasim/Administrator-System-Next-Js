// utils/constants/genders.ts

export const SEARCH_PANEL_GENDER = [
  { value: '',  label: '全て' },
  { value: '0', label: '不明' },
  { value: '1', label: '男性' },
  { value: '2', label: '女性' },
];

export const FORM_FIELDS_GENDER = [
  { value: '0', label: '不明' },
  { value: '1', label: '男性' },
  { value: '2', label: '女性' },
] as const;

export const GENDER_OPTIONS: Record<string, string> = {
  '': '全て',
  ...Object.fromEntries(
    FORM_FIELDS_GENDER.map(g => [g.value, g.label])
  ),
};

