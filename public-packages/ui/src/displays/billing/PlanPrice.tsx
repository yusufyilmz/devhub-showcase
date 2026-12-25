import type { ReactNode } from "react";

/** Show a formatted price, optional interval and plan description. */
export function PlanPrice({
  price,
  interval,
  description,
}: {
  price: ReactNode;
  interval?: ReactNode;
  description?: ReactNode;
}) {
  return (
    <div>
      <p className="text-[2rem] font-bold">
        {price}
        {interval && <span className="text-base font-normal">{interval}</span>}
      </p>
      {description && <p>{description}</p>}
    </div>
  );
}
