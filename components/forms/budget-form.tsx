import React, { useState } from "react";
import ButtonSubmit from "../button-submit";
import FileInput from "./file-input";
import NumberFormat from "react-number-format";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";

export default function BudgetForm() {
  const { t } = useTranslation("budget-form");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => console.log(data);

  return (
    <form
      className="w-full flex flex-wrap justify-between items-start"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="w-full flex justify-between flex-wrap lg:w-[60%]">
        <label
          className={`w-full label-col lg:w-[45%] ${
            errors.name?.message ? "!text-red-500" : ""
          }`}
          htmlFor="name"
        >
          <span>{t("My name is")}</span>
          <input
            id="name"
            className={`input-white ${
              errors.name?.message ? "!border-red-500" : ""
            }`}
            placeholder={t("Lionel Messi")}
            type="text"
            {...register("name", { required: "This field is required" })}
          />
          <p className="mt-1 text-sm text-red-500">{t(errors.name?.message)}</p>
        </label>
        <label
          className={`w-full label-col lg:w-[45%] ${
            errors.name?.message ? "!text-red-500" : ""
          }`}
          htmlFor="email"
        >
          <span>{t("Email")}</span>
          <input
            id="email"
            className={`input-white ${
              errors.name?.message ? "!border-red-500" : ""
            }`}
            placeholder={t("ejemplo@mail.com")}
            type="text"
            {...register("email", { required: "This field is required" })}
          />
          <p className="mt-1 text-sm text-red-500">
            {t(errors.email?.message)}
          </p>
        </label>
        <label
          className={`w-full label-col lg:w-[45%] ${
            errors.name?.message ? "!text-red-500" : ""
          }`}
          htmlFor="company"
        >
          <span>{t("My company name is")}</span>
          <input
            id="company"
            className={`input-white ${
              errors.name?.message ? "!border-red-500" : ""
            }`}
            placeholder={t("Lionel Enterprise, Inc")}
            type="text"
            {...register("company", { required: "This field is required" })}
          />
          <p className="mt-1 text-sm text-red-500">
            {t(errors.company?.message)}
          </p>
        </label>
        <label className="w-full label-col lg:w-[45%]" htmlFor="budget">
          <span>{t("My budget is around")}</span>
          <NumberFormat
            id="budget"
            className={`input-white ${
              errors.name?.message ? "!border-red-500" : ""
            }`}
            thousandSeparator=","
            prefix="$ "
            placeholder={t("$ 1,00")}
            {...register("budget", { required: "This field is required" })}
          />
          <p className="mt-1 text-sm text-red-500">
            {t(errors.budget?.message)}
          </p>
        </label>
        <label className="label-col w-full" htmlFor="description">
          <span>{t("Tell us about your project or idea")}</span>
          <input
            id="description"
            className={`input-white ${
              errors.name?.message ? "!border-red-500" : ""
            }`}
            placeholder={t("Write here what's on your mind")}
            type="text"
            {...register("description", { required: "This field is required" })}
          />
          <p className="mt-1 text-sm text-red-500">
            {t(errors.description?.message)}
          </p>
        </label>
      </div>
      <FileInput />
      <ButtonSubmit light>{t("Send 🚀")}</ButtonSubmit>
    </form>
  );
}
