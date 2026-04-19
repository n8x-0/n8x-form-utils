import { useState } from "react";
import { FormContext } from "./context";
import { type Mode, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z, type ZodTypeAny } from "zod/v3";

interface FormContextProviderProps {
  children: React.ReactNode
}
const FormContextProvider = ({ children }: FormContextProviderProps) => {
  const [validationSchema, setValidationSchema] = useState<ZodTypeAny>(z.object({}));
  const [mode, setMode] = useState<Mode>("onChange");

  const formUtils = useForm({
    resolver: zodResolver(validationSchema),
    mode: mode
  });

  const formData = {
    formUtils,
    setValidationSchema,
    setMode
  }
  return (
    <FormContext.Provider value={formData}>
      {children}
    </FormContext.Provider>
  )
}

export default FormContextProvider