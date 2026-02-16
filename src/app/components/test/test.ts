import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormlyPrimeNGModule } from '@ngx-formly/primeng';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ReactiveFormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import {
    FormControl,
    Validators,
    AbstractControl,
    ValidationErrors,
    FormGroup,
} from '@angular/forms';
import { FormlyForm, FormlyFieldConfig } from '@ngx-formly/core';
import { TextareaModule } from 'primeng/textarea';

@Component({
    selector: 'app-test',
    templateUrl: './test.html',
    imports: [
        ButtonModule,
        InputTextModule,
        ReactiveFormsModule,
        SelectModule,
        FormlyForm,
        JsonPipe,
        FormlyPrimeNGModule,
        TextareaModule,
    ],
})
export class Test {
    exampleValue = '';
    exampleOptions = [
        { name: 'Option 1', value: '1' },
        { name: 'Option 2', value: '2' },
        { name: 'Option 3', value: '3' },
    ];
    multiSelectOptions = [
        { label: 'Design', value: 'design' },
        { label: 'Development', value: 'development' },
        { label: 'Marketing', value: 'marketing' },
    ];
    selectedOption: { name: string; value: string } = { name: '', value: '' };

    CustomPasswordValidator(control: AbstractControl): ValidationErrors | null {
        return control.value?.length < 8 ? { invalidLength: true } : null;
    }

    testForm = new FormGroup({
        email: new FormControl(undefined, [Validators.required, Validators.email]),
        password: new FormControl(undefined, [Validators.required, this.CustomPasswordValidator]),
    });

    onSubmit(): void {
        this.testForm.markAllAsDirty();
    }

