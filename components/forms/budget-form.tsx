import NumberFormat from "react-number-format";
import ButtonSubmit from "../button-submit";
import React, { useState } from "react";
import Image from "next/image";
import documentIcon from "../../public/icons/document.svg";

export default function BudgetForm() {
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

  const onChangeFileInputHandler = (event) => {
    event.preventDefault();
    let { files, name } = event.target;
    setBudgetFormState((prevState) => {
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
    alert("Enviando Formulario");
  };

  const openFileUploader = (event) => {
    event?.preventDefault();
    let inputFile = document.querySelector(
      "#inputDocumentFile"
    ) as HTMLElement | null;
    console.log(inputFile);
    inputFile?.click();
  };

  const toggleBorders = () => {
    let docContainer = document.querySelector(".docContainer");
    docContainer.classList.toggle("border-[#91EE75]");
  };

  const onDropHandler = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setBudgetFormState((prevState) => {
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
      className="w-full flex flex-wrap justify-between items-start"
      onSubmit={onSubmitHandler}
    >
      <div className="w-full flex justify-between flex-wrap lg:w-[60%]">
        <label className="w-full label-col lg:w-[45%]" htmlFor="name">
          <span>My name is</span>
          <input
            id="name"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={BudgetFormState.name.value}
            className="input-white"
            placeholder="Lionel Messi"
            name="name"
            type="text"
          />
        </label>
        <label className="w-full label-col lg:w-[45%]" htmlFor="email">
          <span>Email</span>
          <input
            id="email"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={BudgetFormState.email.value}
            className="input-white"
            placeholder="ejemplo@mail.com"
            name="email"
            type="text"
          />
        </label>
        <label className="w-full label-col lg:w-[45%]" htmlFor="company">
          <span>My company name is</span>
          <input
            id="company"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={BudgetFormState.company.value}
            className="input-white"
            placeholder="Lionel Enterprise, Inc"
            name="company"
            type="text"
          />
        </label>
        <label className="w-full label-col lg:w-[45%]" htmlFor="budget">
          <span>My budget is around</span>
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
            placeholder="$ 1,00"
          />
        </label>
        <label className="label-col w-full" htmlFor="description">
          <span>Tell us about your project or idea</span>
          <input
            id="description"
            autoComplete="off"
            autoCorrect="off"
            onChange={onChangeHandler}
            value={BudgetFormState.description.value}
            className="input-white"
            placeholder="Write here what's on your mind"
            name="description"
            type="text"
          />
        </label>
      </div>
      <div className="w-full mb-5 lg:ml-[32px] lg:w-[35%] lg:mb-0">
        <h3 className="font-regular mb-[10px] text-2xl lg:text-3xl">
          Add your Doc👇​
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
          onChange={onChangeFileInputHandler}
          id="inputDocumentFile"
          name="file"
          className="hidden"
          type="file"
        />
        <p className="mt-2 text-highlight">{BudgetFormState.file.value.name}</p>
      </div>
      <ButtonSubmit light>Send 🚀</ButtonSubmit>
    </form>
  );
}
