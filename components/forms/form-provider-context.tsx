import React from "react";
import { useForm, FormProvider } from "react-hook-form";

export default function FormProviderContext({ children }) {
  const methods = useForm();

  return <FormProvider {...methods}>{children}</FormProvider>;
}
