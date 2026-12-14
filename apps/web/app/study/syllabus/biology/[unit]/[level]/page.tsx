import { levelRoute } from "@/components/syllabus-map/pages";
import { biology } from "@/lib/biology";

const route = levelRoute(biology);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
