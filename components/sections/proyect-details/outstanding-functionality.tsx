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
    <div className="flex flex-col lg:flex-row items-center py-24 pb-48">
      <div className="flex flex-col xl:flex-row px-4 md:px-14 lg:px-32 gap-10 items-center">
        <div className="flex flex-col flex-1">
          <p className="flex font-firaSansCondensed font-extrabold text-4xl md:text-5xl lg:text-6xl">
            {outstandingFunctionalityTitle}
          </p>
          <p
            className="font-inter text-lg mt-4"
            style={{ whiteSpace: "break-spaces" }}
          >
            {outstandingFunctionalityContent}
          </p>
        </div>
        <div className="flex flex-1 justify-center">
          {outstandingFunctionalityImage}
        </div>
      </div>
    </div>
  );
}
