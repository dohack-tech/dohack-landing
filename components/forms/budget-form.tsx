import React, { useState } from "react";
import ButtonSubmit from "../button-submit";
import FileInput from "./file-input";
import NumberFormat from "react-number-format";
import { useTranslation } from "react-i18next";

export default function BudgetForm() {
  const { t } = useTranslation("budget-form");
  const [BudgetFormState, setBudgetFormState] = useState({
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
    company: {
      value: "",
      hasError: false,
      errorMessage: "",
    },
    budget: {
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
    setBudgetFormState((prevState) => {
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
      className="w-full flex flex-wrap justify-between items-start"
      onSubmit={onSubmitHandler}
    >
      <div className="w-full flex justify-between flex-wrap lg:w-[60%]">
        <label className="w-full label-col lg:w-[45%]" htmlFor="name">
          <span>{t("My name is")}</span>
          <input
            id="name"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={BudgetFormState.name.value}
            className="input-white"
            placeholder={t("Lionel Messi")}
            name="name"
            type="text"
          />
        </label>
        <label className="w-full label-col lg:w-[45%]" htmlFor="email">
          <span>{t("Email")}</span>
          <input
            id="email"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={BudgetFormState.email.value}
            className="input-white"
            placeholder={t("ejemplo@mail.com")}
            name="email"
            type="text"
          />
        </label>
        <label className="w-full label-col lg:w-[45%]" htmlFor="company">
          <span>{t("My company name is")}</span>
          <input
            id="company"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={BudgetFormState.company.value}
            className="input-white"
            placeholder={t("Lionel Enterprise, Inc")}
            name="company"
            type="text"
          />
        </label>
        <label className="w-full label-col lg:w-[45%]" htmlFor="budget">
          <span>{t("My budget is around")}</span>
          <NumberFormat
            name="budget"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={BudgetFormState.budget.value}
            className="input-white"
            id="budget"
            thousandSeparator=","
            prefix="$ "
            placeholder={t("$ 1,00")}
          />
        </label>
        <label className="label-col w-full" htmlFor="description">
          <span>{t("Tell us about your project or idea")}</span>
          <input
            id="description"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={BudgetFormState.description.value}
            className="input-white"
            placeholder={t("Write here what's on your mind")}
            name="description"
            type="text"
          />
        </label>
      </div>
      <FileInput fileName={BudgetFormState.file.value.name} />
      <ButtonSubmit light>{t("Send 🚀")}</ButtonSubmit>
    </form>
  );
}
