import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  issueHandoffToken,
  verifyHandoffToken,
  HANDOFF_AUD,
  _testKeyMaterial,
} from "./handoff.server.ts";

const SECRET = "test-secret-do-not-use-in-prod";

describe("handoff token", () => {
  it("imzalı claim round-trip doğrular", async () => {
    // resolveTenant mock: gerçek DB yok; verifyHandoffToken saf fonksiyon.
    const token = await new (await import("jose")).SignJWT({
      tenantId: "t1",
      userId: "u1",
      role: "owner",
      sectorKey: "market",
    })
      .setProtectedHeader({ alg: "HS256", typ: "JWT" })
      .setAudience(HANDOFF_AUD)
      .setIssuer("maymuncuk.online")
      .setExpirationTime("5m")
      .sign(_testKeyMaterial(SECRET));

    const claim = await verifyHandoffToken(token, SECRET);
    assert.ok(claim);
    assert.equal(claim!.tenantId, "t1");
    assert.equal(claim!.userId, "u1");
    assert.equal(claim!.role, "owner");
    assert.equal(claim!.sectorKey, "market");
    assert.equal(claim!.aud, HANDOFF_AUD);
  });

  it("yanlış secret reddeder", async () => {
    const token = await new (await import("jose")).SignJWT({ tenantId: "t1" })
      .setProtectedHeader({ alg: "HS256" })
      .setAudience(HANDOFF_AUD)
      .setIssuer("maymuncuk.online")
      .setExpirationTime("5m")
      .sign(_testKeyMaterial(SECRET));
    const claim = await verifyHandoffToken(token, "wrong-secret");
    assert.equal(claim, null);
  });

  it("yanlış audience reddeder", async () => {
    const token = await new (await import("jose")).SignJWT({ tenantId: "t1" })
      .setProtectedHeader({ alg: "HS256" })
      .setAudience("evil.example")
      .setIssuer("maymuncuk.online")
      .setExpirationTime("5m")
      .sign(_testKeyMaterial(SECRET));
    const claim = await verifyHandoffToken(token, SECRET);
    assert.equal(claim, null);
  });
});
