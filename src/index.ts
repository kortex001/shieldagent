/**
 * Public API for shieldagent custom hooks.
 *
 * Used as the bundle entry point for `dist/index.js` (CJS) and re-exported
 * by the ESM shim that rewrites `from 'shieldagent'` in user hook files.
 */
export {
  customPolicies,
  getCustomHooks,
  clearCustomHooks,
} from "./hooks/custom-hooks-registry";
export { allow, deny, instruct } from "./hooks/policy-helpers";
export type {
  PolicyContext,
  PolicyResult,
  CustomHook,
  PolicyDecision,
  PolicyFunction,
} from "./hooks/policy-types";
