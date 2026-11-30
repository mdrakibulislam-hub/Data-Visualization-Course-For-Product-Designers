import { foundationsModules } from "./foundations";
import { componentsModules } from "./components";
import { deliveryModules } from "./delivery";
import { practiceModules } from "./practice";

export const designSystemsModules = [...foundationsModules, ...componentsModules, ...deliveryModules, ...practiceModules];
