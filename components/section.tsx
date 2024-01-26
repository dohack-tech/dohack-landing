interface Props
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLElement>,
    HTMLElement
  > {
  className?: string;
  containerClassName?: string;
  after?: React.ReactNode;
  children: React.ReactNode;
}

export default function Section({
  className = "",
  containerClassName = "",
  children,
  after,
  ...props
}: Props) {
  return (
    <section className={className} {...props}>
      <div
        className={` z-0 m-auto flex flex-col items-start justify-center overflow-x-hidden md:overflow-x-hidden py-4 ${containerClassName}`}
      >
        {children}
      </div>
      {after}
    </section>
  );
}
