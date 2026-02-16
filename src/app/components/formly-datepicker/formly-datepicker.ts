import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FieldType, FormlyModule } from '@ngx-formly/core';
import { DatePickerModule } from 'primeng/datepicker';

@Component({
    selector: 'formly-field-datepicker',
    template: `
        <p-datePicker
            [formControl]="$any(formControl)"
            [formlyAttributes]="field"
            [placeholder]="$any(props.placeholder)"
            [showIcon]="$any(props['showIcon'] ?? true)"
            [dateFormat]="$any(props['dateFormat'])"
        ></p-datePicker>
    `,
    imports: [DatePickerModule, FormlyModule, ReactiveFormsModule],
})
export class FormlyDatepickerFieldComponent extends FieldType {}
