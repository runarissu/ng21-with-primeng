import { Component, computed } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FieldType, FormlyModule } from '@ngx-formly/core';
import { TableModule } from 'primeng/table';
import { InputText } from 'primeng/inputtext';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';

export interface TableHeader {
    key: string;
    label: string;
    style?: any;
}

@Component({
    selector: 'formly-field-table',
    template: `
        <p-table
            #dt
            stripedRows
            [value]="data()"
            [style]="tableStyle()"
            [paginator]="paginator()"
            [rows]="rows()"
            [globalFilterFields]="globalFilterFields()"
            [rowsPerPageOptions]="rowsPerPageOptions()"
            [size]="size()"
            [scrollHeight]="scrollHeight()"
        >
            @if (search()) {
                <ng-template pTemplate="caption">
                    <div class="flex">
                        <p-iconfield class="ml-auto">
                            <p-inputicon class="pi pi-search" />
                            <input
                                pInputText
                                type="text"
                                (input)="dt.filterGlobal($event.target.value, 'contains')"
                                placeholder="Search keyword"
                            />
                        </p-iconfield>
                    </div>
                </ng-template>
            }
            <ng-template pTemplate="header">
                <tr [style]="headerRowStyle()">
                    @for (headerItem of header(); track $index) {
                        @if (sort()) {
                            <th
                                [pSortableColumn]="headerItem.key"
                                [style]="{...headerRowStyle(), ...headerItem.style}"
                            >
                                <div class="flex items-center gap-2">
                                    {{ headerItem.label }}
                                    <p-sortIcon [field]="headerItem.key" />
                                </div>
                            </th>
                        } @else {
                            <th [style]="{...headerRowStyle(), ...headerItem.style}">
                                <div class="flex items-center gap-2">
                                    {{ headerItem.label }}
                                </div>
                            </th>
                        }
                    }
                </tr>
            </ng-template>
            <ng-template pTemplate="body" let-item>
                <tr [style]="rowStyle()">
                    @for (headerItem of header(); track $index) {
                        <td [id]="headerItem.key">
                            {{ item[headerItem.key] }}
                        </td>
                    }
                </tr>
            </ng-template>
        </p-table>
    `,
    imports: [
        FormlyModule,
        TableModule,
        ReactiveFormsModule,
        FormsModule,
        InputText,
        IconField,
        InputIcon,
    ],
})
export class FormlyTableFieldComponent extends FieldType {
    readonly header = computed(() => (this.props?.['header'] as TableHeader[]) ?? []);
    readonly globalFilterFields = computed(() => this.header().map((headerItem) => headerItem.key));
    readonly data = computed(() => {
        const key = this.key as string;
        return (this.model?.[key] as any[]) ?? [];
    });
    readonly headerRowStyle = computed(() => this.props?.['headerRowStyle'] ?? {});
    readonly rowStyle = computed(() => this.props?.['rowStyle'] ?? {});
    readonly paginator = computed(() => this.props?.['paginator'] ?? false);
    readonly rows = computed(() => this.props?.['rows'] ?? 10);
    readonly rowsPerPageOptions = computed(() => this.props?.['rowsPerPageOptions'] ?? [10, 20, 50]);
    readonly tableStyle = computed(() => this.props?.['tableStyle'] ?? {});
    readonly sort = computed(() => this.props?.['sort'] ?? false);
    readonly search = computed(() => this.props?.['search'] ?? false);
    readonly size = computed(() => this.props?.['size'] ?? undefined);
    readonly scrollHeight = computed(() => this.props?.['scrollHeight'] ?? undefined);
}
