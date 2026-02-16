import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FieldType, FormlyModule } from '@ngx-formly/core';
import { MultiSelectModule } from 'primeng/multiselect';

@Component({
    selector: 'formly-field-multiselect',
    template: `
        <p-multiSelect
            [formControl]="$any(formControl)"
            [formlyAttributes]="field"
            [options]="$any(props.options ?? [])"
            [placeholder]="$any(props.placeholder)"
            [optionLabel]="$any(props['optionLabel'] ?? 'label')"
            [optionValue]="$any(props['optionValue'] ?? 'value')"
            [display]="$any(props['display'] ?? 'chip')"
            [filter]="true"
        ></p-multiSelect>
    `,
    imports: [FormlyModule, MultiSelectModule, ReactiveFormsModule],
})
export class FormlyMultiSelectFieldComponent extends FieldType {}
