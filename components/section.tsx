export default function Section({
  main = false,
  children,
}: {
  main?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={`max-w-xl p-6 ${main ? "h-[80vh]" : ""}`}>
      {children}
    </section>
  );
}
