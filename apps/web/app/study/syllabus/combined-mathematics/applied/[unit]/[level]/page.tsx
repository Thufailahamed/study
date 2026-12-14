import { levelRoute } from "@/components/syllabus-map/pages";
import { appliedMaths } from "@/lib/maths";

const route = levelRoute(appliedMaths);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
