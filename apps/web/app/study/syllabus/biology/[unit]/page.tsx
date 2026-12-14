import { unitRoute } from "@/components/syllabus-map/pages";
import { biology } from "@/lib/biology";

const route = unitRoute(biology);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
