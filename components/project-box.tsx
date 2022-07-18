import ArrowLink from "./arrow-link";
import ArrowPlaceholder from "./arrow-placeholder";

export default function ProjectBox({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action: string;
}) {
  return (
    <div className="flex-1">
      <p className="font-highlight text-2xl mb-1">{title}</p>
      <p className="mb-2 text-sm">{body}</p>
      {/* <ArrowLink href="">{action}</ArrowLink> */}
      <ArrowPlaceholder className="text-highlight">
        Coming soon
      </ArrowPlaceholder>
    </div>
  );
}
