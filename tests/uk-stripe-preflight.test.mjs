import assert from 'node:assert/strict';
import test from 'node:test';
import { checkUkStripe } from '../scripts/check-uk-stripe.mjs';

const env = {
  STRIPE_UK_PAYMENT_MODE: 'test',
  STRIPE_UK_ACCOUNT_ID: 'acct_UK123',
  STRIPE_SECRET_KEY: 'sk_test_notreal',
  STRIPE_NOVASPROUT_AI_LESSON_PRICE_ID: 'price_Single',
  STRIPE_NOVASPROUT_AI_MONTHLY_PRICE_ID: 'price_Monthly',
  STRIPE_NOVASPROUT_ONE_HOUR_TUTORING_PRICE_ID: 'price_Tutoring'
};
function mock({country = 'GB', currency = 'gbp', accountId = env.STRIPE_UK_ACCOUNT_ID, livemode = false, recurring = {interval:'month', interval_count:1}, amount = 299, charge = false} = {}) {
  return async (url, options) => {
    assert.equal(options.method, 'GET');
    assert.match(options.headers.Authorization, /^Bearer sk_(test|live)_notreal$/);
    if (url.endsWith('/account')) return Response.json({id:accountId,country,charges_enabled:charge,payouts_enabled:charge});
    const id=url.split('/').pop();
    return Response.json({id, active:true, currency, livemode,
      unit_amount:id === 'price_Single' ? amount : id === 'price_Monthly' ? 999 : 3500,
      recurring:id === 'price_Monthly' ? recurring : null});
  };
}
test('UK test preflight verifies exactly three prices without writes', async () => {
  const result = await checkUkStripe(env, mock());
  assert.equal(result.accountMatches,true);
  assert.equal(result.prices.length,3);
  assert.equal(result.stripeReportsChargesEnabled,false);
  assert.equal(result.prices[1].recurrence,'monthly');
});
test('reject mismatches before integration', async () => {
  await assert.rejects(checkUkStripe(env,mock({country:'US'})),/UK Stripe account/);
  await assert.rejects(checkUkStripe(env,mock({accountId:'acct_Different'})),/UK Stripe account/);
  for (const mismatch of [{currency:'usd'},{amount:1},{livemode:true},{recurring:{interval:'year',interval_count:1}}])
    await assert.rejects(checkUkStripe(env,mock(mismatch)),/mismatch/);
  await assert.rejects(checkUkStripe({...env, STRIPE_SECRET_KEY:'sk_live_notreal'},mock()),/incorrect key mode/);
});
test('live mode cannot pass without account capabilities and launch gate',async () => {
  await assert.rejects(checkUkStripe({...env,STRIPE_UK_PAYMENT_MODE:'live',STRIPE_SECRET_KEY:'sk_live_notreal'},mock({livemode:true})),/Live preflight blocked/);
});
