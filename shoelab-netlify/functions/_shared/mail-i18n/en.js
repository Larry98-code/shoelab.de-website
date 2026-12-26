// ShoeLab emails — English, the reference language for every other file here.
//
//   s  subject      b  paragraphs, in order      c  button label (the link is params.url)
//
// {placeholders} are filled from the email's params. Paragraphs that start
// with % are blocks built by mail.js: %rows (a table of details), %message
// (a quoted message), %address, %dropoff, %transcript. Sentences shared by
// several emails live in "_" and are picked through a {k: 'key'} param.
// Subject tags in [BRACKETS] stay English in every language (inbox filters).
export default {
  _: {
    // booking consent (§ 356 Abs. 4 BGB) and the "Verträge hier kündigen" form (§ 312k BGB)
    consent: '', // filled per booking; empty for emails sent before the field existed
    earlyStart: "You asked us to start the service before the 14-day withdrawal period ends, and you confirmed that you know you lose your right of withdrawal once the service has been fully performed. If you withdraw before that, you pay a fair share for the work already done.",
    termsLine: "Our terms and conditions: https://shoelabonline.de/agb.html — withdrawal policy: https://shoelabonline.de/widerruf.html",
    cxRef: "Reference",
    cxContract: "Contract",
    cxDetail: "Contract details",
    cxKind: "Type",
    cxWhen: "Cancel as of",
    cxReason: "Reason",
    cxReceived: "Received",
    cxEnds: "Ends on",
    cx_plan: "Monthly plan (subscription)",
    cx_booking: "Booked appointment",
    cx_vault: "ShoeLab account / Vault",
    cx_other: "Other contract",
    cxOrdinary: "Ordinary cancellation",
    cxExtra: "Extraordinary cancellation (for good cause)",
    cxNext: "Next possible date",
    cxAuto: "Your monthly plan is cancelled. It stays active until the end date above, and you will not be charged after that.",
    cxManual: "We will process your cancellation and confirm the exact end date by email within two working days.",
    cxStudioAuto: "Stripe: the monthly plan was set to end automatically on the date above. Nothing else to do.",
    cxStudioTodo: "Please handle this by hand (Stripe dashboard or booking list) and email the customer the exact end date within two working days.",
    cxStripe: "Stripe",
    // ShoeLab news (_shared/news.js): the line in the confirmation email, and every news email's footer
    verifyNews: "You also asked for ShoeLab news. Confirming your email switches it on: we write when there is real news — like the date we reopen — and you can unsubscribe at any time.",
    newsWhy: "You receive this email because you subscribed to ShoeLab news.", newsUnsub: "Unsubscribe",
    // the console's admin tools: the reasons we give (DSA Art. 17), reports (Art. 16)
    rs_counterfeit: 'Counterfeit or not authentic items', rs_misleading: 'A misleading listing: the item is not as described',
    rs_nonpayment: 'Not paying for items won or bought', rs_nonshipment: 'Not shipping items that were sold',
    rs_fraud: 'Fraud, or an attempt to deceive other members', rs_offplatform: 'Asking to pay or deal outside the Vault',
    rs_abuse: 'Abusive or threatening behaviour', rs_prohibited: 'An item that may not be sold on the Vault',
    rs_multiple: 'Several accounts, or getting round an earlier restriction', rs_terms: 'Another breach of the Vault terms',
    rs_request: 'At your request', rs_other: 'Another reason (see below)',
    rsWhy: 'Reason', admScope: 'Limited', admUntil: 'Until', untilNotice: 'further notice',
    scopeSell: 'selling (new listings, relisting and accepting offers)', scopeBuy: 'buying (bids, Buy Now and offers)', scopeBoth: 'buying and selling',
    admTermsRef: 'This decision is based on sections 12 and 13 of the ShoeLab Vault terms: https://shoelabonline.de/vault-terms.html#en-13',
    admAppeal: 'If you disagree, reply to this email within six months and tell us why. A member of our team who was not involved in this decision will look at it again and answer you. Your right to go to court is not affected.',
    admOpenOrders: 'Orders you have already started still have to be completed: you can still sign in to pay for, ship or confirm them.',
    admOpenOrdersBan: 'We will contact you separately about orders that are still open.',
    liftRestrict: 'you can buy and sell on the Vault again without limits', liftHide: 'your listings are visible in the Vault again',
    liftAccount: 'your account is fully active again', liftListing: 'your listing {title} is visible in the Vault again',
    delByRequest: 'As you asked, we have deleted your ShoeLab account.', delByUs: 'We have deleted your ShoeLab account.',
    refundFull: 'a full refund', refundPart: 'a partial refund',
    refundStripe: 'The money goes back to the card or account you paid with. Depending on your bank, it shows within 5–10 working days.',
    refundBank: 'We will send it back by bank transfer and be in touch within one working day.',
    refundCut: 'We took {cutAmount} back from your payout for this order.',
    cancelRefundStripe: 'Your payment of {refundAmount} goes back to the card or account you paid with (5–10 working days, depending on your bank).',
    cancelRefundBank: 'We will refund your payment of {refundAmount} by bank transfer and be in touch within one working day.',
    admRelist: 'Your listing has ended: you can put the pair on sale again in My Vault with one click.',
    rp_counterfeit: 'Counterfeit or fake', rp_misleading: 'Not as described or misleading', rp_prohibited: 'Not allowed on the Vault',
    rp_offplatform: 'Asks to pay outside the Vault', rp_fraud: 'Scam or fraud', rp_abuse: 'Abusive behaviour', rp_other: 'Something else',
    rpListing: 'Listing', rpMember: 'Member', rpWhat: 'Reported', rpWhy: 'Reason',
    rpActioned: 'We found a breach of our terms and have taken action. To protect everyone\'s privacy, we cannot tell you exactly what we did.',
    rpDismissed: 'We looked into it carefully and did not find a breach of our terms or of the law, so we are not taking action for now.',
    // reviews and the satisfaction survey
    t_studio: 'Studio cleaning', t_vault_buy: 'Vault purchase', t_vault_sell: 'Vault sale', t_legit: 'Legit Check', t_shop: 'Shop', t_other: 'Something else',
    it_studio: 'The studio', it_vault: 'The Vault', it_legit: 'The Legit Check', it_shop: 'The shop', it_website: 'The website', it_other: 'Something else',
    topic: 'About', rated: 'Rating', nps: 'Would recommend', verifiedRow: 'Verified', publicRow: 'To be published', photosRow: 'Photos', privateNote: 'Private note', yes: 'yes', no: 'no',
    // the Legit Check, and the cleaning a buyer adds to a Lab Verified order
    mode: 'Check for', modeBuy: 'Buying', modeSell: 'Selling (certificate)', platform: 'Platform', asked: 'Price asked', customer: 'Customer',
    cleaning: 'Cleaning before shipping', addon_refresh: 'The ShoeLab Refresh', addon_revival: 'The ShoeLab Revival',
    legitTipBuy: 'Tip: in My Vault you will find a ready-made message for the seller, asking for all of this at once.',
    lr_authentic: 'Verdict: authentic. Our specialist found nothing that contradicts a genuine pair.',
    lr_not_authentic: 'Verdict: not authentic. Our specialist found details that do not match a genuine pair.',
    lr_inconclusive: 'We could not reach a sure verdict from the photos we have.',
    lrCert: 'Your certificate is ready in My Vault: add its image or link to your listing so buyers can check it.',
    lrBuyOk: 'From the photos, nothing speaks against buying it. When it arrives, compare it with these photos.',
    lrBuyNo: 'We advise against buying this pair. If you have already paid, use the buyer protection of the app you bought it on.',
    lrSellNo: 'We cannot issue a certificate for this pair.',
    lrRefund: 'We have refunded your payment.',
    lrRefundManual: 'We will refund your payment within a few working days.',
    // the Lab Check (authenticity check) in studio emails
    verdict: 'Verdict', confidence: 'Confidence', vd_authentic: 'Authentic', vd_likely_authentic: 'Likely authentic', vd_inconclusive: 'Inconclusive', vd_likely_counterfeit: 'Likely counterfeit', vd_counterfeit: 'Counterfeit',
    hi: 'Hi {name},', hiAll: 'Hello,',
    signoff: 'See you soon,\nShoeLab', team: 'The ShoeLab team', vaultTeam: 'The ShoeLab Vault team',
    readIn: 'Read this email in another language:',
    footer: 'ShoeLab · Sneaker care studio · Bremen',
    footerVault: 'ShoeLab Vault · authenticated sneaker resale by ShoeLab, Bremen',
    replyHint: 'Questions? Just reply to this email.',
    instagram: 'You can also send us a DM on Instagram: https://ig.me/m/shoelab.brmn.',
    dropoffTitle: 'Drop-off address:', dropoffLater: 'We will email you the exact drop-off address before your appointment.',
    // table labels
    ref: 'Reference', when: 'When', service: 'Service', plan: 'Plan', amount: 'Amount', toPay: 'To pay at the studio', paid: 'Paid',
    item: 'Item', auth: 'Authentication', ship: 'Shipping', total: 'Total', commission: 'ShoeLab commission',
    postage: 'Postage refund', payout: 'Seller payout', order: 'Order', tracking: 'Tracking', size: 'Size', price: 'Price',
    tier: 'Verification', format: 'Format', seller: 'Seller', buyer: 'Buyer', email: 'Email', phone: 'Phone',
    name: 'Name', notes: 'Notes', language: 'Language', payment: 'Payment', status: 'Status', category: 'Topic',
    oneTime: 'One-time', monthly: 'Monthly subscription', atStudio: 'At the studio — nothing charged yet', online: 'Online with Stripe',
    whenAt: '{date} at {time}',
    // shared sentences and words
    tierLab: 'Lab Verified', tierPhoto: 'Photo Verified', auction: 'Auction', fixed: 'Buy now',
    nextPhotoCheck: 'A ShoeLab specialist now checks your photos for authenticity. If everything adds up, the listing goes live with the Photo Verified badge.',
    nextLabCheck: 'We give it a quick look and put it live. Once it sells, you post it to our lab and a specialist authenticates it by hand before it travels on to the buyer.',
    liveLab: 'It is live now, and every buyer sees that our lab will check it by hand before it ships.',
    itemNo: 'Item number', startPrice: 'Start price', endsAt: 'Auction ends', payoutEst: 'You receive if it sells at this price',
    liveNoMorePhotos: 'You do not need to send the extra photos we asked for earlier — your pair is approved.',
    liveNextFixed: 'What happens next: buyers can buy it straight away. When it sells, we email you at once; you then ship within three working days and are paid once the buyer has it.',
    liveNextOffers: 'What happens next: buyers can buy it straight away or make you an offer, which you accept, decline or counter in My Vault. When it sells, we email you at once; you then ship within three working days and are paid once the buyer has it.',
    liveNextAuction: 'What happens next: the auction runs until {ends}. We email you as soon as it ends with a winner; you then ship within three working days and are paid once the buyer has it.',
    liveShare: 'Tip: share your listing link on Instagram or with friends — pairs that get shared sell faster.',
    livePhoto: 'Our specialists checked your photos, so it carries the Photo Verified badge.',
    paidNextLab: 'The seller now posts the pair to our lab. A specialist authenticates it before it travels on to you.',
    paidNextPhoto: 'The seller now posts the pair to you. You will get the tracking number by email.',
    shipLab: 'Post the pair to ShoeLab for authentication — not to the buyer. Put a note with the order number #{order} inside the box, then enter the tracking number in your Vault dashboard.',
    shipPhoto: 'Post the pair straight to the buyer, then enter the tracking number in your Vault dashboard:',
    labAddressLater: 'We will email you the address of the ShoeLab lab within one working day.',
    // how an order came to count as delivered (studio payout emails)
    howBuyer: 'the buyer confirmed delivery', howAuto: 'automatically, 14 days after shipping',
    howReleased: 'problem report closed in the seller’s favour', howRetry: 'payout retried',
    payoutAfterLab: 'You receive {payout} once the pair has passed our in-lab check and reached the buyer.',
    payoutAfterDelivery: 'You receive {payout} once the buyer has the pair.',
    ratePos: 'positive', rateNeu: 'neutral', rateNeg: 'negative',
    catOrder: 'Order problem', catPayment: 'Payment or payout', catAccount: 'Account', catAuth: 'Authentication', catTech: 'Technical problem', catOther: 'Other',
    statusOpen: 'Open', statusAnswered: 'Answered',
  },

  /* ── bookings ─────────────────────────────────────────────────────── */
  bookingReserved: {
    s: 'Your ShoeLab booking is reserved — {ref}',
    b: ['Hi {name},', 'Your slot at ShoeLab is reserved.', '%rows', '%dropoff',
      'Need to change anything? Just reply to this email or message us on Instagram: https://ig.me/m/shoelab.brmn.', '{consent}', '{termsLine}', '{signoff}'],
  },
  bookingRequested: {
    s: 'Your ShoeLab booking request — {ref}',
    b: ['Hi {name},', 'Thanks for booking with ShoeLab. We have your request:', '%rows',
      'You will get a separate confirmation once your payment clears. If you closed the payment page before finishing, reply to this email and we will hold the slot for you anyway.',
      '{consent}', '{termsLine}', '{signoff}'],
  },
  bookingPaid: {
    s: 'Payment confirmed — your ShoeLab appointment {ref}',
    b: ['Hi {name},', 'Your payment went through and your appointment is confirmed.', '%rows', '%dropoff',
      'Most treatments are done within 48 hours.', 'Questions? Reply here or message us on Instagram: https://ig.me/m/shoelab.brmn.', '{signoff}'],
  },

  /* ── account ──────────────────────────────────────────────────────── */
  verifyEmail: {
    s: 'Confirm your email address',
    b: ['Hi {name},', 'Welcome to ShoeLab. Please confirm that this is your email address — it keeps your account safe and lets you bid, buy and sell in the ShoeLab Vault.', '{newsLine}',
      'The link works for 7 days.', 'If you did not create an account, you can ignore this email.'],
    c: 'Confirm my email',
  },
  passwordReset: {
    s: 'Reset your ShoeLab password',
    b: ['Hi {name},', 'We received a request to reset your ShoeLab password. Use the button within 1 hour to choose a new one.',
      'If you did not ask for this, you can safely ignore this email.'],
    c: 'Choose a new password',
  },

  /* ── Vault: listings ──────────────────────────────────────────────── */
  listingSubmitted: {
    s: 'We are checking your listing',
    b: ['Hi {name},', 'Thanks for listing your {title} (EU {size}).', '{next}', 'This usually takes less than one working day.'],
    c: 'View your listing',
  },
  listingLive: {
    s: 'Congratulations — your {title} is live',
    b: ['Hi {name},', 'Congratulations! Your {title} passed our review and is now live in the ShoeLab Vault.', '{note}', '%rows', '{asked}', '{next}', '{share}'],
    c: 'See your listing',
  },
  listingNeedsMore: {
    s: 'A few more photos to verify your {title}',
    b: ['Hi {name},', 'Before a specialist approves your listing, our authenticity check needs a little more:', '%message', 'Add it in My Vault — it takes a minute. As soon as it is in, we check again.'],
    c: 'Add it in My Vault',
  },
  listingRejected: {
    s: 'We could not accept your {title}',
    b: ['Hi {name},', 'Our specialist could not approve this listing:', '%message', 'You are welcome to list it again with the issue fixed.'],
    c: 'List a pair',
  },
  auctionNoBids: {
    s: 'Your auction ended without bids',
    b: ['Hi {name},', 'Your {title} did not receive any bids. You can relist it in one click — with a lower start price or as Buy Now. Your photos are kept.'],
    c: 'Relist it',
  },

  /* ── Vault: bids and offers ───────────────────────────────────────── */
  outbid: {
    s: 'You have been outbid on {title}',
    b: ['Hi {name},', 'Someone placed a higher bid on {title}. The price is now {price}.', 'Bid again before the auction ends.'],
    c: 'Bid again',
  },
  offerReceived: {
    s: 'New offer: {amount} for {title}',
    b: ['Hi {name},', 'Someone offered {amount} for your {title} (listed at {price}).', '%message', 'Accept, decline or counter within 48 hours.'],
    c: 'Answer the offer',
  },
  offerDeclined: {
    s: 'Your offer was declined',
    b: ['Hi {name},', 'Your offer of {amount} for {title} was declined. You can still buy it at the listed price or make a new offer.'],
    c: 'View the pair',
  },
  counterOffer: {
    s: 'Counter-offer: {amount} for {title}',
    b: ['Hi {name},', 'The seller countered your offer of {offer} for {title} with {amount}.', 'Accept or decline within 48 hours.'],
    c: 'Answer the counter-offer',
  },

  /* ── Vault: the sale ──────────────────────────────────────────────── */
  boughtNow: {
    s: 'You bought {title}',
    b: ['Hi {name},', 'You bought {title} (EU {size}).', '%rows', 'Complete payment within 72 hours to secure the pair.'],
    c: 'Pay now',
  },
  wonAuction: {
    s: 'You won the auction for {title}',
    b: ['Hi {name},', 'Congratulations — you won the auction for {title} (EU {size}).', '%rows', 'Complete payment within 72 hours to secure the pair.'],
    c: 'Pay now',
  },
  offerAccepted: {
    s: 'Your offer was accepted: {title}',
    b: ['Hi {name},', 'The seller accepted your offer for {title} (EU {size}).', '%rows', 'Complete payment within 72 hours to secure the pair.'],
    c: 'Pay now',
  },
  sold: {
    s: 'Sold: {title}',
    b: ['Hi {name},', 'Your {title} sold for {price}.', '{payoutLine}', 'We will email you shipping instructions as soon as the buyer has paid. Nothing to post yet.'],
  },
  paymentManual: {
    s: 'Payment for {title}',
    b: ['Hi {name},', 'Thanks. We will email you payment details for {amount} within one working day. The pair stays reserved for you meanwhile.'],
  },
  paidShip: {
    s: 'Paid — please ship {title}',
    b: ['Hi {name},', 'The buyer has paid for {title} (order #{order}).', '{howToShip}', '%address', 'Please ship within three working days.'],
    c: 'Enter the tracking number',
  },
  paymentReceived: {
    s: 'Payment received for {title}',
    b: ['Hi {name},', 'Thanks — we have your payment of {amount} for {title}.', '{next}'],
    c: 'Follow your order',
  },
  shippedToBuyer: {
    s: 'Your {title} is on its way',
    b: ['Hi {name},', 'The seller posted your pair.', '%rows', 'When it arrives, check it and confirm delivery — or report a problem before you confirm.'],
    c: 'Confirm delivery',
  },
  unpaidCancelled: {
    s: 'Sale cancelled — the buyer did not pay',
    b: ['Hi {name},', 'The buyer did not pay within 72 hours, so order #{order} for {title} was cancelled. You can relist the pair in one click.'],
    c: 'Relist it',
  },

  /* ── Vault: delivery, payouts and refunds ─────────────────────────── */
  delivered: {
    s: 'Delivered — your payout is being prepared',
    b: ['Hi {name},', 'The buyer confirmed delivery of order #{order} ({title}). Your payout of {payout} is being prepared.'],
  },
  deliveredAuto: {
    s: 'Order #{order} counts as delivered',
    b: ['Hi {name},', 'Order #{order} ({title}) counts as delivered: two weeks have passed since shipping without a problem report. Your payout of {payout} is being prepared.'],
  },
  payoutSent: {
    s: 'Your payout of {payout} is on its way',
    b: ['Hi {name},', 'We sent {payout} for order #{order} ({title}) to your Stripe account. Stripe pays it out to your bank on your usual schedule — usually within a few working days.'],
    c: 'Open your payouts',
  },
  payoutSetupNeeded: {
    s: 'Set up payouts to receive {payout}',
    b: ['Hi {name},', 'Order #{order} ({title}) is complete and {payout} is waiting for you. To receive it, finish setting up payouts with our payment partner Stripe — it takes about 3 minutes.'],
    c: 'Set up payouts',
  },
  refundIssued: {
    s: 'Refund for order #{order}',
    b: ['Hi {name},', 'We refunded {amount} for order #{order} ({title}) to your original payment method. Depending on your bank it shows up within 5–10 working days.', '%message'],
  },
  refundManual: {
    s: 'Refund for order #{order}',
    b: ['Hi {name},', 'We are refunding your payment of {amount} for order #{order} ({title}) in full. We will be in touch about the transfer within one working day.', '%message'],
  },
  refundedSeller: {
    s: 'Order #{order} was refunded',
    b: ['Hi {name},', 'After reviewing the buyer’s report, we refunded order #{order} ({title}):', '%message', 'We will be in touch about returning the pair.'],
  },

  /* ── Vault: problems and feedback ─────────────────────────────────── */
  problemReceived: {
    s: 'We received your report on order #{order}',
    b: ['Hi {name},', 'Thanks for telling us. The seller is not paid while a ShoeLab specialist looks into it. We will get back to you within one working day.', 'Your report:', '%message'],
  },
  problemSeller: {
    s: 'The buyer reported a problem with order #{order}',
    b: ['Hi {name},', 'The buyer of {title} reported a problem with the delivery. Your payout is on hold while a ShoeLab specialist looks into it. We will contact you shortly.'],
  },
  disputeReleased: {
    s: 'Problem resolved — payout released',
    b: ['Hi {name},', 'Our specialist closed the report on order #{order}. Your payout of {payout} is being released.', '%message'],
  },
  disputeClosed: {
    s: 'Your report on order #{order} is closed',
    b: ['Hi {name},', 'Our specialist reviewed your report and closed it.', '%message', 'Questions? Just reply to this email.'],
  },
  feedbackNew: {
    s: 'New {rating} feedback',
    b: ['Hi {name},', 'The buyer of order #{order} left {rating} feedback.', '%message'],
  },

  /* ── Vault: the lab ───────────────────────────────────────────────── */
  labArrived: {
    s: '{title} arrived at the lab',
    b: ['Hi {name},', 'Your pair is with our specialists now. We will let you know the result.'],
  },
  labPassedBuyer: {
    s: 'Authenticated: {title}',
    b: ['Hi {name},', 'Good news — your pair passed our in-lab authentication. It ships to you next.', '%message'],
  },
  labPassedSeller: {
    s: 'Authenticated: {title}',
    b: ['Hi {name},', 'Your pair passed authentication. Your payout of {payout} follows once it has reached the buyer.'],
  },
  labFailedBuyer: {
    s: 'Order #{order} did not pass authentication',
    b: ['Hi {name},', 'Our specialists could not authenticate this pair, so it will not be sent to you. Your payment of {amount} is refunded in full.'],
  },
  labFailedSeller: {
    s: '{title} did not pass authentication',
    b: ['Hi {name},', 'Our specialists could not authenticate the pair:', '%message', 'We will be in touch about returning it to you.'],
  },
  labShipped: {
    s: 'Authenticated and on its way: {title}',
    b: ['Hi {name},', 'Your Lab Verified pair is on its way.', '%rows', 'When it arrives, confirm delivery — or report a problem before you confirm.'],
    c: 'Confirm delivery',
  },

  /* ── support ──────────────────────────────────────────────────────── */
  supportReceived: {
    s: 'We received your message (#{ticket})',
    b: ['Hi {name},', 'Thanks for getting in touch. A ShoeLab specialist will reply within one working day — usually much sooner. Simply reply to this email to add anything.', 'Your message:', '%message'],
  },
  supportReply: {
    s: 'Re: your ShoeLab request #{ticket}',
    b: ['Hi {name},', '%message', 'Simply reply to this email if you have more questions.', '{team}'],
  },

  /* ── to the studio (written in the studio's language) ─────────────── */
  sBookingNew: {
    s: '{tag} {customer} — {when} — {service}',
    b: ['New booking {ref}.', '%rows', '%message', 'Reply to this email to reach the customer directly.'],
  },
  sBookingPaid: {
    s: '[PAID] {customer} — {when} — {amount}',
    b: ['Payment received for booking {ref}. The appointment is confirmed.', '%rows', 'Reply to this email to reach the customer.'],
  },
  sContact: {
    s: 'Contact form — {customer}',
    b: ['A message from the contact form:', '%rows', '%message'],
  },
  sReview: {
    s: 'New review pending approval — {customer} ({rating}★)',
    b: ['{customer} left a {rating}-star review:', '%message'],
  },
  sCheckFlag: {
    s: '[VAULT] Lab Check flagged a listing: {title}',
    b: ['The Lab Check found details that do not match a genuine pair. Please look closely before you decide.', '%rows', '%message'],
    c: 'Open the lab console',
  },
  sListingReview: {
    s: '[VAULT] New listing to review: {title}',
    b: ['A new listing is waiting for review.', '%rows'],
    c: 'Open the lab console',
  },
  sSale: {
    s: '[VAULT] Sale #{order}: {title} for {price}',
    b: ['A pair has sold. The buyer now has 72 hours to pay.', '%rows'],
  },
  sPaymentNeeded: {
    s: '[VAULT] Payment details needed for order #{order}',
    b: ['Card payments are not switched on, so please email {buyerEmail} payment details for {amount} ({title}). Mark the order as paid in the lab console once the money has arrived.'],
    c: 'Open the lab console',
  },
  sIncoming: {
    s: '[VAULT] Incoming to the lab: order #{order}',
    b: ['A Lab Verified pair is on its way to you.', '%rows'],
    c: 'Open the lab console',
  },
  sProblem: {
    s: '[VAULT] PROBLEM reported on order #{order}: {title}',
    b: ['A buyer reported a problem. The payout is on hold until you release it or refund the buyer.', '%rows', 'The buyer says:', '%message'],
    c: 'Open the lab console',
  },
  sLabAddress: {
    s: '[VAULT] Send the lab address: order #{order}',
    b: ['Order #{order} ({title}) is paid and the seller has to post it to the lab. DROPOFF_ADDRESS is not set, so the seller was told the address follows by email. Please send it to them.', '%rows'],
  },
  sPayoutDue: {
    s: '[VAULT] PAYOUT due: order #{order} — {payout}',
    b: ['Order #{order} ({title}) is delivered ({how}). Please pay the seller by bank transfer.', '%rows'],
  },
  sPayoutFailed: {
    s: '[VAULT] Payout failed for order #{order}',
    b: ['Stripe could not send the payout for order #{order} ({title}). You can retry it from the lab console.', '%message'],
    c: 'Open the lab console',
  },
  sRefund: {
    s: '[VAULT] REFUND order #{order}',
    b: ['Please refund {amount} to {buyerEmail} by hand — this order was not paid through Stripe.', '%message'],
  },
  sRefunded: {
    s: '[VAULT] Refunded order #{order} — {amount}',
    b: ['Stripe refunded {amount} to the buyer of order #{order} ({title}). Arrange the return of the pair if needed.', '%message'],
  },
  sRefundFailed: {
    s: '[VAULT] Refund failed for order #{order}',
    b: ['Stripe could not refund {amount} for order #{order} ({title}). Please refund it from the Stripe dashboard.', '%message'],
  },
  sSupport: {
    s: '[VAULT] Support request #{ticket}: {topic}',
    b: ['{customer} needs a specialist.', '%rows', 'Summary:', '%message', '%transcript', 'Reply to this email, or answer from the lab console.'],
    c: 'Open the lab console',
  },
  // ── the Legit Check ──
  legitPayManual: {
    s: 'Payment for your Legit Check: {title}',
    b: ['Hi {name},', 'Thanks for your Legit Check. We will email you payment details for {amount} within one working day; the check starts as soon as the payment is in.'],
  },
  legitPaid: {
    s: 'We are checking your {title}',
    b: ['Hi {name},', 'Thanks — your Legit Check {ref} has started. Our authenticity check is looking at your photos now, and a ShoeLab specialist gives you the answer, usually within 24 hours.', 'If we need another photo, we will email you.'],
    c: 'Open My Vault',
  },
  legitNeedsMore: {
    s: 'A few more photos for your Legit Check: {title}',
    b: ['Hi {name},', 'To give you a sure answer, our authenticity check needs a little more:', '%message', '{tip}', 'Add it in My Vault. As soon as it is in, we check again.'],
    c: 'Add it in My Vault',
  },
  legitResult: {
    s: 'Your Legit Check result: {title}',
    b: ['Hi {name},', 'Your Legit Check {ref} is done.', '{verdictLine}', '%message', '{next}'],
    c: 'See the result',
  },
  sLegitNew: {
    s: '[VAULT] Legit Check {ref}: {title}',
    b: ['A Legit Check has been paid. The Lab Check looks at it first; then it waits for your answer in the lab console.', '%rows'],
    c: 'Open the lab console',
  },
  sLegitPayment: {
    s: '[VAULT] Payment details needed for Legit Check {ref}',
    b: ['Card payments are not switched on, so please email {email} payment details for {amount} ({title}). Mark it as paid in the lab console (Legit Checks) once the money has arrived; the check then starts.'],
    c: 'Open the lab console',
  },
  sLegitRefund: {
    s: '[VAULT] Refund Legit Check {ref}',
    b: ['The check could not reach a verdict, so please refund {amount} to {email} by hand ({title}).'],
  },
  // ── reviews and the satisfaction survey ──
  reviewInvite: {
    s: 'How was your {service}?',
    b: ['Hi {name},', 'Thanks for visiting ShoeLab. You asked us to check in after your appointment: how happy are you with your {service}?', 'It takes a minute — and it helps us and other sneaker lovers in Bremen.'],
    c: 'Rate your experience',
  },
  reviewLive: {
    s: 'Your review is live',
    b: ['Hi {name},', 'Thank you — your review is now on shoelabonline.de for everyone to read.', '%message'],
    c: 'See your review',
  },
  reviewReply: {
    s: 'ShoeLab replied to your review',
    b: ['Hi {name},', 'The ShoeLab team answered your review:', '%message'],
    c: 'See the reply',
  },
  sReviewNew: {
    s: '[REVIEW] {stars} {topic}',
    b: ['A new review is waiting for you in the lab console. Publish it (positive or negative), or reject it only for a stated reason.', '%rows', '%message'],
    c: 'Open the lab console',
  },
  sIdea: {
    s: '[IDEA] {topic}',
    b: ['Someone has an idea for ShoeLab:', '%rows', '%message'],
    c: 'Open the lab console',
  },
  // the console's admin tools (see functions/_shared/admin.js)
  admWarning: {
    s: 'A warning about your ShoeLab account',
    b: ['Hi {name},', 'We are writing about how your account was used on the ShoeLab Vault. This is a formal warning: nothing on your account is limited for now.', '%rows', '%message',
      'If it happens again, we may limit, suspend or close your account.', '{terms}', '{appeal}'],
  },
  admRestricted: {
    s: 'Your ShoeLab account has been limited',
    b: ['Hi {name},', 'We have limited what your account can do on the ShoeLab Vault: {scope}.', '%rows', '%message',
      'Everything else works as before, and orders you have already started can be completed as usual.', '{terms}', '{appeal}'],
  },
  admHidden: {
    s: 'Your listings are hidden from the Vault',
    b: ['Hi {name},', 'We have hidden your listings from the ShoeLab Vault: other members cannot see or buy them for now. You can still see them in My Vault.', '%rows', '%message', '{terms}', '{appeal}'],
  },
  admListingHidden: {
    s: 'Your listing {title} is hidden',
    b: ['Hi {name},', 'We have hidden your listing {title} from the ShoeLab Vault: other members cannot see or buy it for now.', '%rows', '%message', '{terms}', '{appeal}'],
    c: 'See your listing',
  },
  admListingRemoved: {
    s: 'We removed your listing {title}',
    b: ['Hi {name},', 'We have removed your listing {title} from the ShoeLab Vault. If it was an auction, it ended without a sale and the bidders have been told.', '%rows', '%message', '{terms}', '{appeal}'],
  },
  admSuspended: {
    s: 'Your ShoeLab account is suspended',
    b: ['Hi {name},', 'We have suspended your ShoeLab Vault account until {until}. While it is suspended, you cannot list, buy, bid or make offers, and your listings are hidden. Your bids in running auctions and your open offers have been withdrawn.',
      '%rows', '%message', '{open}', '{terms}', '{appeal}'],
  },
  admBanned: {
    s: 'Your ShoeLab account has been closed',
    b: ['Hi {name},', 'We have closed your ShoeLab Vault account. You can no longer sign in, your listings have been removed, and your bids and open offers have been withdrawn.',
      '%rows', '%message', '{open}', '{terms}', '{appeal}'],
  },
  admLifted: {
    s: 'Good news about your ShoeLab account',
    b: ['Hi {name},', 'Good news: {what}.', 'Thank you for being part of the ShoeLab Vault.'],
    c: 'See your listing',
  },
  admMessage: {
    s: 'A message from the ShoeLab team',
    b: ['Hi {name},', '%message', 'Questions? Just reply to this email.'],
  },
  admDeleted: {
    s: 'Your ShoeLab account has been deleted',
    b: ['Hi {name},', '{why}', '%message',
      'Your personal details have been removed. Records of past orders are kept for as long as German tax law requires (up to ten years) and are not used for anything else.',
      'If you think this is a mistake, reply to this email.'],
  },
  admRefund: {
    s: 'Refund for order #{order}',
    b: ['Hi {name},', 'We have issued {which} of {amount} for order #{order} ({title}).', '%message', '{how}'],
  },
  admRefundSeller: {
    s: 'Order #{order}: the buyer was refunded',
    b: ['Hi {name},', 'We have refunded {amount} to the buyer of order #{order} ({title}).', '%message', '{cut}', 'Questions? Just reply to this email.'],
  },
  admOrderCancelled: {
    s: 'Order #{order} was cancelled',
    b: ['Hi {name},', 'The ShoeLab team has cancelled order #{order} ({title}).', '%message', '{refund}', '{relist}'],
    c: 'Open My Vault',
  },
  admAuctionEnded: {
    s: 'The auction for {title} has ended',
    b: ['Hi {name},', 'The ShoeLab team has ended the auction for {title} that you bid on. It ended without a sale: your bid no longer counts and you do not have to pay anything.',
      'Sorry for the trouble — there are more pairs waiting in the Vault.'],
  },
  reportReceived: {
    s: 'We received your report #{report}',
    b: ['Hi {name},', 'Thank you: we received your report about {what} ({reason}). A member of our team looks at every report, usually within two working days, and we will email you our decision.',
      'Reports are confidential: we do not tell the member you reported who you are.'],
  },
  reportDecided: {
    s: 'Your report #{report}: our decision',
    b: ['Hi {name},', 'We have looked into your report about {what}.', '{outcome}', '%message', 'Thank you for helping to keep the Vault safe.'],
  },
  sReport: {
    s: '[REPORT] {kind}: {what}',
    b: ['Someone has reported something on the Vault:', '%rows', '%message'],
    c: 'Open the lab console',
  },
  sTest: {
    s: '[TEST] ShoeLab email check',
    b: ['This is a test from /api/health?testmail=1.', 'If you are reading it, emails from the website reach {to}.'],
  },

  /* ── ShoeLab news ─────────────────────────────────────────────────── */
  // the studio's own words ({subject}, {message}) inside the recipient's language
  news: { s: '{subject}', b: ["Hi {name},", '{message}', '{signoff}'], c: "Learn more" },
  newsWelcome: { s: "You're subscribed to ShoeLab news", b: ["Hi {name},", "Thank you — from now on you hear from us first when there is real news: the date we reopen, new treatments and what's new in the Vault. No spam, only what is worth an email.", "You can unsubscribe at any time, with the link at the bottom of every news email or in your account.", '{signoff}'], c: "Open my account" },
  /* ── "Verträge hier kündigen" (§ 312k BGB) ─────────────────────────── */
  cancelReceived: { s: "Your cancellation has been received — {ref}", b: ["Hi {name},","This confirms that we received your cancellation on {at}. Here is what you sent us:","%rows","{outcome}","Didn't send this, or changed your mind? Just reply to this email.","{signoff}"] },
  sCancel: { s: "[CANCELLATION] {customer} — {ref}", b: ["A contract cancellation came in through the \"Verträge hier kündigen\" form on {at}:","%rows","{studioNote}"] },
};
