import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import { definePreset } from '@primeuix/themes';
import aura from '@primeuix/themes/aura';
import { routes } from './app.routes';
import { withFormlyPrimeNG } from '@ngx-formly/primeng';
import { FormlyMultiSelectFieldComponent } from './components/formly-multiselect/formly-multiselect';
import { FormlyDatepickerFieldComponent } from './components/formly-datepicker/formly-datepicker';
import { FormlyTableFieldComponent } from './components/formly-table/formly-table';
import { provideFormlyCore } from '@ngx-formly/core'
import { withFormlyFieldTextArea } from '@ngx-formly/primeng/textarea';
import { withFormlyFieldDatepicker } from '@ngx-formly/primeng/datepicker';

const Noir = definePreset(aura, {
    semantic: {
        primary: {
            50: '{zinc.50}',
            100: '{zinc.100}',
            200: '{zinc.200}',
            300: '{zinc.300}',
            400: '{zinc.400}',
            500: '{zinc.500}',
            600: '{zinc.600}',
            700: '{zinc.700}',
            800: '{zinc.800}',
            900: '{zinc.900}',
            950: '{zinc.950}'
        },
        colorScheme: {
            light: {
                primary: {
                    color: '{zinc.950}',
                    inverseColor: '#ffffff',
                    hoverColor: '{zinc.700}',
                    activeColor: '{zinc.600}'
                },
            },
            dark: {
                primary: {
                    color: '{zinc.50}',
                    inverseColor: '{zinc.950}',
                    hoverColor: '{zinc.100}',
                    activeColor: '{zinc.200}'
                },
            }
        }
    }
});

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(routes),
        providePrimeNG({
            ripple: false,
            theme: {
                preset: Noir,
                options: {
                    darkModeSelector: '.dark-mode',
                },
            },
        }),
        provideFormlyCore({
            ...withFormlyPrimeNG(),
            types: [
                {
                    name: 'multiselect',
                    component: FormlyMultiSelectFieldComponent,
                },
                {
                    name: 'datepicker',
                    component: FormlyDatepickerFieldComponent,
                },
                {
                    name: 'table',
                    component: FormlyTableFieldComponent,
                },
            ],
        }),
    ],
};
