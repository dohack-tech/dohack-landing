import React from "react";

export interface OutstandingFunctionalityData {
  outstandingFunctionalityTitle: string;
  outstandingFunctionalityContent: string;
  outstandingFunctionalityImage: React.ReactNode;
}

export default function OutstandingFunctionality({
  outstandingFunctionalityTitle,
  outstandingFunctionalityContent,
  outstandingFunctionalityImage,
}: OutstandingFunctionalityData) {
  return (
    <div className="flex flex-col items-center lg:flex-row py-24 pb-48">
      <div className="flex flex-row px-4 md:px-14 lg:px-32">
        <div className="flex flex-col justify-center lg:basis-1/2">
          <p className="flex font-firaSansCondensed font-extrabold text-4xl md:text-5xl lg:text-6xl">
            {outstandingFunctionalityTitle}
          </p>
          <p className="font-inter text-lg mt-4">
            {outstandingFunctionalityContent}
          </p>
        </div>
        <div className="hidden lg:flex  w-full mt-8 basis-1/2 ml-8">
          {outstandingFunctionalityImage}
        </div>
      </div>
      <div className="lg:hidden mt-8">{outstandingFunctionalityImage}</div>
    </div>
  );
}
