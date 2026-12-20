import { Home } from "../features/home/Home";
import { getLocale } from "../lib/locale";

export default async function Page() {
  return <Home locale={await getLocale()} />;
}
