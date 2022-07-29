import ButtonSubmit from "../button-submit";
import React, { useState } from "react";
import Image from "next/image";
import documentIcon from "../../public/icons/document.svg";

export default function ContactForm() {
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

  const onChangeFileInputHandler = (event) => {
    event.preventDefault();
    let { files, name } = event.target;
    setContactFormState((prevState) => {
      return {
        ...prevState,
        [name]: {
          ...prevState[name],
          value: files[0],
        },
      };
    });
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();
    // alert("Enviando Formulario");
    fetch("/api/contact-us", { method: "POST" });
  };

  const openFileUploader = (event) => {
    event?.preventDefault();
    let inputFile = document.querySelector(
      "#inputDocumentFile"
    ) as HTMLElement | null;
    inputFile?.click();
  };

  const toggleBorders = () => {
    let docContainer = document.querySelector(".docContainer");
    docContainer.classList.toggle("border-[#91EE75]");
  };

  const onDropHandler = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setContactFormState((prevState) => {
      return {
        ...prevState,
        file: {
          ...prevState.file,
          value: event.dataTransfer.files[0],
        },
      };
    });
    let docContainer = document.querySelector(".docContainer");
    docContainer.classList.remove("border-[#91EE75]");
    return false;
  };

  return (
    <form
      className="w-full max-w-[924px] flex flex-wrap justify-between items-start"
      onSubmit={onSubmitHandler}
    >
      <div className="w-full flex justify-between flex-wrap lg:w-[60%]">
        <label className="label-col w-full" htmlFor="name">
          <span>My name is</span>
          <input
            id="name"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={ContactFormState.name.value}
            className="input-white"
            placeholder="Lionel Messi"
            name="name"
            type="text"
          />
        </label>
        <label className="label-col w-full" htmlFor="email">
          <span>Email</span>
          <input
            id="email"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={ContactFormState.email.value}
            className="input-white"
            placeholder="ejemplo@mail.com"
            name="email"
            type="text"
          />
        </label>
        <label className="label-col w-full" htmlFor="description">
          <span>Tell us about what you want to know</span>
          <input
            id="description"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={ContactFormState.description.value}
            className="input-white"
            placeholder="Write here what’s on your mind"
            name="description"
            type="text"
          />
        </label>
      </div>
      <div className="w-full mb-5 lg:ml-[32px] lg:w-[35%] lg:mb-0">
        <h3 className="font-regular mb-[10px] text-2xl lg:text-3xl">
          Add your Doc👇​​
        </h3>
        <p className="text-base font-regular">We accept</p>
        <p className="text-base font-regular">
          PDF, DOC, DOCX, JPG and PNG files
        </p>
        <button
          className="docContainer"
          type="button"
          onClick={openFileUploader}
          onDragOver={(event) => event.preventDefault()}
          onDragEnter={toggleBorders}
          onDragLeave={toggleBorders}
          onDrop={onDropHandler}
        >
          <Image
            className="pointer-events-none select-none"
            width={61}
            height={61}
            src={documentIcon}
            alt="icon document input"
          />
        </button>
        <input
          id="inputDocumentFile"
          onChange={onChangeFileInputHandler}
          name="file"
          className="hidden"
          type="file"
        />
        <p className="mt-2 text-highlight">
          {ContactFormState.file.value.name}
        </p>
      </div>
      <ButtonSubmit light>Send 🚀</ButtonSubmit>
    </form>
  );
}
