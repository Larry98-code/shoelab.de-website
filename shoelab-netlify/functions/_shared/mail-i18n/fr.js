// ShoeLab emails — French (fr), the translation of en.js (which explains the format).
// French typography: no-break spaces before : ; ? ! and after n° are typed as real
// (invisible) characters: U+00A0 before : and after n°, U+202F before ; ? !
export default {
  _: {
    // booking consent (§ 356 Abs. 4 BGB) and the "Verträge hier kündigen" form (§ 312k BGB)
    earlyStart: "Tu nous as demandé de commencer la prestation avant la fin du délai de rétractation de 14 jours et tu as confirmé savoir que ton droit de rétractation prend fin une fois la prestation entièrement exécutée. Si tu te rétractes avant, tu paies un montant proportionnel au travail déjà effectué.",
    termsLine: "Nos conditions générales (AGB) : https://shoelabonline.de/agb.html — informations sur la rétractation : https://shoelabonline.de/widerruf.html",
    cxRef: "Référence",
    cxContract: "Contrat",
    cxDetail: "Détails du contrat",
    cxKind: "Type de résiliation",
    cxWhen: "Résiliation à compter du",
    cxReason: "Motif",
    cxReceived: "Reçue le",
    cxEnds: "Le contrat prend fin le",
    cx_plan: "Formule mensuelle (abonnement)",
    cx_booking: "Rendez-vous réservé",
    cx_vault: "Compte ShoeLab / Vault",
    cx_other: "Autre contrat",
    cxOrdinary: "Résiliation ordinaire",
    cxExtra: "Résiliation extraordinaire (pour motif grave)",
    cxNext: "Prochaine date possible",
    cxAuto: "Ta formule mensuelle est résiliée. Elle reste active jusqu’à la date indiquée ci-dessus ; ensuite, plus rien ne sera prélevé.",
    cxManual: "Nous traitons ta résiliation et te confirmons par e-mail la date exacte de fin du contrat sous deux jours ouvrés.",
    // ShoeLab news (_shared/news.js): the line in the confirmation email, and every news email's footer
    verifyNews: "Tu as aussi demandé les actus ShoeLab. En confirmant ton e-mail, tu les actives : on t’écrit quand il y a de vraies nouvelles — comme la date de réouverture — et tu peux te désabonner à tout moment.",
    newsWhy: "Tu reçois cet e-mail car cette adresse est inscrite aux actus ShoeLab.", newsUnsub: "Se désabonner",
    // the console's admin tools: the reasons we give (DSA Art. 17), reports (Art. 16)
    rs_counterfeit: 'Articles contrefaits ou non authentiques', rs_misleading: 'Une annonce trompeuse : l’article n’est pas conforme à la description',
    rs_nonpayment: 'Non-paiement d’articles remportés ou achetés', rs_nonshipment: 'Non-envoi d’articles vendus',
    rs_fraud: 'Fraude, ou tentative de tromper d’autres membres', rs_offplatform: 'Demande de payer ou de traiter en dehors du Vault',
    rs_abuse: 'Comportement abusif ou menaçant', rs_prohibited: 'Un article qui ne peut pas être vendu sur le Vault',
    rs_multiple: 'Plusieurs comptes, ou contournement d’une restriction antérieure', rs_terms: 'Un autre manquement aux conditions du Vault',
    rs_request: 'À ta demande', rs_other: 'Un autre motif (voir ci-dessous)',
    rsWhy: 'Motif', admScope: 'Limité', admUntil: 'Fin', untilNotice: 'pas de date fixée (jusqu’à nouvel ordre)',
    scopeSell: 'la vente (nouvelles annonces, remises en vente et acceptation d’offres)', scopeBuy: 'l’achat (enchères, Achat immédiat et offres)', scopeBoth: 'l’achat et la vente',
    admTermsRef: 'Cette décision repose sur les sections 12 et 13 des conditions du ShoeLab Vault : https://shoelabonline.de/vault-terms.html#en-13',
    admAppeal: 'Si tu n’es pas d’accord, réponds à cet e-mail dans un délai de six mois en nous expliquant pourquoi. Un membre de notre équipe qui n’a pas participé à cette décision la réexaminera et te répondra. Ton droit de saisir la justice n’est pas affecté.',
    admOpenOrders: 'Les commandes que tu as déjà commencées doivent tout de même être menées à terme : tu peux toujours te connecter pour les payer, les expédier ou les confirmer.',
    admOpenOrdersBan: 'Nous te contacterons séparément au sujet des commandes encore en cours.',
    liftRestrict: 'tu peux de nouveau acheter et vendre sur le Vault sans limite', liftHide: 'tes annonces sont de nouveau visibles dans le Vault',
    liftAccount: 'ton compte est de nouveau pleinement actif', liftListing: 'ton annonce {title} est de nouveau visible dans le Vault',
    delByRequest: 'Comme tu nous l’as demandé, nous avons supprimé ton compte ShoeLab.', delByUs: 'Nous avons supprimé ton compte ShoeLab.',
    refundFull: 'un remboursement intégral', refundPart: 'un remboursement partiel',
    refundStripe: 'L’argent est reversé sur la carte ou le compte avec lequel tu as payé. Selon ta banque, il apparaîtra sous 5 à 10 jours ouvrés.',
    refundBank: 'Nous te le renverrons par virement bancaire et te recontacterons sous un jour ouvré.',
    refundCut: 'Nous avons repris {cutAmount} sur ton versement pour cette commande.',
    cancelRefundStripe: 'Ton paiement de {refundAmount} est reversé sur la carte ou le compte avec lequel tu as payé (5 à 10 jours ouvrés selon ta banque).',
    cancelRefundBank: 'Nous te rembourserons ton paiement de {refundAmount} par virement bancaire et te recontacterons sous un jour ouvré.',
    admRelist: 'Ton annonce est terminée : tu peux remettre la paire en vente dans Mon Vault en un clic.',
    rp_counterfeit: 'Contrefaçon ou faux', rp_misleading: 'Non conforme ou trompeur', rp_prohibited: 'Interdit sur le Vault',
    rp_offplatform: 'Demande un paiement hors du Vault', rp_fraud: 'Arnaque ou fraude', rp_abuse: 'Comportement abusif', rp_other: 'Autre chose',
    rpListing: 'Annonce', rpMember: 'Membre', rpWhat: 'Signalé', rpWhy: 'Motif',
    rpActioned: 'Nous avons constaté un manquement à nos conditions et avons pris des mesures. Pour protéger la vie privée de chacun, nous ne pouvons pas te dire précisément ce que nous avons fait.',
    rpDismissed: 'Nous avons examiné la situation avec attention et n’avons constaté aucun manquement à nos conditions ni à la loi : nous ne prenons donc pas de mesures pour le moment.',
    // a listing just went live
    itemNo: 'Numéro d’article',
    startPrice: 'Prix de départ',
    endsAt: 'Fin de l’enchère',
    payoutEst: 'Tu reçois si elle se vend à ce prix',
    liveNoMorePhotos: 'Inutile d’envoyer les photos supplémentaires demandées plus tôt : ta paire est approuvée.',
    liveNextFixed: 'Et maintenant : les acheteurs peuvent l’acheter tout de suite. Dès qu’elle est vendue, nous t’écrivons ; tu l’expédies sous trois jours ouvrés et tu es payé dès que l’acheteur l’a reçue.',
    liveNextOffers: 'Et maintenant : les acheteurs peuvent l’acheter tout de suite ou te faire une offre, que tu acceptes, refuses ou contres dans My Vault. Dès qu’elle est vendue, nous t’écrivons ; tu l’expédies sous trois jours ouvrés et tu es payé dès que l’acheteur l’a reçue.',
    liveNextAuction: 'Et maintenant : l’enchère dure jusqu’au {ends}. Nous t’écrivons dès qu’elle se termine avec un gagnant ; tu l’expédies sous trois jours ouvrés et tu es payé dès que l’acheteur l’a reçue.',
    liveShare: 'Astuce : partage le lien de ton annonce sur Instagram ou avec tes amis — les paires partagées se vendent plus vite.',
    // reviews and the satisfaction survey
    t_studio: 'Nettoyage au studio', t_vault_buy: 'Achat dans le Vault', t_vault_sell: 'Vente dans le Vault', t_legit: 'Legit Check', t_shop: 'Boutique', t_other: 'Autre chose',
    it_studio: 'Le studio', it_vault: 'Le Vault', it_legit: 'Le Legit Check', it_shop: 'La boutique', it_website: 'Le site', it_other: 'Autre chose',
    topic: 'Sujet', rated: 'Note', nps: 'Recommanderait', verifiedRow: 'Vérifié', publicRow: 'À publier', photosRow: 'Photos', privateNote: 'Remarque privée', yes: 'oui', no: 'non',
    // the Legit Check, and the cleaning a buyer adds to a Lab Verified order
    mode: 'Contrôle pour', modeBuy: 'Achat', modeSell: 'Vente (certificat)', platform: 'Plateforme', asked: 'Prix demandé', customer: 'Client',
    cleaning: 'Nettoyage avant l’envoi', addon_refresh: 'The ShoeLab Refresh', addon_revival: 'The ShoeLab Revival',
    legitTipBuy: 'Astuce : dans Mon Vault, tu trouveras un message tout prêt pour le vendeur, qui lui demande tout d’un coup.',
    lr_authentic: 'Verdict : authentique. Notre spécialiste n’a rien trouvé qui contredise une paire authentique.',
    lr_not_authentic: 'Verdict : pas authentique. Notre spécialiste a trouvé des détails qui ne correspondent pas à une paire authentique.',
    lr_inconclusive: 'Les photos dont nous disposons ne nous ont pas permis d’arriver à un verdict sûr.',
    lrCert: 'Ton certificat est prêt dans Mon Vault : ajoute son image ou son lien à ton annonce pour que les acheteurs puissent le vérifier.',
    lrBuyOk: 'D’après les photos, rien ne s’oppose à l’achat. À la réception, compare la paire avec ces photos.',
    lrBuyNo: 'Nous te déconseillons d’acheter cette paire. Si tu as déjà payé, utilise la protection acheteur de l’app sur laquelle tu l’as achetée.',
    lrSellNo: 'Nous ne pouvons pas émettre de certificat pour cette paire.',
    lrRefund: 'Nous t’avons remboursé.',
    lrRefundManual: 'Nous te rembourserons sous quelques jours ouvrés.',
    // the Lab Check (authenticity check) in studio emails
    verdict: 'Verdict', confidence: 'Certitude', vd_authentic: 'Authentique', vd_likely_authentic: 'Probablement authentique', vd_inconclusive: 'Pas concluant', vd_likely_counterfeit: 'Probablement contrefaite', vd_counterfeit: 'Contrefaçon',
    hi: 'Bonjour {name},', hiAll: 'Bonjour,',
    signoff: 'À bientôt,\nShoeLab', team: 'L’équipe ShoeLab', vaultTeam: 'L’équipe du ShoeLab Vault',
    readIn: 'Lire cet e-mail dans une autre langue :',
    footer: 'ShoeLab · Studio de soin de sneakers · Brême',
    footerVault: 'ShoeLab Vault · revente de sneakers authentifiées par ShoeLab, Brême',
    replyHint: 'Des questions ? Réponds simplement à cet e-mail.',
    instagram: 'Tu peux aussi nous envoyer un message privé sur Instagram : https://ig.me/m/shoelab.brmn.',
    dropoffTitle: 'Adresse de dépôt :', dropoffLater: 'Nous t’enverrons l’adresse exacte de dépôt par e-mail avant ton rendez-vous.',
    // table labels
    ref: 'Référence', when: 'Date', service: 'Prestation', plan: 'Formule', amount: 'Montant', toPay: 'À régler au studio', paid: 'Montant payé',
    item: 'Article', auth: 'Authentification', ship: 'Livraison', total: 'Total', commission: 'Commission ShoeLab',
    postage: 'Remboursement du port', payout: 'Versement au vendeur', order: 'Commande', tracking: 'Numéro de suivi', size: 'Taille', price: 'Prix',
    tier: 'Vérification', format: 'Type de vente', seller: 'Vendeur', buyer: 'Acheteur', email: 'E-mail', phone: 'Téléphone',
    name: 'Nom', notes: 'Remarques', language: 'Langue', payment: 'Paiement', status: 'Statut', category: 'Sujet',
    oneTime: 'À l’unité', monthly: 'Abonnement mensuel', atStudio: 'Au studio — rien n’a encore été débité', online: 'En ligne via Stripe',
    whenAt: '{date} à {time}',
    // shared sentences and words
    tierLab: 'Lab Verified', tierPhoto: 'Photo Verified', auction: 'Vente aux enchères', fixed: 'Achat immédiat',
    nextPhotoCheck: 'Un spécialiste ShoeLab examine maintenant tes photos pour vérifier l’authenticité de la paire. Si tout concorde, ton annonce sera mise en ligne avec le badge Photo Verified.',
    nextLabCheck: 'Nous jetons un rapide coup d’œil à ton annonce, puis nous la mettons en ligne. Une fois la paire vendue, tu l’envoies à notre lab : un spécialiste l’authentifie à la main avant qu’elle ne parte chez l’acheteur.',
    liveLab: 'Tous les acheteurs voient qu’elle sera contrôlée à la main dans notre lab avant l’expédition.',
    livePhoto: 'Nos spécialistes ont vérifié tes photos : ton annonce affiche donc le badge Photo Verified.',
    paidNextLab: 'Le vendeur envoie maintenant la paire à notre lab. Un spécialiste l’authentifie avant qu’elle ne poursuive sa route jusqu’à toi.',
    paidNextPhoto: 'Le vendeur va maintenant t’envoyer la paire. Tu recevras le numéro de suivi par e-mail.',
    shipLab: 'Envoie la paire à ShoeLab pour authentification — et non à l’acheteur. Glisse dans la boîte un mot indiquant la commande n° {order}, puis saisis le numéro de suivi dans ton tableau de bord Vault.',
    shipPhoto: 'Envoie la paire directement à l’acheteur, puis saisis le numéro de suivi dans ton tableau de bord Vault. Adresse de l’acheteur :',
    labAddressLater: 'Nous t’enverrons l’adresse du lab ShoeLab par e-mail sous un jour ouvré.',
    // how an order came to count as delivered (studio payout emails)
    howBuyer: 'l’acheteur a confirmé la livraison', howAuto: 'automatiquement, 14 jours après l’expédition',
    howReleased: 'signalement clos en faveur du vendeur', howRetry: 'versement relancé',
    payoutAfterLab: 'Tu recevras {payout} une fois que la paire aura passé notre contrôle au lab et sera arrivée chez l’acheteur.',
    payoutAfterDelivery: 'Tu recevras {payout} dès que l’acheteur aura reçu la paire.',
    ratePos: 'positif', rateNeu: 'neutre', rateNeg: 'négatif',
    catOrder: 'Problème de commande', catPayment: 'Paiement ou versement', catAccount: 'Compte', catAuth: 'Authentification', catTech: 'Problème technique', catOther: 'Autre',
    statusOpen: 'Ouverte', statusAnswered: 'Réponse envoyée',
  },

  /* ── bookings ─────────────────────────────────────────────────────── */
  bookingReserved: {
    s: 'Ton créneau ShoeLab est réservé — {ref}',
    b: ['Bonjour {name},', 'Ton créneau chez ShoeLab est réservé.', '%rows', '%dropoff',
      'Besoin de modifier quelque chose ? Réponds simplement à cet e-mail ou écris-nous sur Instagram : https://ig.me/m/shoelab.brmn.', '{consent}', '{termsLine}', '{signoff}'],
  },
  bookingRequested: {
    s: 'Ta demande de réservation ShoeLab — {ref}',
    b: ['Bonjour {name},', 'Merci d’avoir réservé chez ShoeLab. Nous avons bien reçu ta demande :', '%rows',
      'Tu recevras une confirmation séparée dès que ton paiement aura été validé. Si tu as fermé la page de paiement avant la fin, réponds à cet e-mail : nous te garderons quand même le créneau.',
      '{consent}', '{termsLine}', '{signoff}'],
  },
  bookingPaid: {
    s: 'Paiement confirmé — ton rendez-vous ShoeLab {ref}',
    b: ['Bonjour {name},', 'Ton paiement a bien été accepté et ton rendez-vous est confirmé.', '%rows', '%dropoff',
      'La plupart des soins sont terminés sous 48 heures.', 'Des questions ? Réponds à cet e-mail ou écris-nous sur Instagram : https://ig.me/m/shoelab.brmn.', '{signoff}'],
  },

  /* ── account ──────────────────────────────────────────────────────── */
  verifyEmail: {
    s: 'Confirme ton adresse e-mail',
    b: ['Bonjour {name},', 'Bienvenue chez ShoeLab. Confirme que cette adresse e-mail est bien la tienne : cela protège ton compte et te permet d’enchérir, d’acheter et de vendre dans le ShoeLab Vault.', '{newsLine}',
      'Le lien est valable 7 jours.', 'Si tu n’as pas créé de compte, tu peux ignorer cet e-mail.'],
    c: 'Confirmer mon adresse e-mail',
  },
  passwordReset: {
    s: 'Réinitialise ton mot de passe ShoeLab',
    b: ['Bonjour {name},', 'Nous avons reçu une demande de réinitialisation de ton mot de passe ShoeLab. Utilise le bouton ci-dessous dans l’heure qui suit pour en choisir un nouveau.',
      'Si tu n’as rien demandé, tu peux ignorer cet e-mail sans crainte.'],
    c: 'Choisir un nouveau mot de passe',
  },

  /* ── Vault: listings ──────────────────────────────────────────────── */
  listingSubmitted: {
    s: 'Nous vérifions ton annonce',
    b: ['Bonjour {name},', 'Merci d’avoir mis en vente ta paire {title} (EU {size}).', '{next}', 'Cela prend généralement moins d’un jour ouvré.'],
    c: 'Voir ton annonce',
  },
  listingLive: {
    s: 'Félicitations — ta paire {title} est en ligne',
    b: ['Bonjour {name},', 'Félicitations ! Ta paire {title} a passé notre contrôle et est maintenant en ligne dans le ShoeLab Vault.', '{note}', '%rows', '{asked}', '{next}', '{share}'],
    c: 'Voir ton annonce',
  },
  listingNeedsMore: {
    s: 'Quelques photos de plus pour vérifier : {title}',
    b: ['Bonjour {name},', 'avant qu’un spécialiste n’approuve ton annonce, notre contrôle d’authenticité a besoin d’un peu plus :', '%message', 'Ajoute-le dans Mon Vault — ça prend une minute. Dès que c’est fait, on vérifie à nouveau.'],
    c: 'Ajouter dans Mon Vault',
  },
  listingRejected: {
    s: 'Ton annonce {title} n’a pas pu être acceptée',
    b: ['Bonjour {name},', 'Notre spécialiste n’a pas pu approuver cette annonce :', '%message', 'N’hésite pas à la remettre en vente une fois le problème corrigé.'],
    c: 'Mettre une paire en vente',
  },
  auctionNoBids: {
    s: 'Ta vente aux enchères s’est terminée sans enchère',
    b: ['Bonjour {name},', 'Ta paire {title} n’a reçu aucune enchère. Tu peux la remettre en vente en un clic — avec un prix de départ plus bas ou en Achat immédiat. Tes photos sont conservées.'],
    c: 'La remettre en vente',
  },

  /* ── Vault: bids and offers ───────────────────────────────────────── */
  outbid: {
    s: 'Ton enchère sur {title} a été dépassée',
    b: ['Bonjour {name},', 'Quelqu’un a placé une enchère plus élevée sur la paire {title}. Le prix est maintenant de {price}.', 'Enchéris à nouveau avant la fin de la vente.'],
    c: 'Enchérir à nouveau',
  },
  offerReceived: {
    s: 'Nouvelle offre : {amount} pour {title}',
    b: ['Bonjour {name},', 'Quelqu’un propose {amount} pour ta paire {title} (prix affiché : {price}).', '%message', 'Accepte, refuse ou fais une contre-offre sous 48 heures.'],
    c: 'Répondre à l’offre',
  },
  offerDeclined: {
    s: 'Ton offre a été refusée',
    b: ['Bonjour {name},', 'Ton offre de {amount} pour la paire {title} a été refusée. Tu peux toujours l’acheter au prix affiché ou faire une nouvelle offre.'],
    c: 'Voir la paire',
  },
  counterOffer: {
    s: 'Contre-offre : {amount} pour {title}',
    b: ['Bonjour {name},', 'Le vendeur a répondu à ton offre de {offer} pour la paire {title} par une contre-offre de {amount}.', 'Accepte-la ou refuse-la sous 48 heures.'],
    c: 'Répondre à la contre-offre',
  },

  /* ── Vault: the sale ──────────────────────────────────────────────── */
  boughtNow: {
    s: 'Tu as acheté {title}',
    b: ['Bonjour {name},', 'Tu as acheté la paire {title} (EU {size}).', '%rows', 'Finalise le paiement sous 72 heures pour t’assurer la paire.'],
    c: 'Payer maintenant',
  },
  wonAuction: {
    s: 'Tu as remporté l’enchère pour {title}',
    b: ['Bonjour {name},', 'Félicitations ! Tu as remporté l’enchère pour la paire {title} (EU {size}).', '%rows', 'Finalise le paiement sous 72 heures pour t’assurer la paire.'],
    c: 'Payer maintenant',
  },
  offerAccepted: {
    s: 'Ton offre a été acceptée : {title}',
    b: ['Bonjour {name},', 'Le vendeur a accepté ton offre pour la paire {title} (EU {size}).', '%rows', 'Finalise le paiement sous 72 heures pour t’assurer la paire.'],
    c: 'Payer maintenant',
  },
  sold: {
    s: 'Vendue : {title}',
    b: ['Bonjour {name},', 'Ta paire {title} a été vendue pour {price}.', '{payoutLine}', 'Nous t’enverrons les instructions d’expédition dès que l’acheteur aura payé. Rien à envoyer pour l’instant.'],
  },
  paymentManual: {
    s: 'Paiement de ta paire {title}',
    b: ['Bonjour {name},', 'Merci. Nous t’enverrons par e-mail les informations de paiement pour {amount} sous un jour ouvré. D’ici là, la paire reste réservée pour toi.'],
  },
  paidShip: {
    s: 'Paiement reçu — merci d’expédier {title}',
    b: ['Bonjour {name},', 'L’acheteur a payé ta paire {title} (commande n° {order}).', '{howToShip}', '%address', 'Merci d’expédier la paire sous trois jours ouvrés.'],
    c: 'Saisir le numéro de suivi',
  },
  paymentReceived: {
    s: 'Paiement reçu pour {title}',
    b: ['Bonjour {name},', 'Merci ! Nous avons bien reçu ton paiement de {amount} pour la paire {title}.', '{next}'],
    c: 'Suivre ta commande',
  },
  shippedToBuyer: {
    s: 'Ta paire {title} est en route',
    b: ['Bonjour {name},', 'Le vendeur a expédié ta paire.', '%rows', 'À son arrivée, vérifie-la et confirme la réception — ou signale un problème avant de confirmer.'],
    c: 'Confirmer la réception',
  },
  unpaidCancelled: {
    s: 'Vente annulée — l’acheteur n’a pas payé',
    b: ['Bonjour {name},', 'L’acheteur n’a pas payé sous 72 heures : la commande n° {order} ({title}) a donc été annulée. Tu peux remettre la paire en vente en un clic.'],
    c: 'La remettre en vente',
  },

  /* ── Vault: delivery, payouts and refunds ─────────────────────────── */
  delivered: {
    s: 'Livrée — ton versement est en préparation',
    b: ['Bonjour {name},', 'L’acheteur a confirmé la réception de la commande n° {order} ({title}). Ton versement de {payout} est en préparation.'],
  },
  deliveredAuto: {
    s: 'La commande n° {order} est considérée comme livrée',
    b: ['Bonjour {name},', 'La commande n° {order} ({title}) est considérée comme livrée : deux semaines se sont écoulées depuis l’expédition sans aucun signalement de problème. Ton versement de {payout} est en préparation.'],
  },
  payoutSent: {
    s: 'Ton versement de {payout} est en route',
    b: ['Bonjour {name},', 'Nous avons envoyé {payout} pour la commande n° {order} ({title}) sur ton compte Stripe. Stripe le verse ensuite sur ton compte bancaire selon ton calendrier habituel — généralement sous quelques jours ouvrés.'],
    c: 'Voir tes versements',
  },
  payoutSetupNeeded: {
    s: 'Configure tes versements pour recevoir {payout}',
    b: ['Bonjour {name},', 'La commande n° {order} ({title}) est terminée et une somme de {payout} t’attend. Pour la recevoir, finalise la configuration de tes versements avec notre partenaire de paiement Stripe — cela prend environ 3 minutes.'],
    c: 'Configurer les versements',
  },
  refundIssued: {
    s: 'Remboursement de la commande n° {order}',
    b: ['Bonjour {name},', 'Nous avons remboursé {amount} pour la commande n° {order} ({title}) sur ton moyen de paiement d’origine. Selon ta banque, le montant apparaîtra sous 5 à 10 jours ouvrés.', '%message'],
  },
  refundManual: {
    s: 'Remboursement de la commande n° {order}',
    b: ['Bonjour {name},', 'Nous te remboursons intégralement ton paiement de {amount} pour la commande n° {order} ({title}). Nous te contacterons au sujet du virement sous un jour ouvré.', '%message'],
  },
  refundedSeller: {
    s: 'La commande n° {order} a été remboursée',
    b: ['Bonjour {name},', 'Après examen du signalement de l’acheteur, nous avons remboursé la commande n° {order} ({title}) :', '%message', 'Nous te contacterons pour organiser le retour de la paire.'],
  },

  /* ── Vault: problems and feedback ─────────────────────────────────── */
  problemReceived: {
    s: 'Nous avons bien reçu ton signalement sur la commande n° {order}',
    b: ['Bonjour {name},', 'Merci de nous avoir prévenus. Le vendeur ne sera pas payé tant qu’un spécialiste ShoeLab n’aura pas examiné la situation. Nous revenons vers toi sous un jour ouvré.', 'Ton signalement :', '%message'],
  },
  problemSeller: {
    s: 'L’acheteur a signalé un problème sur la commande n° {order}',
    b: ['Bonjour {name},', 'L’acheteur de ta paire {title} a signalé un problème avec la livraison. Ton versement est suspendu pendant qu’un spécialiste ShoeLab examine la situation. Nous te contacterons très vite.'],
  },
  disputeReleased: {
    s: 'Problème résolu — versement débloqué',
    b: ['Bonjour {name},', 'Notre spécialiste a clôturé le signalement sur la commande n° {order}. Ton versement de {payout} est en cours de déblocage.', '%message'],
  },
  disputeClosed: {
    s: 'Ton signalement sur la commande n° {order} est clôturé',
    b: ['Bonjour {name},', 'Notre spécialiste a examiné ton signalement et l’a clôturé.', '%message', 'Des questions ? Réponds simplement à cet e-mail.'],
  },
  feedbackNew: {
    s: 'Nouvel avis {rating}',
    b: ['Bonjour {name},', 'L’acheteur de la commande n° {order} a laissé un avis {rating}.', '%message'],
  },

  /* ── Vault: the lab ───────────────────────────────────────────────── */
  labArrived: {
    s: 'Ta paire {title} est arrivée au lab',
    b: ['Bonjour {name},', 'Ta paire est maintenant entre les mains de nos spécialistes. Nous te tiendrons au courant du résultat.'],
  },
  labPassedBuyer: {
    s: 'Authentifiée : {title}',
    b: ['Bonjour {name},', 'Bonne nouvelle : ta paire a passé avec succès notre authentification au lab. Elle va maintenant t’être expédiée.', '%message'],
  },
  labPassedSeller: {
    s: 'Authentifiée : {title}',
    b: ['Bonjour {name},', 'Ta paire a passé l’authentification. Ton versement de {payout} suivra dès qu’elle sera arrivée chez l’acheteur.'],
  },
  labFailedBuyer: {
    s: 'La commande n° {order} n’a pas passé l’authentification',
    b: ['Bonjour {name},', 'Nos spécialistes n’ont pas pu authentifier cette paire : elle ne te sera donc pas envoyée. Ton paiement de {amount} est intégralement remboursé.'],
  },
  labFailedSeller: {
    s: 'Ta paire {title} n’a pas passé l’authentification',
    b: ['Bonjour {name},', 'Nos spécialistes n’ont pas pu authentifier la paire :', '%message', 'Nous te contacterons pour organiser son retour.'],
  },
  labShipped: {
    s: 'Authentifiée et en route : {title}',
    b: ['Bonjour {name},', 'Ta paire Lab Verified est en route.', '%rows', 'À son arrivée, confirme la réception — ou signale un problème avant de confirmer.'],
    c: 'Confirmer la réception',
  },

  /* ── support ──────────────────────────────────────────────────────── */
  supportReceived: {
    s: 'Nous avons bien reçu ton message (demande n° {ticket})',
    b: ['Bonjour {name},', 'Merci de nous avoir écrit. Un spécialiste ShoeLab te répondra sous un jour ouvré — souvent bien plus tôt. Pour ajouter quoi que ce soit, réponds simplement à cet e-mail.', 'Ton message :', '%message'],
  },
  supportReply: {
    s: 'Re: ta demande ShoeLab n° {ticket}',
    b: ['Bonjour {name},', '%message', 'Si tu as d’autres questions, réponds simplement à cet e-mail.', '{team}'],
  },

  /* ── to the studio (written in the studio's language) ─────────────── */
  sBookingNew: {
    s: '{tag} {customer} — {when} — {service}',
    b: ['Nouvelle réservation {ref}.', '%rows', '%message', 'Réponds à cet e-mail pour joindre directement le client.'],
  },
  sBookingPaid: {
    s: '[PAID] {customer} — {when} — {amount}',
    b: ['Paiement reçu pour la réservation {ref}. Le rendez-vous est confirmé.', '%rows', 'Réponds à cet e-mail pour joindre le client.'],
  },
  sContact: {
    s: 'Formulaire de contact — {customer}',
    b: ['Nouveau message via le formulaire de contact :', '%rows', '%message'],
  },
  sReview: {
    s: 'Nouvel avis en attente de validation — {customer} ({rating}★)',
    b: ['{customer} a laissé un avis noté {rating}/5 :', '%message'],
  },
  sCheckFlag: {
    s: '[VAULT] Le Lab Check a signalé une annonce : {title}',
    b: ['Le Lab Check a trouvé des détails qui ne correspondent pas à une paire authentique. Regarde attentivement avant de décider.', '%rows', '%message'],
    c: 'Ouvrir la console du lab',
  },
  sListingReview: {
    s: '[VAULT] Nouvelle annonce à vérifier : {title}',
    b: ['Une nouvelle annonce attend sa vérification.', '%rows'],
    c: 'Ouvrir la console du lab',
  },
  sSale: {
    s: '[VAULT] Vente n° {order} : {title} pour {price}',
    b: ['Une paire a été vendue. L’acheteur a maintenant 72 heures pour payer.', '%rows'],
  },
  sPaymentNeeded: {
    s: '[VAULT] Informations de paiement à envoyer : commande n° {order}',
    b: ['Le paiement par carte n’est pas activé : envoie par e-mail à {buyerEmail} les informations de paiement pour {amount} ({title}). Marque la commande comme payée dans la console du lab dès que l’argent est arrivé.'],
    c: 'Ouvrir la console du lab',
  },
  sIncoming: {
    s: '[VAULT] En route vers le lab : commande n° {order}',
    b: ['Une paire Lab Verified est en route vers le lab.', '%rows'],
    c: 'Ouvrir la console du lab',
  },
  sProblem: {
    s: '[VAULT] PROBLÈME signalé sur la commande n° {order} : {title}',
    b: ['Un acheteur a signalé un problème. Le versement est suspendu jusqu’à ce que tu le débloques ou que tu rembourses l’acheteur.', '%rows', 'L’acheteur indique :', '%message'],
    c: 'Ouvrir la console du lab',
  },
  sLabAddress: {
    s: '[VAULT] Adresse du lab à envoyer : commande n° {order}',
    b: ['La commande n° {order} ({title}) est payée et le vendeur doit envoyer la paire au lab. DROPOFF_ADDRESS n’est pas défini : le vendeur a donc été informé que l’adresse lui serait communiquée par e-mail. Merci de la lui envoyer.', '%rows'],
  },
  sPayoutDue: {
    s: '[VAULT] VERSEMENT à effectuer : commande n° {order} — {payout}',
    b: ['La commande n° {order} ({title}) est livrée ({how}). Merci de payer le vendeur par virement bancaire.', '%rows'],
  },
  sPayoutFailed: {
    s: '[VAULT] Échec du versement pour la commande n° {order}',
    b: ['Stripe n’a pas pu envoyer le versement pour la commande n° {order} ({title}). Tu peux le relancer depuis la console du lab.', '%message'],
    c: 'Ouvrir la console du lab',
  },
  sRefund: {
    s: '[VAULT] REMBOURSEMENT à effectuer : commande n° {order}',
    b: ['Merci de rembourser manuellement {amount} à {buyerEmail} — cette commande n’a pas été payée via Stripe.', '%message'],
  },
  sRefunded: {
    s: '[VAULT] Commande n° {order} remboursée — {amount}',
    b: ['Stripe a remboursé {amount} à l’acheteur de la commande n° {order} ({title}). Organise le retour de la paire si nécessaire.', '%message'],
  },
  sRefundFailed: {
    s: '[VAULT] Échec du remboursement pour la commande n° {order}',
    b: ['Stripe n’a pas pu rembourser {amount} pour la commande n° {order} ({title}). Merci d’effectuer le remboursement depuis le tableau de bord Stripe.', '%message'],
  },
  sSupport: {
    s: '[VAULT] Demande de support n° {ticket} : {topic}',
    b: ['{customer} a besoin d’un spécialiste.', '%rows', 'Résumé :', '%message', '%transcript', 'Réponds à cet e-mail, ou directement depuis la console du lab.'],
    c: 'Ouvrir la console du lab',
  },
  // ── the Legit Check ──
  legitPayManual: {
    s: 'Paiement de ton Legit Check : {title}',
    b: ['Bonjour {name},', 'Merci pour ton Legit Check. Nous t’enverrons par e-mail les informations de paiement pour {amount} sous un jour ouvré ; le contrôle commence dès réception du paiement.'],
  },
  legitPaid: {
    s: 'Nous vérifions ta paire : {title}',
    b: ['Bonjour {name},', 'Merci — ton Legit Check {ref} a commencé. Notre contrôle d’authenticité examine tes photos, et un spécialiste ShoeLab te donnera la réponse, généralement sous 24 heures.', 'S’il nous faut une autre photo, nous t’écrirons.'],
    c: 'Ouvrir Mon Vault',
  },
  legitNeedsMore: {
    s: 'Quelques photos de plus pour ton Legit Check : {title}',
    b: ['Bonjour {name},', 'Pour te donner une réponse sûre, notre contrôle d’authenticité a besoin d’un peu plus :', '%message', '{tip}', 'Ajoute-le dans Mon Vault. Dès que c’est fait, on vérifie à nouveau.'],
    c: 'Ajouter dans Mon Vault',
  },
  legitResult: {
    s: 'Résultat de ton Legit Check : {title}',
    b: ['Bonjour {name},', 'Ton Legit Check {ref} est terminé.', '{verdictLine}', '%message', '{next}'],
    c: 'Voir le résultat',
  },
  sLegitNew: {
    s: '[VAULT] Legit Check {ref} : {title}',
    b: ['Un Legit Check a été payé. Le Lab Check l’examine d’abord, puis la demande attend ta réponse dans la console du lab.', '%rows'],
    c: 'Ouvrir la console du lab',
  },
  sLegitPayment: {
    s: '[VAULT] Informations de paiement à envoyer : Legit Check {ref}',
    b: ['Le paiement par carte n’est pas activé : envoie par e-mail à {email} les informations de paiement pour {amount} ({title}). Marque-le comme payé dans la console du lab (Legit Checks) dès que l’argent est arrivé ; le contrôle commence alors.'],
    c: 'Ouvrir la console du lab',
  },
  sLegitRefund: {
    s: '[VAULT] Remboursement à effectuer : Legit Check {ref}',
    b: ['Le contrôle n’a pas pu aboutir à un verdict : merci de rembourser manuellement {amount} à {email} ({title}).'],
  },
  // ── reviews and the satisfaction survey ──
  reviewInvite: {
    s: '{service} : alors, c’était comment ?',
    b: ['Bonjour {name},', 'Merci pour ta visite chez ShoeLab. Tu nous avais demandé de prendre de tes nouvelles après ton rendez-vous : qu’as-tu pensé de {service} ?', 'Ça prend une minute — et ça nous aide, nous et les autres passionnés de sneakers à Brême.'],
    c: 'Donner mon avis',
  },
  reviewLive: {
    s: 'Ton avis est en ligne',
    b: ['Bonjour {name},', 'Merci — ton avis est maintenant sur shoelabonline.de, visible par tous.', '%message'],
    c: 'Voir mon avis',
  },
  reviewReply: {
    s: 'ShoeLab a répondu à ton avis',
    b: ['Bonjour {name},', 'L’équipe ShoeLab a répondu à ton avis :', '%message'],
    c: 'Voir la réponse',
  },
  sReviewNew: {
    s: '[REVIEW] {stars} {topic}',
    b: ['Un nouvel avis t’attend dans la console du lab. Publie-le (qu’il soit positif ou négatif), ou refuse-le uniquement pour un motif précis.', '%rows', '%message'],
    c: 'Ouvrir la console du lab',
  },
  sIdea: {
    s: '[IDEA] {topic}',
    b: ['Quelqu’un a une idée pour ShoeLab :', '%rows', '%message'],
    c: 'Ouvrir la console du lab',
  },
  // the console's admin tools (see functions/_shared/admin.js)
  admWarning: {
    s: 'Un avertissement concernant ton compte ShoeLab',
    b: ['Bonjour {name},', 'Nous t’écrivons au sujet de l’utilisation de ton compte sur le ShoeLab Vault. Ceci est un avertissement formel : rien n’est limité sur ton compte pour le moment.', '%rows', '%message',
      'Si cela se reproduit, nous pourrons limiter, suspendre ou fermer ton compte.', '{terms}', '{appeal}'],
  },
  admRestricted: {
    s: 'Ton compte ShoeLab a été limité',
    b: ['Bonjour {name},', 'Nous avons limité ce que ton compte peut faire sur le ShoeLab Vault : {scope}.', '%rows', '%message',
      'Tout le reste fonctionne comme avant, et les commandes déjà commencées peuvent être finalisées normalement.', '{terms}', '{appeal}'],
  },
  admHidden: {
    s: 'Tes annonces sont masquées dans le Vault',
    b: ['Bonjour {name},', 'Nous avons masqué tes annonces dans le ShoeLab Vault : les autres membres ne peuvent ni les voir ni les acheter pour le moment. Tu peux toujours les voir dans Mon Vault.', '%rows', '%message', '{terms}', '{appeal}'],
  },
  admListingHidden: {
    s: 'Ton annonce {title} est masquée',
    b: ['Bonjour {name},', 'Nous avons masqué ton annonce {title} dans le ShoeLab Vault : les autres membres ne peuvent ni la voir ni l’acheter pour le moment.', '%rows', '%message', '{terms}', '{appeal}'],
    c: 'Voir ton annonce',
  },
  admListingRemoved: {
    s: 'Nous avons retiré ton annonce {title}',
    b: ['Bonjour {name},', 'Nous avons retiré ton annonce {title} du ShoeLab Vault. S’il s’agissait d’une vente aux enchères, elle s’est terminée sans vente et les enchérisseurs ont été prévenus.', '%rows', '%message', '{terms}', '{appeal}'],
  },
  admSuspended: {
    s: 'Ton compte ShoeLab est suspendu',
    b: ['Bonjour {name},', 'Nous avons suspendu ton compte ShoeLab Vault. Fin de la suspension : {until}. Tant qu’il est suspendu, tu ne peux ni mettre en vente, ni acheter, ni enchérir, ni faire d’offres, et tes annonces sont masquées. Tes enchères dans les ventes en cours et tes offres en attente ont été retirées.',
      '%rows', '%message', '{open}', '{terms}', '{appeal}'],
  },
  admBanned: {
    s: 'Ton compte ShoeLab a été fermé',
    b: ['Bonjour {name},', 'Nous avons fermé ton compte ShoeLab Vault. Tu ne peux plus te connecter, tes annonces ont été retirées, et tes enchères et offres en attente ont été annulées.',
      '%rows', '%message', '{open}', '{terms}', '{appeal}'],
  },
  admLifted: {
    s: 'Bonne nouvelle concernant ton compte ShoeLab',
    b: ['Bonjour {name},', 'Bonne nouvelle : {what}.', 'Merci de faire partie du ShoeLab Vault.'],
    c: 'Voir ton annonce',
  },
  admMessage: {
    s: 'Un message de l’équipe ShoeLab',
    b: ['Bonjour {name},', '%message', 'Des questions ? Réponds simplement à cet e-mail.'],
  },
  admDeleted: {
    s: 'Ton compte ShoeLab a été supprimé',
    b: ['Bonjour {name},', '{why}', '%message',
      'Tes données personnelles ont été effacées. Les données des commandes passées sont conservées aussi longtemps que l’exige le droit fiscal allemand (jusqu’à dix ans) et ne servent à rien d’autre.',
      'Si tu penses qu’il s’agit d’une erreur, réponds à cet e-mail.'],
  },
  admRefund: {
    s: 'Remboursement de la commande n° {order}',
    b: ['Bonjour {name},', 'Nous avons effectué {which} de {amount} pour la commande n° {order} ({title}).', '%message', '{how}'],
  },
  admRefundSeller: {
    s: 'Commande n° {order} : l’acheteur a été remboursé',
    b: ['Bonjour {name},', 'Nous avons remboursé {amount} à l’acheteur de la commande n° {order} ({title}).', '%message', '{cut}', 'Des questions ? Réponds simplement à cet e-mail.'],
  },
  admOrderCancelled: {
    s: 'La commande n° {order} a été annulée',
    b: ['Bonjour {name},', 'L’équipe ShoeLab a annulé la commande n° {order} ({title}).', '%message', '{refund}', '{relist}'],
    c: 'Ouvrir Mon Vault',
  },
  admAuctionEnded: {
    s: 'La vente aux enchères de {title} est terminée',
    b: ['Bonjour {name},', 'L’équipe ShoeLab a mis fin à la vente aux enchères de {title} sur laquelle tu avais enchéri. Elle s’est terminée sans vente : ton enchère ne compte plus et tu n’as rien à payer.',
      'Désolés pour le désagrément — d’autres paires t’attendent dans le Vault.'],
  },
  reportReceived: {
    s: 'Nous avons reçu ton signalement n° {report}',
    b: ['Bonjour {name},', 'Merci : nous avons bien reçu ton signalement concernant {what} ({reason}). Un membre de notre équipe examine chaque signalement, généralement sous deux jours ouvrés, et nous t’enverrons notre décision par e-mail.',
      'Les signalements sont confidentiels : nous ne disons pas au membre signalé qui tu es.'],
  },
  reportDecided: {
    s: 'Ton signalement n° {report} : notre décision',
    b: ['Bonjour {name},', 'Nous avons examiné ton signalement concernant {what}.', '{outcome}', '%message', 'Merci de nous aider à garder le Vault sûr.'],
  },
  sReport: {
    s: '[REPORT] {kind} : {what}',
    b: ['Quelqu’un a signalé quelque chose sur le Vault :', '%rows', '%message'],
    c: 'Ouvrir la console du lab',
  },
  sTest: {
    s: '[TEST] Vérification des e-mails ShoeLab',
    b: ['Ceci est un test envoyé depuis /api/health?testmail=1.', 'Si tu lis ce message, les e-mails du site arrivent bien à {to}.'],
  },

  /* ── ShoeLab news ─────────────────────────────────────────────────── */
  // the studio's own words ({subject}, {message}) inside the recipient's language
  news: { s: '{subject}', b: ["Bonjour {name},", '{message}', '{signoff}'], c: "En savoir plus" },
  newsWelcome: { s: "Tu es abonné·e aux actus ShoeLab", b: ["Bonjour {name},", "Merci ! Désormais, tu sauras en premier quand il y a de vraies nouvelles : la date de réouverture, les nouveaux soins et les nouveautés du Vault. Pas de spam, seulement ce qui mérite un e-mail.", "Tu peux te désabonner à tout moment, avec le lien en bas de chaque e-mail d’actus ou dans ton compte.", '{signoff}'], c: "Ouvrir mon compte" },
  /* ── "Verträge hier kündigen" (§ 312k BGB) ─────────────────────────── */
  cancelReceived: { s: "Nous avons reçu ta résiliation — {ref}", b: ["Bonjour {name},","Nous confirmons avoir reçu ta résiliation le {at}. Voici ce que tu nous as envoyé :","%rows","{outcome}","Ce n’était pas toi, ou tu as changé d’avis ? Réponds simplement à cet e-mail.","{signoff}"] },
};
