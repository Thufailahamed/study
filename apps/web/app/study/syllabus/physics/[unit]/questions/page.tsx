import { unitQuestionsRoute } from "@/components/syllabus-map/pages";
import { physics } from "@/lib/physics";

const route = unitQuestionsRoute(physics);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
