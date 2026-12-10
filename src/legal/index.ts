import { privacyPolicy } from "./privacy";
import { termsOfService } from "./terms";

export type { LegalDoc } from "./types";
export { privacyPolicy, termsOfService };

export const legalDocs = [privacyPolicy, termsOfService];
