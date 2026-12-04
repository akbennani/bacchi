import type { Language, Dictionary } from "./types";
import { nl } from "./nl";
import { en } from "./en";
import { fr } from "./fr";

export const dictionaries: Record<Language, Dictionary> = { nl, en, fr };
export type { Language, Dictionary } from "./types";
export { LANGUAGES } from "./types";
