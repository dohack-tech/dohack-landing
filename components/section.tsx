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
        className={`md:max-w-7xl z-0 m-auto flex flex-col items-start justify-center relative overflow-x-hidden md:overflow-x-visible ${containerClassName}`}
      >
        {children}
      </div>
      {after}
    </section>
  );
}
