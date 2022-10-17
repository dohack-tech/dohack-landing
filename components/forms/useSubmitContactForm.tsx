import { useState } from "react";

export default function useSubmitContactForm<
  T extends
    | {
        file: FileList;
      }
    | { [key: string]: string }
>(
  formType: "sounds-like-you" | "budget" | "apply",
  ...extraFields: { field: string; value: string }[]
) {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);
  function submitContactForm({ file, ...data }: T) {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });
    formData.append("file", file[0]);
    formData.append("formType", formType);
    extraFields.forEach((extraField) => {
      formData.append(extraField.field, extraField.value);
    });

    setIsLoading(true);
    setStatus(null);
    fetch("/api/contact-us", {
      method: "POST",
      body: formData,
    })
      .then(() => {
        setStatus("success");
      })
      .catch(() => {
        setStatus("error");
      })
      .then(() => {
        setIsLoading(false);
      });
  }

  function resetStatus() {
    setStatus(null);
  }

  return [submitContactForm, isLoading, status, resetStatus] as const;
}
