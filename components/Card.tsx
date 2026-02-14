import { ReactNode } from "react";

type CardProps = {
  title: string;
  icon?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Card({ title, icon, action, children, className = "" }: CardProps) {
  return (
    <div
      className={
        "rounded-xl border border-gray-200 bg-white p-5 shadow-sm " + className
      }
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-blue-700">
          {icon}
          {title}
        </h2>
        {action}
      </div>
      {children}
    </div>
  );
}
