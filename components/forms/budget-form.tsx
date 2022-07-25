import NumberFormat from "react-number-format";
import ButtonSubmit from "../button-submit";
import React, { useState } from "react";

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
    descripcion: {
      value: "",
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
          ...BudgetFormState[name],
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
    <form className="w-full flex justify-between" onSubmit={onSubmitHandler}>
      <div className="flex justify-between flex-wrap w-[70%]">
        <label className="label-col w-[45%]" htmlFor="name">
          <span>My name is</span>
          <input
            id="name"
            onChange={onChangeHandler}
            value={BudgetFormState.name.value}
            className="input-white"
            placeholder="Lionel Messi"
            name="name"
            type="text"
          />
        </label>
        <label className="label-col w-[45%]" htmlFor="email">
          <span>Email</span>
          <input
            id="email"
            onChange={onChangeHandler}
            value={BudgetFormState.email.value}
            className="input-white"
            placeholder="ejemplo@mail.com"
            name="email"
            type="text"
          />
        </label>
        <label className="label-col w-[45%]" htmlFor="company">
          <span>My company name is</span>
          <input
            id="company"
            onChange={onChangeHandler}
            value={BudgetFormState.company.value}
            className="input-white"
            placeholder="Lionel Enterprise, Inc"
            name="company"
            type="text"
          />
        </label>
        <label className="label-col w-[45%]" htmlFor="budget">
          <span>My budget is around</span>
          <NumberFormat
            name="budget"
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
            onChange={onChangeHandler}
            value={BudgetFormState.descripcion.value}
            className="input-white"
            placeholder="Write here what's on your mind"
            name="description"
            type="text"
          />
        </label>
        <ButtonSubmit dark>Send 🚀</ButtonSubmit>
      </div>
      <div>
        <h3 className="text-3xl font-regular mb-[10px]">Add your Doc👇​</h3>
        <p className="text-base font-regular">We accept</p>
        <p className="text-base font-regular">
          PDF, DOC, DOCX, JPG and PNG files
        </p>
        <div className="docContainer flex items-center justify-center w-[108px] h-[156px] border border-dashed border-white mt-[25px]">
          <svg
            width="72"
            height="82"
            viewBox="0 0 72 82"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M44.8125 12.4062H12.4062V69.5938H56.25V23.8438H44.8125V12.4062Z"
              fill="black"
            />
            <path
              d="M48.625 12.4062H46.7188V21.9375H56.25V20.0312H54.3438V18.125H52.4375V16.2188H50.5312V14.3125H48.625V12.4062Z"
              fill="black"
            />
            <g clip-path="url(#clip0_1004_54046)">
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M35.2812 32.4219H33.375V33.375H30.5156V34.3281H27.6562V35.2812H25.75V36.2344H23.8438V44.8125H25.75V40.0469H27.6562V41H28.6094V46.7188H29.5625V47.6719H30.5156V48.625H39.0938V47.6719H40.0469V46.7188H41V41V40.0469H43.8594V39.0938H45.7656V36.2344H43.8594V35.2812H41V34.3281H38.1406V33.375H35.2812V32.4219ZM38.1406 46.7188V45.7656H39.0938V41H38.1406V41.9531H35.2812V42.9062H33.375V41.9531H30.5156V45.7656H31.4688V46.7188H38.1406ZM38.1406 39.0938V40.0469H35.2812V41H33.375V40.0469H30.5156V39.0938H28.6094V38.1406H25.75V37.1875H28.6094V36.2344H30.5156V35.2812H33.375V34.3281H35.2812V35.2812H38.1406V36.2344H41V37.1875H43.8594V38.1406H41V39.0938H38.1406ZM25.75 45.7656H23.8438V48.625H25.75V45.7656Z"
                fill="white"
              />
            </g>
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M10.5 10.5H48.625V12.4062H46.7188V21.9375H56.25V20.0312H58.1562V60.0625H63.875V61.9688H67.6875V63.875H71.5V71.5H10.5V10.5ZM56.25 23.8438H44.8125V12.4062H12.4062V69.5938H56.25V23.8438Z"
              fill="white"
            />
            <path
              d="M54.3438 18.125H56.25V20.0312H54.3438V18.125Z"
              fill="white"
            />
            <path
              d="M52.4375 16.2188H54.3438V18.125H52.4375V16.2188Z"
              fill="white"
            />
            <path
              d="M50.5312 14.3125H52.4375V16.2188H50.5312V14.3125Z"
              fill="white"
            />
            <path
              d="M50.5312 14.3125V12.4062H48.625V14.3125H50.5312Z"
              fill="white"
            />
            <defs>
              <clipPath id="clip0_1004_54046">
                <rect
                  width="22.875"
                  height="22.875"
                  fill="white"
                  transform="translate(22.8906 29.5625)"
                />
              </clipPath>
            </defs>
          </svg>
        </div>
      </div>
    </form>
  );
}
