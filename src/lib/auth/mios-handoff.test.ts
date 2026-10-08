import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { canonicalMiosHandoff, signMiosHandoff } from "./mios-handoff.server.ts";

describe("mios handoff", () => {
  it("signs actor|tenant|plan|issuedAt|exp|nonce", () => {
    const body = {
      actorId: "u1",
      tenantId: "t1",
      plan: "gate" as const,
      issuedAt: 1,
      exp: 2,
      nonce: "once",
    };
    assert.equal(canonicalMiosHandoff(body), "u1|t1|gate|1|2|once");
    assert.equal(signMiosHandoff(body, "secret").length, 64);
    assert.notEqual(signMiosHandoff(body, "secret"), signMiosHandoff({ ...body, plan: "annual" }, "secret"));
  });
});
