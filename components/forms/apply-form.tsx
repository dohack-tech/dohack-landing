import React from "react";
import { useRouter } from "next/router";
import ButtonSubmit from "../button-submit";
import FileInput from "./file-input";
import { useTranslation } from "react-i18next";
import { useFormContext } from "react-hook-form";
import useSubmitContactForm from "./useSubmitContactForm";
import WindowDialog from "../window-dialog";

interface ApplyFormData {
  name: string;
  email: string;
  linkedin: string;
  file: FileList;
}

export default function ApplyForm({ positionSlug }: { positionSlug: string }) {
  const { t } = useTranslation("applyForm");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useFormContext<ApplyFormData>();
  const router = useRouter();
  const [submitContactForm, isLoading, status, resetStatus] =
    useSubmitContactForm<ApplyFormData>("apply", {
      field: "positionID",
      value: positionSlug,
    });

  return (
    <>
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
              errors?.linkedin?.message ? "text-red-500" : ""
            }`}
            htmlFor="linkedin"
          >
            <span>{t("LinkedIn Profile")}</span>
            <input
              id="linkedin"
              className={`input-white ${
                errors?.linkedin?.message ? "input-with-error " : ""
              }`}
              placeholder="https://www.linkedin.com/in/lionelmessi"
              type="text"
              {...register("linkedin", { required: "This field is required" })}
            />
            <p className="mt-1 text-sm text-red-500">
              {t(errors?.linkedin?.message)}
            </p>
          </label>
        </div>
        <FileInput name="file" label={t("Add your CV👇​")} />
        <ButtonSubmit light disabled={isLoading}>
          {t("Send application 🚀")}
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
