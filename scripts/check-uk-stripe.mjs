// Read-only Stripe UK preflight. No purchases, updates, or secret values in output.
import { pathToFileURL } from 'node:url';

const products = [
  ['STRIPE_NOVASPROUT_AI_LESSON_PRICE_ID', 'Single AI lesson', 299, false],
  ['STRIPE_NOVASPROUT_AI_MONTHLY_PRICE_ID', 'Monthly AI Tutor', 999, true],
  ['STRIPE_NOVASPROUT_ONE_HOUR_TUTORING_PRICE_ID', 'One-hour tutoring', 3500, false],
];

export async function checkUkStripe(env = process.env, fetchImpl = fetch) {
  const mode = env.STRIPE_UK_PAYMENT_MODE;
  if (!['test', 'live'].includes(mode)) throw new Error('Choose test or live mode explicitly for this preflight.');
  const key = env.STRIPE_SECRET_KEY || '';
  if (!key.startsWith(mode === 'test' ? 'sk_test_' : 'sk_live_')) throw new Error('Missing Stripe secret key or incorrect key mode.');
  if (!/^acct_[A-Za-z0-9]+$/.test(env.STRIPE_UK_ACCOUNT_ID || '')) throw new Error('Set the expected UK Stripe account ID.');
  const get = async (path) => {
    const response = await fetchImpl('https://api.stripe.com/v1/' + path, {
      method: 'GET',
      headers: { Authorization: 'Bearer ' + key },
      signal: AbortSignal.timeout(15000),
      cache: 'no-store'
    });
    if (!response.ok) throw new Error('Stripe read-only preflight API request failed (HTTP ' + response.status + ').');
    return response.json();
  };
  const account = await get('account');
  if (account.id !== env.STRIPE_UK_ACCOUNT_ID || account.country !== 'GB') throw new Error('The secret key does not identify the expected UK Stripe account.');
  const results = [];
  for (const [variable, name, amount, recurring] of products) {
    const id = env[variable] || '';
    if (!/^price_[A-Za-z0-9]+$/.test(id)) throw new Error('Set the price ID for ' + name + '.');
    const price = await get('prices/' + encodeURIComponent(id));
    if (price.id !== id || !price.active || price.currency !== 'gbp' || price.unit_amount !== amount || price.livemode !== (mode === 'live') ||
      (recurring ? price.recurring?.interval !== 'month' || price.recurring?.interval_count !== 1 : Boolean(price.recurring))) {
      throw new Error('Price, currency, mode or recurrence mismatch: ' + name);
    }
    results.push({ name, amount: 'GBP ' + (amount / 100).toFixed(2), recurrence: recurring ? 'monthly' : 'one-time', valid: true });
  }
  let portalConfigured = false;
  if (env.STRIPE_NOVASPROUT_AI_PORTAL_CONFIGURATION_ID) {
    const portal = await get('billing_portal/configurations/' + encodeURIComponent(env.STRIPE_NOVASPROUT_AI_PORTAL_CONFIGURATION_ID));
    if (portal.active !== true || portal.livemode !== (mode === 'live')) throw new Error('Billing portal inactive or wrong mode.');
    if (!portal.features?.subscription_cancel?.enabled) throw new Error('Billing portal lacks subscription cancellation.');
    portalConfigured = true;
  }
  const webhookConfigured = Boolean(env.STRIPE_WEBHOOK_SECRET?.startsWith('whsec_'));
  const checks = {
    mode, country: account.country,
    accountMatches: true,
    stripeReportsChargesEnabled: account.charges_enabled === true,
    stripeReportsPayoutsEnabled: account.payouts_enabled === true,
    portalConfigured, webhookSecretPresent: webhookConfigured, prices: results
  };
  if (mode === 'live' && (!checks.stripeReportsChargesEnabled || !checks.stripeReportsPayoutsEnabled || !portalConfigured || !webhookConfigured ||
      env.STRIPE_UK_LAUNCH_APPROVED !== 'true' || !env.NEXT_PUBLIC_LEGAL_OPERATOR?.trim() || !env.NEXT_PUBLIC_LEGAL_ADDRESS?.trim())) {
    throw new Error('Live preflight blocked: account capabilities, portal, webhook secret, legal operator/address and formal launch approval are required.');
  }
  return checks;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  checkUkStripe().then(result => console.log(JSON.stringify(result, null, 2))).catch(error => {
    console.error('UK Stripe preflight failed: ' + error.message);
    process.exitCode = 1;
  });
}
