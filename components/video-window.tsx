import Image from "next/image";
import videoIcon from "../public/videoIcon.png";

export default function VideoWindow({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={`w-60 h-32 border border-white" ${className}`}>
      <div className="flex flex-row p-2 bg-white items-center justify-between">
        <div className="flex flex-row space-x-1">
          <div className="h-2 w-2 rounded-full border border-black "></div>
          <div className="h-2 w-2 rounded-full border border-black "></div>
          <div className="h-2 w-2 rounded-full border border-black "></div>
        </div>
        <Image src={videoIcon} alt="" />
      </div>
      <div className=""></div>
    </div>
  );
}
