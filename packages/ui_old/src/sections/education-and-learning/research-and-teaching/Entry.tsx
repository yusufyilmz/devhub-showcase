import { Separator } from "../../../layout/separator";

export type EntryProps = {
  title: string;
  details?: string;
  term?: string;
  showTerm?: boolean;
};

export function Entry({ title, details, term, showTerm = true }: EntryProps) {
  return (
    <div className="grid min-w-0 gap-[5px]">
      <Separator />
      <div className="grid min-w-0 gap-1 pt-[7px]">
        {showTerm && term && (
          <p className="m-0 text-sm leading-[21px] text-muted-foreground">{term}</p>
        )}
        <h3 className="m-0 font-serif text-[23px] leading-[30px] font-semibold">{title}</h3>
        {details && <p className="m-0 text-[15px] leading-6 text-muted-foreground">{details}</p>}
      </div>
    </div>
  );
}
