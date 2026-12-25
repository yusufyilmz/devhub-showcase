import { Navigation } from "@/components/navigation/Navigation";
import { getLocale } from "@/utils/locale";

export default async function HomeHeader() {
  return <Navigation locale={await getLocale()} />;
}
