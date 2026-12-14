import { levelRoute } from "@/components/syllabus-map/pages";
import { chemistry } from "@/lib/chemistry";

const route = levelRoute(chemistry);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
