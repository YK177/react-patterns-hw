import { ReactNode } from "react";

export function ShowUnassignedButton({
  onClick,
  className,
  children,
}: {
  onClick: () => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button onClick={onClick} className={className}>
      {children}
    </button>
  );
}
