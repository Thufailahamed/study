import { generateKeyPairSync, sign } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import { verifyAdMobCallback } from "../../apps/api/src/ad-rewards";

const { publicKey, privateKey } = generateKeyPairSync("ec", { namedCurve: "prime256v1" });
const prefix = "ad_unit=1234567890&custom_data=31a884da-b60b-4320-8e29-9d387140eba1&reward_item=Luma%20points&transaction_id=abcd";

function callback(query: string, signedQuery = query) {
  const signature = sign("sha256", Buffer.from(decodeURIComponent(signedQuery)), privateKey).toString("base64url");
  return `https://api.example.test/api/v1/ads/admob/reward?${query}&signature=${signature}&key_id=123`;
}

describe("AdMob reward callback verification", () => {
  beforeAll(() => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({
      keys: [{ keyId: 123, pem: publicKey.export({ type: "spki", format: "pem" }) }],
    })));
  });

  afterAll(() => vi.unstubAllGlobals());

  it("verifies the percent-decoded signed content without changing its order", async () => {
    const params = await verifyAdMobCallback(callback(prefix));
    expect(params.get("reward_item")).toBe("Luma points");
    expect(params.get("transaction_id")).toBe("abcd");
  });

  it("rejects a modified field or a reordered signed query", async () => {
    await expect(verifyAdMobCallback(callback(prefix.replace("abcd", "beef"), prefix))).rejects.toMatchObject({ status: 403 });
    const reordered = prefix.split("&").reverse().join("&");
    await expect(verifyAdMobCallback(callback(reordered, prefix))).rejects.toMatchObject({ status: 403 });
  });

  it("rejects duplicate or ambiguously escaped reward fields", async () => {
    await expect(verifyAdMobCallback(callback(prefix + "&transaction_id=cafe"))).rejects.toMatchObject({ status: 400 });
    await expect(verifyAdMobCallback(callback(prefix.replace("&transaction_id=", "%26transaction_id%3D"))))
      .rejects.toMatchObject({ status: 400 });
  });
});
