import React from "react";
import ButtonSubmit from "../button-submit";
import FileInput from "./file-input";
import { useTranslation } from "react-i18next";
import { useFormContext } from "react-hook-form";
import useSubmitContactForm from "./useSubmitContactForm";

interface ContactFormData {
  name: string;
  email: string;
  description: string;
  file: FileList;
}

export default function ContactForm() {
  const { t } = useTranslation("contactForm");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useFormContext<ContactFormData>();
  const [submitContactForm] =
    useSubmitContactForm<ContactFormData>("contact-us");

  return (
    <form
      className="w-full max-w-[924px] flex flex-wrap justify-between items-start"
      onSubmit={handleSubmit(submitContactForm)}
    >
      <div className="w-full flex justify-between flex-wrap lg:w-[60%]">
        <label
          className={`w-full label-col ${
            errors?.name?.message ? "text-red-500" : ""
          }`}
          htmlFor="name"
        >
          <span>{t("My name is")}</span>
          <input
            id="name"
            className={`input-white ${
              errors?.name?.message ? "input-with-error " : ""
            }`}
            placeholder={t("Lionel Messi")}
            type="text"
            {...register("name", { required: "This field is required" })}
          />
          <p className="mt-1 text-sm text-red-500">
            {t(errors?.name?.message)}
          </p>
        </label>
        <label
          className={`w-full label-col ${
            errors?.email?.message ? "text-red-500" : ""
          }`}
          htmlFor="email"
        >
          <span>{t("Email")}</span>
          <input
            id="email"
            className={`input-white ${
              errors?.email?.message ? "input-with-error " : ""
            }`}
            placeholder={t("example@mail.com")}
            type="text"
            {...register("email", {
              required: "This field is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: t("Invalid email address"),
              },
            })}
          />
          <p className="mt-1 text-sm text-red-500">
            {t(errors?.email?.message)}
          </p>
        </label>
        <label
          className={`w-full label-col ${
            errors?.description?.message ? "text-red-500" : ""
          }`}
          htmlFor="description"
        >
          <span>{t("Tell us about your project or idea")}</span>
          <textarea
            maxLength={250}
            id="description"
            className={`textarea-white ${
              errors?.description?.message ? "input-with-error " : ""
            }`}
            placeholder={t("Write here what's on your mind")}
            {...register("description", { required: "This field is required" })}
          ></textarea>
          <p className="mt-1 text-sm text-red-500">
            {t(errors?.description?.message)}
          </p>
        </label>
      </div>
      <FileInput name="file" />
      <ButtonSubmit light>{t("Send 🚀")}</ButtonSubmit>
    </form>
  );
}
