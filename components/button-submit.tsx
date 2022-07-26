export default function ButtonSubmit({
  children,
  tabIndex,
  light,
  dark,
}: {
  children: React.ReactNode;
  href: string;
  light?: boolean;
}) {
  // TODO: Use next js link
  return (
    <button
      type="submit"
      tabIndex={tabIndex}
      className={`w-full inline-block font-highlight text-sm uppercase px-9 py-4
      border border-white shadow-[3px_3px_0px_0px_#FFFFFF] outline-none 
      origin-top-left transition-transform hover:scale-110 focus:scale-110 lg:w-auto
      ${
        dark
          ? "bg-[#7A73FF] text-white border-white shadow-white"
          : "bg-white text-black border-black shadow-black"
      }`}
    >
      {children}
    </button>
  );
}
