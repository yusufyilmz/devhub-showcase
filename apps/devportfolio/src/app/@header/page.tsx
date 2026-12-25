import { Navigation } from "../../features/navigation/components/Navigation";
import { getLocale } from "../../utils/locale";

export default async function HomeHeader() {
  return <Navigation locale={await getLocale()} />;
}
