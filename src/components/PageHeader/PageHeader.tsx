import { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  children: ReactNode;
}

export default function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <div className="overflow-hidden bg-accent text-on-accent">
      <div className="shell grid items-end gap-x-12 gap-y-6 pb-8 pt-12 md:grid-cols-[auto_minmax(0,24rem)] md:justify-between md:pt-20">
        <h1 className="poster text-[clamp(5rem,17vw,12.5rem)]">{title}</h1>
        <div className="text-xl font-medium leading-snug">{children}</div>
      </div>
    </div>
  );
}
