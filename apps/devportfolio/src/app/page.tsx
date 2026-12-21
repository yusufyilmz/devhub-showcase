import { Home } from "../features/home/components/Home";
import { getLocale } from "../utils/locale";

export default async function Page() {
  return <Home locale={await getLocale()} />;
}
