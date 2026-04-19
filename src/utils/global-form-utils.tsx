import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { FormFields, ResponsiveWidth, FormFieldWidth } from "../types/form-types";

const getFieldWidth = (width: ResponsiveWidth | FormFieldWidth | undefined) => {
    if (!width) return '';
    if (typeof width === 'string') return width;

    // If width is an object, we need to convert it to Tailwind classes
    let classes = '';
    if (width.base) classes += ` ${width.base}`;
    if (width.sm) classes += ` sm:${width.sm}`;
    if (width.md) classes += ` md:${width.md}`;
    if (width.lg) classes += ` lg:${width.lg}`;
    if (width.xl) classes += ` xl:${width.xl}`;
    
    return classes.trim();
}

export const renderFormField = (field: FormFields, defaultFieldStyle: string, register: UseFormRegister<any>, error: FieldErrors, isSubmitting: boolean) => {
    const fieldWidth = getFieldWidth(field.width);
    switch (field.type) {
        case 'select':
            return (
                <div className={`${fieldWidth} flex flex-col gap-1`} key={field.name}>
                    {field.label && <label htmlFor={field.name}>{field.label}</label>}
                    <select key={field.name} defaultValue={field.default} className={`${field._className || defaultFieldStyle}`} required={field.required} {...register(field.name)}>
                        {
                            field.options?.map(option => (
                                <option key={option.value} value={option.value}>{option.label}</option>
                            ))
                        }
                        {error && Object.keys(error).includes(field.name) ? <p className="text-red-500 text-sm">{error[field.name]?.message as string}</p> : ""}
                    </select>
                </div>
            )
        case 'radio':
            return (
                <div className={`${fieldWidth} flex flex-col gap-1`} key={field.name}>
                    {field.label && <label>{field.label}</label>}
                    <div className="flex gap-4 flex-wra text-sm">
                        {
                            field.options?.map(option => (
                                <label key={option.value} className="flex items-center gap-1 border border-zinc-200 rounded-full px-2 py-1">
                                    <input {...register(field.name)} type="radio" name={field.name} value={option.value} required={field.required} />
                                    {option.label}
                                </label>
                            ))
                        }
                        {error && Object.keys(error).includes(field.name) ? <p className="text-red-500 text-sm">{error[field.name]?.message as string}</p> : ""}
                    </div>
                </div>
            )
        case 'checkbox':
            return (
                <div className={`${fieldWidth} flex flex-col gap-1`} key={field.name}>
                    {field.label && <label>{field.label}</label>}
                    <div className="flex gap-4 flex-wrap text-sm">
                        {
                            field.options?.map(option => (
                                <label key={option.value} className="flex items-center gap-1 border border-zinc-200 rounded-full px-2 py-1">
                                    <input {...register(field.name)} type="checkbox" name={field.name} value={option.value} />
                                    {option.label}
                                </label>
                            ))
                        }
                        {error && Object.keys(error).includes(field.name) ? <p className="text-red-500 text-sm">{error[field.name]?.message as string}</p> : ""}
                    </div>
                </div>
            )   
        case 'textarea':
            return (
                <div className={`${fieldWidth} flex flex-col gap-1`} key={field.name}>
                    {field.label && <label htmlFor={field.name}>{field.label}</label>}
                    <textarea {...register(field.name)} key={field.name} name={field.name} defaultValue={field.default} className={`${field._className || defaultFieldStyle} resize-none`} placeholder={field.placeholder} required={field.required} />
                    {error && Object.keys(error).includes(field.name) ? <p className="text-red-500 text-sm">{error[field.name]?.message as string}</p> : ""}
                </div>
            )
        case 'submit':
            return (
                <div className={`${isSubmitting ? fieldWidth + 'bg-zinc-400' : fieldWidth} flex flex-col gap-1`} key={field.name}>
                    <button disabled={isSubmitting} type="submit" className={`${field._className || defaultFieldStyle} flex justify-center items-center`}>
                        {!isSubmitting ? field.label || 'Submit' : <p className="w-4 h-4 p-1 border-2 border-t-0 animate-spin rounded-full"></p>}
                    </button>
                </div>
            )
        default:            
            return (
                <div className={`${fieldWidth} flex flex-col gap-1`} key={field.name}>
                    {field.label && <label htmlFor={field.name}>{field.label}</label>}
                    <input {...register(field.name)} key={field.name} name={field.name} defaultValue={field.default} min={field.min} max={field.max} type={field.type} className={`${field._className || defaultFieldStyle}`} placeholder={field.placeholder} required={field.required} />
                    {error && Object.keys(error).includes(field.name) ? <p className="text-red-500 text-sm">{error[field.name]?.message as string}</p> : ""}
                </div>
            );
    }
}