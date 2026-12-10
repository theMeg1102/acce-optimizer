import { describe, expect, it, vi } from "vitest";
import { createDiscoveryRefreshGate } from "./discovery-refresh-gate.js";

describe("discovery refresh gate", () => {
  it("coalesces identical operations and rejects different target or mode until completion", async () => {
    const gate = createDiscoveryRefreshGate<number>();
    let finish!: (value: number) => void;
    const work = vi.fn(() => new Promise<number>(resolve => { finish = resolve; }));
    const first = gate.run("target-a:startup", work);
    expect(gate.run("target-a:startup", work)).toBe(first);
    await expect(gate.run("target-a:manual", work)).rejects.toThrow(/different parameters/);
    await expect(gate.run("target-b:startup", work)).rejects.toThrow(/different parameters/);
    expect(work).toHaveBeenCalledTimes(1);
    finish(42);
    await expect(first).resolves.toBe(42);
    await expect(gate.run("target-b:manual", async () => 7)).resolves.toBe(7);
  });
  it("releases the gate after a failure", async () => {
    const gate = createDiscoveryRefreshGate<number>();
    await expect(gate.run("startup", async () => { throw new Error("failed"); })).rejects.toThrow("failed");
    await expect(gate.run("manual", async () => 1)).resolves.toBe(1);
  });
});
