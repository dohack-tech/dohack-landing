interface Props
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLElement>,
    HTMLElement
  > {
  className?: string;
  containerClassName?: string;
  after?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export default function Section({
  fullWidth = false,
  className = "",
  containerClassName = "",
  children,
  after,
  ...props
}: Props) {
  return (
    <section className={className} {...props}>
      <div
        className={`z-0 m-auto flex flex-col items-start justify-center overflow-x-hidden md:overflow-x-hidden py-4 ${containerClassName} ${
          !fullWidth &&
          "p-4 md:p-12 md:pl-10 md:max-w-7xl relative md:overflow-x-visible"
        }`}
      >
        {children}
      </div>
      {after}
    </section>
  );
}
