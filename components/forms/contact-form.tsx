import ButtonSubmit from "../button-submit";
import React, { useState } from "react";
import Image from "next/image";
import documentIcon from "../../public/icons/document.svg";

export default function ContactForm() {
  // const onSubmitHandler = (event) => {
  //   event.preventDefault();
  //   // alert("Enviando Formulario");
  //   fetch("/api/contact-us", { method: "POST" });
  // };
  const toggleBorders = () => {
    let docContainer = document.querySelector(".docContainer");
    docContainer.classList.toggle("border-[#91EE75]");
  };

  return (
    <form
      className="w-full max-w-[924px] flex flex-wrap justify-between items-start"
      action="/api/contact-us"
      method="post"
      encType="multipart/form-data"
    >
      <div className="w-full flex justify-between flex-wrap lg:w-[60%]">
        <label className="label-col w-full" htmlFor="name">
          <span>My name is</span>
          <input
            id="name"
            autoComplete="off"
            autoCorrect="off"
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
        <input name="file" type="file" />
        <p className="mt-2 text-highlight"></p>
      </div>
      <ButtonSubmit light>Send 🚀</ButtonSubmit>
    </form>
  );
}
