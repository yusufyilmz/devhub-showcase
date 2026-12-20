import { Input } from "@mydevstudio/ui/input";
export function ReleaseForm({
  action,
  token,
  children,
}: {
  action: (form: FormData) => Promise<void>;
  token: string;
  children: React.ReactNode;
}) {
  return (
    <form action={action}>
      <Input name="token" type="hidden" value={token} />
      <Input name="request" type="hidden" value={crypto.randomUUID()} />
      {children}
    </form>
  );
}
