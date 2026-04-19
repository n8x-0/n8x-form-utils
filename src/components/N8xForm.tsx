import { EDefaultFieldStyles, type FormFields, type GroupedFormFields } from "../types/form-types"
import { renderFormField } from "../utils/global-form-utils";
import { useContext, useEffect, useMemo, useRef } from "react";
import { FormContext, type FormContextType } from "../context/FormContext/context";
import z from "zod/v3";
import { type Mode } from "react-hook-form";
import { deleteLocalStorage, getLocalStorage, setLocalStorage } from "../utils/localStorage-service";

/**
 * Props for the Form component
 * 
 * @property name - Unique identifier for the form (must be unique)
 * @property fields - Form field configuration
 * @property defaultFieldStyles - Default styling for fields
 * @property onSubmit - Callback triggered on form submission
 * @property mode - Form mode (controlled/uncontrolled)
 */

interface FormProps {
    name: string // must be unique, used for form persistence and other internal operations
    fields?: FormFields[] | GroupedFormFields
    defaultFieldStyles?: EDefaultFieldStyles | string
    onSubmit: (props: any) => void
    mode?: Mode
    children?: React.ReactNode
}

const N8xForm = ({ name, fields, defaultFieldStyles, onSubmit, mode = "onChange", children }: FormProps) => {
    const { setMode, formUtils, setValidationSchema } = useContext(FormContext) as FormContextType
    const { register, handleSubmit, formState: { errors, isSubmitting }, setValue, watch } = formUtils;
    const prevRef = useRef("")

    // form defaults / init 
    const groups = Object.keys(fields!);
    const isGroupedFields = !Array.isArray(fields);
    let defaultFieldStyle = defaultFieldStyles || EDefaultFieldStyles.SOFT_GLASS;

    // form handling
    const normalizedFields = useMemo(() => {
        return isGroupedFields ? groups.flatMap(groupName => fields![groupName]) : fields;
    }, [fields, isGroupedFields, groups]);

    const schema = useMemo(() => {
        const validationSchema = Object.fromEntries(
            normalizedFields.filter(
                (dat): dat is typeof dat & { validationScheme: z.ZodTypeAny } => !!dat.validationScheme
            ).map(dat => [dat.name, dat.validationScheme]));

        return z.object(validationSchema);
    }, [normalizedFields]);

    // watch fields with saveProgress enabled for auto-saving form progress in localStorage
    const fieldsToWatch = normalizedFields.filter(dat => dat.saveProgress).map(dat => dat.name);
    const watching = watch(fieldsToWatch);

    useEffect(() => {
        setValidationSchema(schema)
        setMode(mode || "onChange")
    }, [schema, mode])

    useEffect(() => {
        const stored = getLocalStorage(name) || {}
        normalizedFields.forEach((field) => {
            setValue(field.name, stored[field.name] ?? "")
        })
        formUtils.reset(stored)
    }, [fields, formUtils, name, normalizedFields])

    // Save Progreess
    useEffect(() => {
        if (fieldsToWatch.length === 0) return
        const current = JSON.stringify(watching)

        if (current !== prevRef.current) {
            const timeout = setTimeout(() => {
                prevRef.current = current
                console.log("Saving Progress")
                setLocalStorage(name, Object.fromEntries(
                    fieldsToWatch.map((field, i) => [field, watching[i]])
                ))
            }, 2000)

            return () => clearTimeout(timeout)
        }
    }, [watching])

    return (
        <div className="w-full py-4">
            <form className="grid grid-cols-4 gap-4" onSubmit={handleSubmit((data) => {
                deleteLocalStorage(name) // clear saved progress on submit
                onSubmit(data)
            })}>
                {!isGroupedFields ?
                    fields.map((field: FormFields) => renderFormField(field, defaultFieldStyle, register, errors, isSubmitting))
                    :
                    groups.map((groupName, index) => (
                        <div key={index} className=" grid grid-cols-4 gap-4 col-span-4">
                            <h1 className="col-span-4 border-b border-zinc-200 py-2 text-xl">{groupName}</h1>
                            {
                                fields![groupName].map((field: FormFields) => renderFormField(field, defaultFieldStyle, register, errors, isSubmitting))
                            }
                        </div>
                    ))
                }
                <div className="col-span-4">
                    {children}
                </div>
            </form>
        </div>
    )
}

export default N8xForm