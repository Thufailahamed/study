import { levelRoute } from "@/components/syllabus-map/pages";
import { pureMaths } from "@/lib/maths";

const route = levelRoute(pureMaths);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
