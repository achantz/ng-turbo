import { Injectable } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { FormItem } from './formItem.type';

@Injectable({
  providedIn: 'root',
})
export class DynamicFormBuilder {
  constructor() {}

  toFormGroup(items: FormItem[]) {
    const group: any = {};

    items.forEach((item) => {
      group[item.key] = new FormControl('');
    });

    return new FormGroup(group);
  }

  toFormControl(item: FormItem) {
    return { key: item.key, control: new FormControl('') };
  }
}
