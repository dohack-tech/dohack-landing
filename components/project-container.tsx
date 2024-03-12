import { ComponentProps } from "react";

interface Props extends ComponentProps<"div"> {
  className?: string;
  boxClassName?: string;
  children?: React.ReactNode;
  name: string;
  description: string;
}

export default function ProjectContainer({
  className = "",
  boxClassName = "",
  children,
  name,
  description,
  ...props
}: Props) {
  return (
    <div className={`m-2 ${className}`} {...props}>
      <div className={`rounded-[50px] p-2 ${boxClassName}`}>{children}</div>
      <h3>{name}</h3>
      <p>{description}</p>
    </div>
  );
}
