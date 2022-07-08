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
      className={`relative p-12 pl-10 ${className} ${
        main ? "min-h-[80vh] flex flex-col justify-center" : ""
      }`}
    >
      {children}
    </section>
  );
}
