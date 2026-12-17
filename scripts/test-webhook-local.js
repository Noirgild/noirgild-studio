/**
 * Local webhook check, no Stripe account and no payment needed.
 * 1. Start the site locally with a fake secret:
 *    STRIPE_WEBHOOK_SECRET=whsec_local_test STRIPE_SECRET_KEY=sk_test_localdummy npm run build && npm start
 * 2. In another terminal: node scripts/test-webhook-local.js
 * Expected: 1 -> 200, 2 -> 500 (the fake session does not exist at Stripe: the site always re-checks with Stripe),
 * 3 and 4 -> 400, 5 -> 200 "ignored: mode mismatch" (test and live never mixed).
 */
const Stripe=require("stripe"); const s=new Stripe("sk_test_localdummy");
const url="http://localhost:3000/api/stripe/webhook";
const ev=(type)=>JSON.stringify({id:"evt_local_1",object:"event",livemode:false,type,data:{object:{id:"cs_test_x",payment_status:"unpaid"}}});
async function post(body,headers){const r=await fetch(url,{method:"POST",body,headers:{"content-type":"application/json",...headers}});return r.status+" "+await r.text()}
(async()=>{
 const good=ev("charge.succeeded");
 console.log("1. valid signature, other event      ->",await post(good,{"stripe-signature":s.webhooks.generateTestHeaderString({payload:good,secret:"whsec_local_test"})}));
 const co=ev("checkout.session.completed");
 console.log("2. valid signature, checkout (unpaid)->",await post(co,{"stripe-signature":s.webhooks.generateTestHeaderString({payload:co,secret:"whsec_local_test"})}));
 console.log("3. wrong secret                      ->",await post(good,{"stripe-signature":s.webhooks.generateTestHeaderString({payload:good,secret:"whsec_WRONG"})}));
 console.log("4. no signature                      ->",await post(good,{}));
})();
(async()=>{
 const live=JSON.stringify({id:"evt_live_1",object:"event",livemode:true,type:"checkout.session.completed",data:{object:{id:"cs_live_x",payment_status:"paid"}}});
 console.log("5. live event with a test key       ->",await post(live,{"stripe-signature":s.webhooks.generateTestHeaderString({payload:live,secret:"whsec_local_test"})}));
})();