    form = new FormGroup({});
    model = {
        email: 'email@gmail.com',
        consent: false,
        mockData: [
            { code: 1, name: 'Product 1', category: 'Category 1', quantity: 10 },
            { code: 2, name: 'Product 2', category: 'Category 2', quantity: 20 },
            { code: 3, name: 'Product 3', category: 'Category 3', quantity: 30 },
            { code: 4, name: 'Product 4', category: 'Category 4', quantity: 40 },
            { code: 5, name: 'Product 5', category: 'Category 5', quantity: 50 },
            { code: 6, name: 'Product 6', category: 'Category 6', quantity: 60 },
            { code: 7, name: 'Product 7', category: 'Category 7', quantity: 70 },
            { code: 8, name: 'Product 8', category: 'Category 8', quantity: 80 },
            { code: 9, name: 'Product 9', category: 'Category 9', quantity: 90 },
            { code: 10, name: 'Product 10', category: 'Category 10', quantity: 100 },
            { code: 11, name: 'Product 11', category: 'Category 11', quantity: 110 },
            { code: 12, name: 'Product 12', category: 'Category 12', quantity: 120 },
            { code: 13, name: 'Product 13', category: 'Category 13', quantity: 130 },
            { code: 14, name: 'Product 14', category: 'Category 14', quantity: 140 },
            { code: 15, name: 'Product 15', category: 'Category 15', quantity: 150 },
            { code: 16, name: 'Product 16', category: 'Category 16', quantity: 160 },
            { code: 17, name: 'Product 17', category: 'Category 17', quantity: 170 },
            { code: 18, name: 'Product 18', category: 'Category 18', quantity: 180 },
            { code: 19, name: 'Product 19', category: 'Category 19', quantity: 190 },
            { code: 20, name: 'Product 20', category: 'Category 20', quantity: 200 },
            { code: 21, name: 'Product 21', category: 'Category 21', quantity: 210 },
            { code: 22, name: 'Product 22', category: 'Category 22', quantity: 220 },
            { code: 23, name: 'Product 23', category: 'Category 23', quantity: 230 },
            { code: 24, name: 'Product 24', category: 'Category 24', quantity: 240 },
            { code: 25, name: 'Product 25', category: 'Category 25', quantity: 250 },
            { code: 26, name: 'Product 26', category: 'Category 26', quantity: 260 },
            { code: 27, name: 'Product 27', category: 'Category 27', quantity: 270 },
            { code: 28, name: 'Product 28', category: 'Category 28', quantity: 280 },
            { code: 29, name: 'Product 29', category: 'Category 29', quantity: 290 },
            { code: 30, name: 'Product 30', category: 'Category 30', quantity: 300 },
            { code: 31, name: 'Product 31', category: 'Category 31', quantity: 310 },
            { code: 32, name: 'Product 32', category: 'Category 32', quantity: 320 },
            { code: 33, name: 'Product 33', category: 'Category 33', quantity: 330 },
            { code: 34, name: 'Product 34', category: 'Category 34', quantity: 340 },
            { code: 35, name: 'Product 35', category: 'Category 35', quantity: 350 },
            { code: 36, name: 'Product 36', category: 'Category 36', quantity: 360 },
            { code: 37, name: 'Product 37', category: 'Category 37', quantity: 370 },
            { code: 38, name: 'Product 38', category: 'Category 38', quantity: 380 },
            { code: 39, name: 'Product 39', category: 'Category 39', quantity: 390 },
            { code: 40, name: 'Product 40', category: 'Category 40', quantity: 400 },
            { code: 41, name: 'Product 41', category: 'Category 41', quantity: 410 },
            { code: 42, name: 'Product 42', category: 'Category 42', quantity: 420 },
            { code: 43, name: 'Product 43', category: 'Category 43', quantity: 430 },
            { code: 44, name: 'Product 44', category: 'Category 44', quantity: 440 },
            { code: 45, name: 'Product 45', category: 'Category 45', quantity: 450 },
            { code: 46, name: 'Product 46', category: 'Category 46', quantity: 460 },
            { code: 47, name: 'Product 47', category: 'Category 47', quantity: 470 },
            { code: 48, name: 'Product 48', category: 'Category 48', quantity: 480 },
            { code: 49, name: 'Product 49', category: 'Category 49', quantity: 490 },
            { code: 50, name: 'Product 50', category: 'Category 50', quantity: 500 },
        ],
    };
    fields: FormlyFieldConfig[] = [
        {
            fieldGroupClassName: 'flex flex-col gap-3',
            fieldGroup: [
                {
                    key: 'email',
                    type: 'input',
                    props: {
                        label: 'Email address',
                        placeholder: 'Enter email',
                    },
                },
                {
                    key: 'firstName',
                    type: 'input',
                    props: {
                        label: 'First Name',
                    },
                },
                {
                    key: 'gender',
                    type: 'radio',
                    className: 'formly-radio-spacing',
                    props: {
                        label: 'Gender',
                        options: [
                            { value: 'male', label: 'Male' },
                            { value: 'female', label: 'Female' },
                        ],
                    },
                },
                {
                    wrappers: ['form-field'],
                    props: {
                        label: 'Hobbies',
                    },
                    fieldGroup: [
                        {
                            key: 'reading',
                            type: 'checkbox',
                            props: {
                                label: 'Reading',
                                value: 'reading',
                            },
                        },
                        {
                            key: 'gaming',
                            type: 'checkbox',
                            props: {
                                label: 'Gaming',
                                value: 'gaming',
                            },
                        },
                    ],
                },
                {
                    key: 'consent',
                    type: 'select',
                    props: {
                        label: 'Consent',
                        options: [
                            { value: true, label: 'Yes' },
                            { value: false, label: 'No' },
                        ],
                    },
                },
                {
                    key: 'skills',
                    type: 'multiselect',
                    props: {
                        label: 'Skills',
                        placeholder: 'Select skills',
                        options: this.multiSelectOptions,
                    },
                },
                {
                    key: 'birthday',
                    type: 'datepicker',
                    props: {
                        label: 'Birthday',
                        placeholder: 'Enter your birthday',
                    },
                },
                {
                    key: 'mockData',
                    type: 'table',
                    props: {
                        header: [
                            { key: 'code', label: 'Code' },
                            { key: 'name', label: 'Name' },
                            { key: 'category', label: 'Category' },
                            { key: 'quantity', label: 'Quantity' },
                        ],
                        headerRowStyle: {
                            'min-width': '500px',
                        },
                        paginator: true,
                        search: true,
                        scrollHeight: '400px',
                        frozenColumn: ['code', 'name'],
                    },
                },
            ],
        },
    ];
}
