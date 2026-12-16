# NovaSprout Learning UK — draft cutover checklist

**Do not merge or remove the disabled AWS Amplify rule until all launch gates are completed.** The branch is not a legal transfer, and the existing US account, domain, customer records and contracts remain unchanged.

## Proposed prices (GBP)
| Product | Stripe amount | Type |
|---|---:|---|
| Single AI concept guide | 299 pence | One time |
| NovaSprout Clear (20 guides/month) | 999 pence | Monthly recurring |
| One-hour human tutoring | 3500 pence | One time, after matching |
| Monthly human tutoring | Quote | Not available for automatic checkout |

Additional tutoring tiers and group sessions can be quoted after availability and final rates are confirmed. Apple IAP products remain separate.

## Stripe UK setup (account owner)
1. In https://dashboard.stripe.com/ use the account switcher and create a separate UK account. Do not close or change the US account. Select the **actual legal UK operator** and complete the owner verification; do not invent NI/UTR/address or claim incorporation.
2. Confirm eligibility of the named UK GBP payout account with Stripe and retain a US transaction/refund/dispute export. Inventory all customers, subscriptions, outstanding balances, and prior paid access / recovery codes.
3. Ask Stripe about eligible customer/payment-method migration. Existing subscriptions, price IDs and checkout sessions are account-scoped. This draft does **not** migrate USD subscriptions or guarantee legacy website access after the key switch. If legacy purchases remain, keep US billing and entitlement endpoints available or implement and test account routing with separate keys, prices and webhook secrets before cutover. Do not overwrite the US key while there are unresolved legacy customer obligations.
4. In the UK account's test environment create or confirm the three GBP prices above (the initial test catalogue is already prepared; use its account-specific identifiers from the private deployment handover). Configure test webhook to /api/stripe/webhook for checkout.session.completed, checkout.session.async_payment_succeeded and customer.subscription.created/updated/deleted. Configure Billing customer portal for subscription management.
5. Deploy only to a private, isolated staging environment with a separate database, usage ledger and webhook endpoint. Set STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, STRIPE_UK_ACCOUNT_ID, existing STRIPE_NOVASPROUT_AI_LESSON_PRICE_ID, STRIPE_NOVASPROUT_AI_MONTHLY_PRICE_ID and STRIPE_NOVASPROUT_ONE_HOUR_TUTORING_PRICE_ID, STRIPE_NOVASPROUT_AI_PORTAL_CONFIGURATION_ID, STRIPE_UK_PAYMENT_MODE=test and NEXT_PUBLIC_UK_CHECKOUT_ENABLED=true. Never paste secret keys into GitHub or chat. In a secure shell containing the staging environment variables, run `node scripts/check-uk-stripe.mjs` to perform a read-only account and GBP price preflight. Run `node --test tests/uk-stripe-preflight.test.mjs` for the mocked preflight regression tests. The preflight does not confirm webhook delivery, successful checkout or production readiness. Test a purchase, monthly renewal, cancellation, refund, access restore and webhook validation. Keep production flags disabled.
6. Before live launch: obtain legal/tax advice about US LLC assets and UK trader identity; confirm legal operator and address and customer-contract/data transfer. Review UK distance-contract cancellation, early supply/digital content consent, mandatory information/confirmation, refund rights, tax treatment and recurring billing disclosures. Review ICO children's code applicability, international transfers, privacy lawful bases, retention and data-controller details; complete safeguarding/DBS eligibility and checks. Review marketing/cookie consent separately (off by default). Policies in this draft are not final legal documents.
7. Update UK phone if available, confirm Calendly Europe/London availability and intake form data ownership, ensure the website's actual UK address and legal operator are accurate, verify Apple UK storefront availability. Only after completing these checks, configure live UK keys/webhook/GBP products, set STRIPE_UK_PAYMENT_MODE=live, STRIPE_UK_LAUNCH_APPROVED=true, NEXT_PUBLIC_UK_CHECKOUT_ENABLED=true, NEXT_PUBLIC_LEGAL_OPERATOR and NEXT_PUBLIC_LEGAL_ADDRESS. Remove noindex / robots restrictions and Amplify disable rule **only after owner approval**.

References: https://support.stripe.com/questions/stripe-account-country-can-t-be-changed-after-activation ; https://www.gov.uk/online-and-distance-selling-for-businesses/distance-selling ; https://ico.org.uk/
