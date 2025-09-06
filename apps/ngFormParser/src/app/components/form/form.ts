import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  UntypedFormBuilder,
  Validators,
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map, Observable, startWith } from 'rxjs';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { camelCase } from 'lodash-es';
import { DynamicFormBuilder } from './dynamic-form-builder';
import { FormItem } from './formItem.type';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule, AsyncPipe, JsonPipe],
  templateUrl: './form.html',
  styleUrl: './form.scss',
})
export class Form implements OnInit {
  rows$: Observable<number>;
  private _dynamicFormBuilder = inject(DynamicFormBuilder);
  private templateText = `{{ First name | text }}\n{{ Last name | text }}\n{{ Birthday | date }}\n{{ Are you human | yesno }}\n{{ Explain where you're from | textarea }}`;

  formGroup = new FormBuilder().nonNullable.group({
    template: this.templateText,
  });

  userInputFormGroup = new UntypedFormBuilder().group({});
  mappedSlugs: FormItem[] = [];

  constructor() {
    this.rows$ = this.formGroup.valueChanges.pipe(
      takeUntilDestroyed(),
      startWith({ template: this.templateText }),
      map(({ template }) => {
        // console.log(template);
        const regex = new RegExp(/\n/, 'g');
        const count = (template?.match(regex) || []).length + 1;

        // console.log(count);

        return count;
      })
    );
  }

  ngOnInit(): void {
    return;
  }

  handleParse() {
    // console.log('handleParse');
    const { template } = this.formGroup.value;

    const slugs = this.parseStringForSlugs(template);

    slugs?.forEach((slug) => {
      this.createAndAddControl(slug[0], slug[1]);
    });
  }

  parseStringForSlugs(text: string | undefined) {
    if (!text) return;

    // console.log(text);
    const regex = new RegExp(/{{\s*([^}]*)\s*}}/, 'g');

    const matches = text.match(regex);
    // console.log(matches);

    if (!matches) return;

    const slugs = matches.map((m) => {
      const cleaned = m.replace(/{{/g, '').replace(/}}/g, '').trim();
      const split = cleaned.split('|').map((s) => s.trim());
      // console.log(cleaned);
      // console.log(split);

      return split;
    });

    this.mappedSlugs = this.mapSlugToFormItem(slugs);
    console.log(this.mappedSlugs);

    this.mappedSlugs?.forEach((slug) => {
      this.userInputFormGroup.addControl(
        slug.key,
        new FormControl('', { validators: Validators.required })
      );
    });

    return slugs;
  }

  createAndAddControl(label: string, type: string) {
    const camelCaseLabel = camelCase(label);

    console.log(camelCaseLabel);
  }

  mapSlugToFormItem(slugs: string[][]) {
    return slugs.map((s, i) => {
      return {
        key: camelCase(s[0]),
        label: s[0],
        value: '',
        type: s[1],
        order: i,
      } as FormItem;
    });
  }

  handleReset() {
    this.mappedSlugs = [];
    this.userInputFormGroup = new FormGroup({});
  }

  handleSubmit() {}
}
