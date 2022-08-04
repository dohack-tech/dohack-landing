import React from "react";
import ButtonSubmit from "../button-submit";
import NumberFormat from "react-number-format";
import FileInput from "./file-input";
import { useTranslation } from "react-i18next";
import { useFormContext, Controller } from "react-hook-form";
import useSubmitContactForm from "./useSubmitContactForm";
import { useRouter } from "next/router";
import WindowDialog from "../window-dialog";

interface BudgetFormData {
  name: string;
  email: string;
  company: string;
  budget: string;
  description: string;
  file: FileList;
}

export default function BudgetForm() {
  const { t } = useTranslation("budgetForm");
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useFormContext<BudgetFormData>();
  const router = useRouter();
  const [submitContactForm, isLoading, status, resetStatus] =
    useSubmitContactForm<BudgetFormData>("budget");

  return (
    <>
      <form
        className="w-full flex flex-wrap justify-between items-start"
        onSubmit={handleSubmit(submitContactForm)}
      >
        <div className="w-full flex justify-between flex-wrap lg:w-[60%]">
          <label
            className={`w-full label-col lg:w-[45%] ${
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
              {...register("name", { required: t("This field is required") })}
            />
            <p className="mt-1 text-sm text-red-500">{errors?.name?.message}</p>
          </label>
          <label
            className={`w-full label-col lg:w-[45%] ${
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
              placeholder={t("ejemplo@mail.com")}
              type="text"
              {...register("email", {
                required: t("This field is required"),
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: t("Invalid email address"),
                },
              })}
            />
            <p className="mt-1 text-sm text-red-500">
              {errors?.email?.message}
            </p>
          </label>
          <label
            className={`w-full label-col lg:w-[45%] ${
              errors?.company?.message ? "text-red-500" : ""
            }`}
            htmlFor="company"
          >
            <span>{t("My company name is")}</span>
            <input
              id="company"
              className={`input-white ${
                errors?.company?.message ? "input-with-error " : ""
              }`}
              placeholder={t("Lionel Enterprise, Inc")}
              type="text"
              {...register("company", {
                required: t("This field is required"),
              })}
            />
            <p className="mt-1 text-sm text-red-500">
              {errors?.company?.message}
            </p>
          </label>
          <label
            className={`w-full label-col lg:w-[45%] ${
              errors?.budget?.message ? "text-red-500" : ""
            }`}
            htmlFor="budget"
          >
            <span>{t("My budget is around")}</span>
            <Controller
              name="budget"
              control={control}
              rules={{ required: t("This field is required") }}
              render={({ field }) => (
                <NumberFormat
                  {...field}
                  className={`input-white ${
                    errors?.budget?.message ? "input-with-error " : ""
                  }`}
                  thousandSeparator=","
                  prefix="$ "
                  placeholder={t("$ 1,00")}
                />
              )}
            />
            <p className="mt-1 text-sm text-red-500">
              {errors?.budget?.message}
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
              {...register("description", {
                required: t("This field is required"),
              })}
            ></textarea>
            <p className="mt-1 text-sm text-red-500">
              {errors?.description?.message}
            </p>
          </label>
        </div>
        <FileInput name="file" />
        <ButtonSubmit light disabled={isLoading}>
          {t("Send 🚀")}
        </ButtonSubmit>
      </form>
      <WindowDialog
        isOpen={!!status}
        onClose={() => {
          if (status === "success") {
            router.push("/");
            return;
          } else {
            resetStatus();
          }
        }}
      >
        <p>
          {status === "success"
            ? "Thank you for your interest, we will contact you soon!"
            : "Hey, it looks like something went wrong! Try to send us your request again!"}
        </p>
      </WindowDialog>
    </>
  );
}
