import assert from "node:assert/strict";
import test from "node:test";
import { createCheckoutSession } from "../app/lib/stripe.ts";
import { UK_PRICES } from "../app/lib/uk-market.ts";

test("UK checkout fails closed and validates Stripe account, currency, price and mode", async () => {
  const oldFetch = globalThis.fetch;
  const saved = {...process.env};
  let account = { id: "acct_uk", country: "GB" };
  let price = { active:true, currency:"gbp", unit_amount:UK_PRICES.ai_lesson, livemode:false };
  let created = 0;
  const input = { origin:"https://www.novasproutlearning.com", productKey:"ai_lesson" as const };
  try {
    Object.assign(process.env, { STRIPE_UK_PAYMENT_MODE:"disabled", STRIPE_SECRET_KEY:"sk_test_fake", STRIPE_UK_ACCOUNT_ID:"acct_uk", STRIPE_NOVASPROUT_AI_LESSON_PRICE_ID:"price_uk" });
    globalThis.fetch = async (url:any, opts?:any) => {
      if (String(url).endsWith("/account")) return Response.json(account);
      if (String(url).endsWith("/prices/price_uk")) return Response.json(price);
      if (String(url).endsWith("/checkout/sessions")) {
        created++; assert.equal(opts.body.get("line_items[0][price]"), "price_uk");
        return Response.json({id:"cs_test_uk",url:"https://checkout.stripe.com/example"});
      }
      throw Error("Unexpected request");
    };
    await assert.rejects(createCheckoutSession(input),/disabled/);
    process.env.STRIPE_UK_PAYMENT_MODE="test";
    account.country="US"; await assert.rejects(createCheckoutSession(input),/account mismatch/);
    account.country="GB";
    price.currency="usd"; await assert.rejects(createCheckoutSession(input),/price or billing/);
    price.currency="gbp"; price.unit_amount=1; await assert.rejects(createCheckoutSession(input),/price or billing/);
    price.unit_amount=UK_PRICES.ai_lesson;
    price.livemode=true; await assert.rejects(createCheckoutSession(input),/price or billing/);
    price.livemode=false;
    assert.equal((await createCheckoutSession(input)).id,"cs_test_uk");
    assert.equal(created,1);
    process.env.STRIPE_UK_PAYMENT_MODE="live"; delete process.env.STRIPE_UK_LAUNCH_APPROVED;
    await assert.rejects(createCheckoutSession(input),/launch review/);
    assert.equal(created,1);
  } finally {
    globalThis.fetch=oldFetch;
    for (const key of Object.keys(process.env)) if (!(key in saved)) delete process.env[key];
    Object.assign(process.env,saved);
  }
});
