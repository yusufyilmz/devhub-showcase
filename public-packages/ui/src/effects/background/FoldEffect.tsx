export function FoldEffect() {
  return (
    <span className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
      <span className="absolute -top-1/4 left-[36%] h-[150%] w-[52%] rotate-[18deg] bg-primary/6" />
      <span className="absolute top-[4%] left-[74%] h-[86%] w-[46%] -rotate-[20deg] bg-foreground/4" />
      <span className="absolute -top-1/4 left-[44%] h-[150%] w-[14%] rotate-[18deg] bg-linear-to-r from-transparent via-primary/15 to-transparent" />
    </span>
  );
}
