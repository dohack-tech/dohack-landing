export default function Section({
  main = false,
  className = "",
  children,
}: {
  main?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`flex flex-col items-start justify-center relative overflow-x-hidden md:overflow-x-visible p-4 md:p-12 md:pl-10 ${className} ${
        main ? "min-h-[80vh]" : ""
      }`}
    >
      {children}
    </section>
  );
}
