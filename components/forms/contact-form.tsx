import React, { useState } from "react";
import ButtonSubmit from "../button-submit";
import FileInput from "./file-input";
import { useTranslation } from "react-i18next";

export default function ContactForm() {
  const { t } = useTranslation("contact-form");
  const [ContactFormState, setContactFormState] = useState({
    name: {
      value: "",
      hasError: false,
      errorMessage: "",
    },
    email: {
      value: "",
      hasError: false,
      errorMessage: "",
    },
    description: {
      value: "",
      hasError: false,
      errorMessage: "",
    },
    file: {
      value: {
        name: "",
      },
      hasError: false,
      errorMessage: "",
    },
  });

  const onChangeHandler = (event) => {
    event.preventDefault();
    let { value, name } = event.target;
    setContactFormState((prevState) => {
      return {
        ...prevState,
        [name]: {
          ...prevState[name],
          value,
        },
      };
    });
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();
    alert("Enviando Formulario");
  };

  return (
    <form
      className="w-full max-w-[924px] flex flex-wrap justify-between items-start"
      onSubmit={onSubmitHandler}
    >
      <div className="w-full flex justify-between flex-wrap lg:w-[60%]">
        <label className="label-col w-full" htmlFor="name">
          <span>{t("My name is")}</span>
          <input
            id="name"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={ContactFormState.name.value}
            className="input-white"
            placeholder={t("Lionel Messi")}
            name="name"
            type="text"
          />
        </label>
        <label className="label-col w-full" htmlFor="email">
          <span>{t("Email")}</span>
          <input
            id="email"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={ContactFormState.email.value}
            className="input-white"
            placeholder={t("example@mail.com")}
            name="email"
            type="text"
          />
        </label>
        <label className="label-col w-full" htmlFor="description">
          <span>{t("Tell us about what you want to know")}</span>
          <input
            id="description"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={ContactFormState.description.value}
            className="input-white"
            placeholder={t("Write here what's on your mind")}
            name="description"
            type="text"
          />
        </label>
      </div>
      <FileInput fileName={ContactFormState.file.value.name} />
      <ButtonSubmit light>{t("Send 🚀")}</ButtonSubmit>
    </form>
  );
}
