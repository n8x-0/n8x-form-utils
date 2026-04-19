import { createContext } from "react";
import type { Mode, useForm } from "react-hook-form";
import type { ZodSchema } from "zod/v3";

export interface FormContextType {
    formUtils: ReturnType<typeof useForm>,
    setValidationSchema: (props: ZodSchema) => void
    setMode: (props: Mode) => void
}

export const FormContext = createContext<FormContextType | null>(null)