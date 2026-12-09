import vm from "node:vm";

/**
 * Run a synchronous function with a hard CPU time limit.
 *
 * No code is evaluated from user input: the only script run in the context
 * is the fixed string "fn()". `vm`'s `timeout` terminates the isolate's
 * current execution, which also interrupts the host function it calls
 * (markdown parsing, syntax highlighting, React rendering...).
 */
export function runWithTimeLimit<T>(fn: () => T, timeoutMs: number): T {
  const context = vm.createContext({ fn });
  return vm.runInContext("fn()", context, { timeout: timeoutMs }) as T;
}

export function isTimeoutError(err: unknown): boolean {
  return (
    !!err &&
    typeof err === "object" &&
    (err as { code?: string }).code === "ERR_SCRIPT_EXECUTION_TIMEOUT"
  );
}
