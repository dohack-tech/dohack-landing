import React, { useState, useRef } from "react";
import Image from "next/image";
import documentIcon from "../../public/icons/document.svg";
import { useTranslation } from "react-i18next";
import { useFormContext, Controller } from "react-hook-form";

export default function FileInput() {
  const {
    setValue,
    formState: { errors },
    watch,
    control,
  } = useFormContext();
  const filesValue = watch("file");
  const { t } = useTranslation("file-input");
  const inputRef = useRef<HTMLInputElement | undefined>();
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const openFileUploader = (event) => {
    event?.preventDefault();
    inputRef.current?.click();
  };

  const onDropHandler = (event) => {
    event.preventDefault();
    event.stopPropagation();
    console.log(event.dataTransfer.files[0]);
    setValue("file", event.dataTransfer.files);
    setIsDraggingOver(false);
    return false;
  };

  return (
    <div className="w-full mb-5 lg:ml-[32px] lg:w-[35%] lg:mb-0">
      <h3 className="font-regular mb-[10px] text-2xl lg:text-3xl">
        {t("Add your Doc👇")}
      </h3>
      <p className="text-base font-regular">{t("We accept")}</p>
      <p className="text-base font-regular">
        {t("PDF, DOC, DOCX, JPG and PNG files")}
      </p>
      <button
        className={`outline-none cursor-pointer transition-all flex items-center justify-center w-full h-[156px] border-[2px] border-dashed border-white mt-[25px] hover:border-[#91EE75] focus:border-[#91EE75] lg:w-[108px] ${
          isDraggingOver ? "border-[#91EE75]" : ""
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
      <Controller
        name="file"
        control={control}
        rules={{ required: "This field is required" }}
        render={({ field }) => (
          <input
            {...field}
            className="hidden"
            multiple={false}
            type="file"
            accept=".pdf,.doc,.docx,.png,.jpg"
            ref={inputRef}
          />
        )}
      />
      <p className="mt-2 text-highlight">
        {filesValue !== undefined ? filesValue?.name : ""}
      </p>
      <p className="mt-1 text-sm text-red-500">{t(errors.file?.message)}</p>
    </div>
  );
}
