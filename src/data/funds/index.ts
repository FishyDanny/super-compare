import type { SuperFund } from "@/schemas/superFund.schema";
import australianSuper from "./australian-super.json";
import hostplus from "./hostplus.json";
import restSuper from "./rest-super.json";
import awareSuper from "./aware-super.json";
import unisuper from "./unisuper.json";

export const funds: SuperFund[] = [
  australianSuper as SuperFund,
  hostplus as SuperFund,
  restSuper as SuperFund,
  awareSuper as SuperFund,
  unisuper as SuperFund,
];

export {
  australianSuper,
  hostplus,
  restSuper,
  awareSuper,
  unisuper,
};