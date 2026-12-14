import { scopeOfPhysics } from "./1.1";
import { usingUnits } from "./1.2";
import { dimensionsNotes } from "./1.3";
import { measurementAccuracy } from "./1.4";
import { vectorsNotes } from "./1.5";
import { motion1D2DNotes } from "./2.1";
import { resultantMomentsCGNotes } from "./2.2";
import { newtonsLawsNotes } from "./2.3";
import { equilibriumNotes } from "./2.4";
import { workEnergyPowerNotes } from "./2.5";
import { rotationalCircularNotes } from "./2.6";
import { hydrostaticsNotes } from "./2.7";
import { fluidDynamicsNotes } from "./2.8";
import type { Section } from "./types";

/** Add a sub-unit's notes here and its page shows them. */
export const notes: Record<string, Section[]> = {
  "1.1": scopeOfPhysics,
  "1.2": usingUnits,
  "1.3": dimensionsNotes,
  "1.4": measurementAccuracy,
  "1.5": vectorsNotes,
  "2.1": motion1D2DNotes,
  "2.2": resultantMomentsCGNotes,
  "2.3": newtonsLawsNotes,
  "2.4": equilibriumNotes,
  "2.5": workEnergyPowerNotes,
  "2.6": rotationalCircularNotes,
  "2.7": hydrostaticsNotes,
  "2.8": fluidDynamicsNotes,
};
