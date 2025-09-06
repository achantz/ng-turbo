export type FormItem = {
  key: string;
  label: string;
  type: 'text' | 'date' | 'textarea' | 'yesno';
  value: string;
  order: number;
};

export type FormItemWithOptions = FormItem & {
  options: Record<string, string>[];
};
