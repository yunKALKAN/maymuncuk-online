import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { canonicalMiosHandoff, signMiosHandoff } from "./mios-handoff.server.ts";

describe("mios handoff", () => {
  it("signs actor|tenant|issuedAt|exp|nonce", () => {
    const body = {
      actorId: "u1",
      tenantId: "t1",
      issuedAt: 1,
      exp: 2,
      nonce: "once",
    };
    assert.equal(canonicalMiosHandoff(body), "u1|t1|1|2|once");
    const signature = signMiosHandoff(body, "secret");
    assert.equal(signature, signMiosHandoff(body, "secret"));
    assert.notEqual(signature, signMiosHandoff(body, "other"));
    assert.equal(signature.length, 64);
  });
});
