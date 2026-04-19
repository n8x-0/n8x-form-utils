import type { ZodTypeAny } from "zod/v3";

export enum EDefaultFieldStyles {
    CLEAN = `
        w-full
        bg-white
        border border-zinc-300
        rounded-lg
        px-4 py-2.5
        text-sm
        text-zinc-800
        placeholder:text-zinc-400
        outline-none
        transition-all
        focus:border-zinc-900
        focus:ring-2
        focus:ring-zinc-900/10
    `,
    SOFT_GLASS = `
        w-full
        bg-zinc-50
        border border-zinc-200
        rounded-xl
        px-4 py-2.5
        text-sm
        text-zinc-800
        placeholder:text-zinc-400
        outline-none
        transition-all duration-200
        focus:bg-white
        focus:border-zinc-900
        focus:ring-4
        focus:ring-zinc-900/5
    `,
    DARK = `
        w-full
        bg-zinc-900
        border border-zinc-700
        rounded-lg
        px-4 py-2.5
        text-sm
        text-zinc-100
        placeholder:text-zinc-500
        outline-none
        transition-all
        focus:border-zinc-400
        focus:ring-2
        focus:ring-zinc-400/20
    `,
    FLOATING_LABEL = `
        peer
        w-full
        bg-transparent
        border-b border-zinc-300
        px-0 py-2
        text-sm
        text-zinc-800
        placeholder-transparent
        outline-none
        transition-all
        focus:border-zinc-900
    `
}

export enum FormFieldTypes {
    TEXT = 'text',
    NUMBER = 'number',
    EMAIL = 'email',
    PASSWORD = 'password',
    SELECT = 'select',
    RADIO = 'radio',
    CHECKBOX = 'checkbox',
    TEXTAREA = 'textarea',
    DATE = 'date',
    FILE = 'file',
    SUBMIT = 'submit',
    IP = 'ip',
}

export enum FormFieldWidth {
    FULL = 'col-span-4',
    HALF = 'col-span-2',
    THIRD = 'col-span-3',
    QUARTER = 'col-span-1',
}

/**
 * Breakpoint sizes for responsive design
 * sm: 640px (small mobile)
 * md: 768px (tablet)
 * lg: 1024px (desktop)
 * xl: 1280px (large desktop)
 * 2xl: 1536px (extra large)
 */
export enum EResponsiveBreakpoints {
    SM = 'sm',
    MD = 'md',
    LG = 'lg',
    XL = 'xl',
    TWO_XL = '2xl',
}

/**
 * Responsive width configuration
 * Maps breakpoints to FormFieldWidth values
 * Example: { base: QUARTER, md: HALF, lg: FULL }
 */
export type ResponsiveWidth = {
    base?: FormFieldWidth; // Mobile-first (default)
    [EResponsiveBreakpoints.SM]?: FormFieldWidth;
    [EResponsiveBreakpoints.MD]?: FormFieldWidth;
    [EResponsiveBreakpoints.LG]?: FormFieldWidth;
    [EResponsiveBreakpoints.XL]?: FormFieldWidth;
    [EResponsiveBreakpoints.TWO_XL]?: FormFieldWidth;
}

export type FormFields = {
    name: string;
    type: FormFieldTypes;
    validationScheme?: ZodTypeAny
    label?: string;
    placeholder?: string;
    options?: { label: string; value: string }[]; // For select, radio, checkbox types
    min?: number; // For number fields
    max?: number; // For number fields
    required?: boolean;
    width?: FormFieldWidth | ResponsiveWidth; // Can be static or responsive
    watch?: boolean;
    default?: string;
    saveProgress?: boolean;
    _className?: string;
}

export type GroupedFormFields = {
    [key: string]: FormFields[];
};