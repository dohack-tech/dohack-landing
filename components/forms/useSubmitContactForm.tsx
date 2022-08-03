export default function useSubmitContactForm<
  T extends
    | {
        file: FileList;
      }
    | { [key: string]: string }
>(formType: "contact-us" | "budget") {
  function submitContactForm({ file, ...data }: T) {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });
    formData.append("file", file[0]);
    formData.append("formType", formType);

    fetch("/api/contact-us", {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((res) => alert(JSON.stringify(res, null, 2)));
  }

  return [submitContactForm] as const;
}
