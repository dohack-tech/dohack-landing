import React, { useState, useRef } from "react";
import Image from "next/image";
import documentIcon from "../../public/icons/document.svg";
import { useTranslation } from "react-i18next";
import { useFormContext } from "react-hook-form";

export default function FileInput({
  name,
  label,
}: {
  name: string;
  label?: string;
}) {
  const {
    register,
    setValue,
    setError,
    resetField,
    formState: { errors },
    watch,
  } = useFormContext();
  const filesValue = watch(name);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const { t } = useTranslation("fileInput");
  const inputRef = useRef<HTMLInputElement | undefined>();

  const openFileUploader = (event) => {
    event?.preventDefault();
    inputRef.current?.click();
  };

  const onDropHandler = (event) => {
    event.preventDefault();
    event.stopPropagation();
    resetField(name);
    const file = event.dataTransfer.files[0];
    const extensions = ["pdf", "doc", "docx", "jpg", "png"];
    setIsDraggingOver(false);
    if (!extensions.some((extension) => file?.type.includes(extension)))
      return setError("file", {
        type: "custom",
        message: "We only accept PDF, DOC, DOCX, JPG and PNG files",
      });
    if (file?.size >= 25000000)
      return setError("file", {
        type: "custom",
        message: "The file exceeds 25MB",
      });
    setValue(name, event.dataTransfer.files);
    return false;
  };

  const onChangeInputFile = (event) => {
    resetField(name);
    const file = event.target.files[0];
    if (file?.size >= 25000000)
      return setError("file", {
        type: "custom",
        message: "The file exceeds 25MB",
      });
    setValue(name, event.target.files);
  };

  return (
    <div className="w-full mb-5 lg:ml-[32px] lg:w-[35%] lg:mb-0">
      <h3 className="font-regular mb-[10px] text-2xl lg:text-3xl">
        {label || t("Add your Doc👇")}
      </h3>
      <p className="text-base font-regular">{t("We accept")}</p>
      <p className="text-base font-regular">
        {t("PDF, DOC, DOCX, JPG and PNG files")}
      </p>
      <button
        className={`outline-none cursor-pointer transition-all flex items-center justify-center w-full h-[156px] border-[2px] border-dashed border-black mt-[25px] hover:border-green-dohack focus:border-green-dohack lg:w-[108px] ${
          isDraggingOver ? "border-green-dohack" : ""
        }`}
        type="button"
        onClick={openFileUploader}
        onDragOver={(event) => event.preventDefault()}
        onDragEnter={() => setIsDraggingOver(true)}
        onDragLeave={() => setIsDraggingOver(false)}
        onDrop={onDropHandler}
      >
        <Image
          className="pointer-events-none select-none"
          width={61}
          height={61}
          src={documentIcon}
          alt={t("icon document input")}
        />
      </button>
      <input
        className="hidden"
        multiple={false}
        type="file"
        accept=".pdf,.doc,.docx,.png,.jpg"
        {...register(name, { required: t("This field is required") })}
        ref={inputRef}
        onChange={onChangeInputFile}
      />
      <p className="mt-2 text-highlight">
        {filesValue !== undefined ? filesValue[0]?.name : ""}
      </p>
      <p className="mt-1 text-sm text-red-500">
        {errors[name]?.message as unknown as string | undefined}
      </p>
    </div>
  );
}
