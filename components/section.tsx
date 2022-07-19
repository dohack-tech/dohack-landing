interface Props
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLElement>,
    HTMLElement
  > {
  main?: boolean;
  className?: string;
  after?: React.ReactNode;
  children: React.ReactNode;
}

export default function Section({
  main = false,
  className = "",
  children,
  after,
  ...props
}: Props) {
  return (
    <section
      className={` ${main ? "min-h-[80vh]" : ""} ${className}`}
      {...props}
    >
      <div className="md:max-w-7xl m-auto flex flex-col items-start justify-center relative overflow-x-hidden md:overflow-x-visible p-4 md:p-12 md:pl-10">
        {children}
      </div>
      {after}
    </section>
  );
}
