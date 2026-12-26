// ShoeLab emails — Italiano: the Italian translation of en.js (format and rules in en.js's header).
export default {
  _: {
    // booking consent (§ 356 Abs. 4 BGB) and the "Verträge hier kündigen" form (§ 312k BGB)
    earlyStart: "Hai chiesto che iniziassimo il servizio prima della fine dei 14 giorni previsti per il recesso e hai confermato di sapere che il diritto di recesso si estingue una volta eseguito completamente il servizio. Se recedi prima, paghi un importo proporzionato al lavoro già svolto.",
    termsLine: "Le nostre condizioni generali (AGB): https://shoelabonline.de/agb.html — informazioni sul recesso: https://shoelabonline.de/widerruf.html",
    cxRef: "Riferimento",
    cxContract: "Contratto",
    cxDetail: "Dati del contratto",
    cxKind: "Tipo di disdetta",
    cxWhen: "Disdetta con effetto dal",
    cxReason: "Motivo",
    cxReceived: "Ricevuta il",
    cxEnds: "Il contratto termina il",
    cx_plan: "Piano mensile (abbonamento)",
    cx_booking: "Appuntamento prenotato",
    cx_vault: "Account ShoeLab / Vault",
    cx_other: "Altro contratto",
    cxOrdinary: "Disdetta ordinaria",
    cxExtra: "Disdetta straordinaria (per giusta causa)",
    cxNext: "Prima data possibile",
    cxAuto: "Il tuo piano mensile è disdetto. Resta attivo fino alla data indicata sopra; dopo non ti addebiteremo più nulla.",
    cxManual: "Gestiremo la tua disdetta e ti confermeremo via email la data esatta di fine contratto entro due giorni lavorativi.",
    // ShoeLab news (_shared/news.js): the line in the confirmation email, and every news email's footer
    verifyNews: "Hai chiesto anche le news di ShoeLab. Confermando l’email le attivi: ti scriviamo quando ci sono vere novità — come la data della riapertura — e puoi disiscriverti quando vuoi.",
    newsWhy: "Ricevi questa email perché questo indirizzo è iscritto alle news di ShoeLab.", newsUnsub: "Disiscriviti",
    // the console's admin tools: the reasons we give (DSA Art. 17), reports (Art. 16)
    rs_counterfeit: 'Articoli contraffatti o non autentici', rs_misleading: 'Un annuncio ingannevole: l’articolo non corrisponde alla descrizione',
    rs_nonpayment: 'Mancato pagamento di articoli vinti o acquistati', rs_nonshipment: 'Mancata spedizione di articoli venduti',
    rs_fraud: 'Frode, o un tentativo di ingannare altri membri', rs_offplatform: 'Richiesta di pagare o trattare fuori dal Vault',
    rs_abuse: 'Comportamento offensivo o minaccioso', rs_prohibited: 'Un articolo che non può essere venduto sul Vault',
    rs_multiple: 'Più account, o aggiramento di una restrizione precedente', rs_terms: 'Un’altra violazione dei termini del Vault',
    rs_request: 'Su tua richiesta', rs_other: 'Un altro motivo (vedi sotto)',
    rsWhy: 'Motivo', admScope: 'Limitato', admUntil: 'Fine', untilNotice: 'nessuna data fissata (fino a nuovo avviso)',
    scopeSell: 'la vendita (nuovi annunci, rimesse in vendita e accettazione di proposte)', scopeBuy: 'l’acquisto (offerte, Compralo Subito e proposte)', scopeBoth: 'l’acquisto e la vendita',
    admTermsRef: 'Questa decisione si basa sulle sezioni 12 e 13 dei termini e condizioni dello ShoeLab Vault: https://shoelabonline.de/vault-terms.html#en-13',
    admAppeal: 'Se non sei d’accordo, rispondi a questa email entro sei mesi spiegandoci perché. Una persona del nostro team che non ha partecipato a questa decisione la riesaminerà e ti risponderà. Il tuo diritto di rivolgerti a un tribunale non è pregiudicato.',
    admOpenOrders: 'Gli ordini che hai già avviato vanno comunque completati: puoi ancora accedere per pagarli, spedirli o confermarli.',
    admOpenOrdersBan: 'Ti contatteremo separatamente per gli ordini ancora aperti.',
    liftRestrict: 'puoi di nuovo acquistare e vendere sul Vault senza limiti', liftHide: 'i tuoi annunci sono di nuovo visibili nel Vault',
    liftAccount: 'il tuo account è di nuovo pienamente attivo', liftListing: 'il tuo annuncio {title} è di nuovo visibile nel Vault',
    delByRequest: 'Come ci hai chiesto, abbiamo eliminato il tuo account ShoeLab.', delByUs: 'Abbiamo eliminato il tuo account ShoeLab.',
    refundFull: 'un rimborso totale', refundPart: 'un rimborso parziale',
    refundStripe: 'Il denaro torna sulla carta o sul conto con cui hai pagato. A seconda della banca, sarà visibile entro 5–10 giorni lavorativi.',
    refundBank: 'Te lo restituiremo con bonifico bancario e ti contatteremo entro un giorno lavorativo.',
    refundCut: 'Abbiamo recuperato {cutAmount} dal tuo accredito per questo ordine.',
    cancelRefundStripe: 'Il tuo pagamento di {refundAmount} torna sulla carta o sul conto con cui hai pagato (5–10 giorni lavorativi, a seconda della banca).',
    cancelRefundBank: 'Ti rimborseremo il pagamento di {refundAmount} con bonifico bancario e ti contatteremo entro un giorno lavorativo.',
    admRelist: 'Il tuo annuncio è terminato: puoi rimettere in vendita il paio in Il mio Vault con un clic.',
    rp_counterfeit: 'Contraffatto o falso', rp_misleading: 'Non come descritto o ingannevole', rp_prohibited: 'Non consentito sul Vault',
    rp_offplatform: 'Chiede di pagare fuori dal Vault', rp_fraud: 'Truffa o frode', rp_abuse: 'Comportamento offensivo', rp_other: 'Altro',
    rpListing: 'Annuncio', rpMember: 'Membro', rpWhat: 'Segnalato', rpWhy: 'Motivo',
    rpActioned: 'Abbiamo riscontrato una violazione dei nostri termini e abbiamo preso provvedimenti. Per proteggere la privacy di tutti, non possiamo dirti esattamente cosa abbiamo fatto.',
    rpDismissed: 'Abbiamo esaminato la segnalazione con attenzione e non abbiamo riscontrato violazioni dei nostri termini né della legge, quindi per ora non prendiamo provvedimenti.',
    // a listing just went live
    itemNo: 'Numero articolo',
    startPrice: 'Prezzo di partenza',
    endsAt: 'L’asta termina',
    payoutEst: 'Ricevi se si vende a questo prezzo',
    liveNoMorePhotos: 'Non serve più inviarci le foto aggiuntive che ti avevamo chiesto: il tuo paio è approvato.',
    liveNextFixed: 'Cosa succede ora: gli acquirenti possono comprarlo subito. Appena viene venduto ti scriviamo; tu lo spedisci entro tre giorni lavorativi e ricevi il pagamento quando l’acquirente lo ha ricevuto.',
    liveNextOffers: 'Cosa succede ora: gli acquirenti possono comprarlo subito o farti un’offerta, che puoi accettare, rifiutare o controproporre in My Vault. Appena viene venduto ti scriviamo; tu lo spedisci entro tre giorni lavorativi e ricevi il pagamento quando l’acquirente lo ha ricevuto.',
    liveNextAuction: 'Cosa succede ora: l’asta dura fino al {ends}. Ti scriviamo appena termina con un vincitore; tu lo spedisci entro tre giorni lavorativi e ricevi il pagamento quando l’acquirente lo ha ricevuto.',
    liveShare: 'Consiglio: condividi il link del tuo annuncio su Instagram o con gli amici: le paia condivise si vendono prima.',
    // reviews and the satisfaction survey
    t_studio: 'Pulizia in studio', t_vault_buy: 'Acquisto nel Vault', t_vault_sell: 'Vendita nel Vault', t_legit: 'Legit Check', t_shop: 'Negozio', t_other: 'Altro',
    it_studio: 'Lo studio', it_vault: 'Il Vault', it_legit: 'Il Legit Check', it_shop: 'Il negozio', it_website: 'Il sito', it_other: 'Altro',
    topic: 'Argomento', rated: 'Voto', nps: 'Consiglierebbe', verifiedRow: 'Verificata', publicRow: 'Da pubblicare', photosRow: 'Foto', privateNote: 'Nota privata', yes: 'sì', no: 'no',
    // the Legit Check, and the cleaning a buyer adds to a Lab Verified order
    mode: 'Controllo per', modeBuy: 'Acquisto', modeSell: 'Vendita (certificato)', platform: 'Piattaforma', asked: 'Prezzo richiesto', customer: 'Cliente',
    cleaning: 'Pulizia prima della spedizione', addon_refresh: 'The ShoeLab Refresh', addon_revival: 'The ShoeLab Revival',
    legitTipBuy: 'Suggerimento: in Il mio Vault trovi un messaggio già pronto per il venditore, che gli chiede tutto in una volta.',
    lr_authentic: 'Esito: autentico. Il nostro specialista non ha trovato nulla che contraddica un paio originale.',
    lr_not_authentic: 'Esito: non autentico. Il nostro specialista ha trovato dettagli che non corrispondono a un paio originale.',
    lr_inconclusive: 'Con le foto che abbiamo non siamo riusciti ad arrivare a un esito sicuro.',
    lrCert: 'Il tuo certificato è pronto in Il mio Vault: aggiungi la sua immagine o il link al tuo annuncio, così gli acquirenti possono verificarlo.',
    lrBuyOk: 'Dalle foto, nulla sconsiglia l’acquisto. Quando arriva, confrontalo con queste foto.',
    lrBuyNo: 'Ti sconsigliamo di acquistare questo paio. Se hai già pagato, usa la protezione acquirenti dell’app su cui l’hai comprato.',
    lrSellNo: 'Non possiamo emettere un certificato per questo paio.',
    lrRefund: 'Ti abbiamo rimborsato il pagamento.',
    lrRefundManual: 'Ti rimborseremo il pagamento entro pochi giorni lavorativi.',
    // the Lab Check (authenticity check) in studio emails
    verdict: 'Esito', confidence: 'Sicurezza', vd_authentic: 'Autentico', vd_likely_authentic: 'Probabilmente autentico', vd_inconclusive: 'Non determinabile', vd_likely_counterfeit: 'Probabilmente falso', vd_counterfeit: 'Falso',
    hi: 'Ciao {name},', hiAll: 'Ciao,',
    signoff: 'A presto,\nShoeLab', team: 'Il team ShoeLab', vaultTeam: 'Il team di ShoeLab Vault',
    readIn: 'Leggi questa email in un’altra lingua:',
    footer: 'ShoeLab · Studio di cura delle sneaker · Brema',
    footerVault: 'ShoeLab Vault · rivendita di sneaker autenticate di ShoeLab, Brema',
    replyHint: 'Domande? Rispondi pure a questa email.',
    instagram: 'Puoi anche mandarci un DM su Instagram: https://ig.me/m/shoelab.brmn.',
    dropoffTitle: 'Dove portare le scarpe:', dropoffLater: 'Prima dell’appuntamento ti invieremo via email l’indirizzo esatto dove portare le scarpe.',
    // table labels
    ref: 'Riferimento', when: 'Quando', service: 'Servizio', plan: 'Piano', amount: 'Importo', toPay: 'Da pagare in studio', paid: 'Pagato',
    item: 'Articolo', auth: 'Autenticazione', ship: 'Spedizione', total: 'Totale', commission: 'Commissione ShoeLab',
    postage: 'Rimborso spese postali', payout: 'Accredito al venditore', order: 'Ordine', tracking: 'Tracciamento', size: 'Taglia', price: 'Prezzo',
    tier: 'Verifica', format: 'Formato', seller: 'Venditore', buyer: 'Acquirente', email: 'Email', phone: 'Telefono',
    name: 'Nome', notes: 'Note', language: 'Lingua', payment: 'Pagamento', status: 'Stato', category: 'Argomento',
    oneTime: 'Una tantum', monthly: 'Abbonamento mensile', atStudio: 'In studio — ancora nessun addebito', online: 'Online con Stripe',
    whenAt: '{date}, ore {time}',
    // shared sentences and words
    tierLab: 'Lab Verified', tierPhoto: 'Photo Verified', auction: 'Asta', fixed: 'Compralo Subito',
    nextPhotoCheck: 'Ora uno specialista ShoeLab esamina le tue foto per verificare l’autenticità del paio. Se tutto torna, l’annuncio va online con il badge Photo Verified.',
    nextLabCheck: 'Diamo una rapida occhiata all’annuncio e lo mettiamo online. Quando il paio viene venduto, lo spedisci al nostro lab e uno specialista lo autentica a mano prima che prosegua verso l’acquirente.',
    liveLab: 'Gli acquirenti lo vedono già e sanno che il nostro lab lo controllerà a mano prima della spedizione.',
    livePhoto: 'I nostri specialisti hanno controllato le tue foto, quindi l’annuncio mostra il badge Photo Verified.',
    paidNextLab: 'Ora il venditore spedisce il paio al nostro lab. Uno specialista lo autentica prima che prosegua verso di te.',
    paidNextPhoto: 'Ora il venditore ti spedisce il paio. Riceverai il numero di tracciamento via email.',
    shipLab: 'Spedisci il paio a ShoeLab per l’autenticazione — non all’acquirente. Metti nella scatola un biglietto con il numero d’ordine #{order}, poi inserisci il numero di tracciamento nel tuo Vault.',
    shipPhoto: 'Spedisci il paio direttamente all’acquirente, poi inserisci il numero di tracciamento nel tuo Vault. Ecco l’indirizzo:',
    labAddressLater: 'Ti invieremo via email l’indirizzo del lab ShoeLab entro un giorno lavorativo.',
    // how an order came to count as delivered (studio payout emails)
    howBuyer: 'l’acquirente ha confermato la consegna', howAuto: 'automaticamente, 14 giorni dopo la spedizione',
    howReleased: 'segnalazione chiusa a favore del venditore', howRetry: 'accredito ritentato',
    payoutAfterLab: 'Riceverai {payout} quando il paio avrà superato il controllo nel nostro lab e sarà arrivato all’acquirente.',
    payoutAfterDelivery: 'Riceverai {payout} quando l’acquirente avrà ricevuto il paio.',
    ratePos: 'positivo', rateNeu: 'neutro', rateNeg: 'negativo',
    catOrder: 'Problema con un ordine', catPayment: 'Pagamento o accredito', catAccount: 'Account', catAuth: 'Autenticazione', catTech: 'Problema tecnico', catOther: 'Altro',
    statusOpen: 'Aperta', statusAnswered: 'Risposta inviata',
  },

  /* ── bookings ─────────────────────────────────────────────────────── */
  bookingReserved: {
    s: 'Prenotazione ShoeLab effettuata — {ref}',
    b: ['Ciao {name},', 'Abbiamo riservato il tuo appuntamento da ShoeLab.', '%rows', '%dropoff',
      'Vuoi cambiare qualcosa? Rispondi pure a questa email o scrivici su Instagram: https://ig.me/m/shoelab.brmn.', '{consent}', '{termsLine}', '{signoff}'],
  },
  bookingRequested: {
    s: 'La tua richiesta di prenotazione ShoeLab — {ref}',
    b: ['Ciao {name},', 'Grazie per aver prenotato da ShoeLab. Abbiamo ricevuto la tua richiesta:', '%rows',
      'Riceverai una conferma a parte non appena il pagamento sarà andato a buon fine. Se hai chiuso la pagina di pagamento prima di completarlo, rispondi a questa email e ti riserveremo comunque l’appuntamento.',
      '{consent}', '{termsLine}', '{signoff}'],
  },
  bookingPaid: {
    s: 'Pagamento confermato — il tuo appuntamento ShoeLab {ref}',
    b: ['Ciao {name},', 'Il pagamento è andato a buon fine e il tuo appuntamento è confermato.', '%rows', '%dropoff',
      'La maggior parte dei trattamenti si conclude entro 48 ore.', 'Domande? Rispondi qui o scrivici su Instagram: https://ig.me/m/shoelab.brmn.', '{signoff}'],
  },

  /* ── account ──────────────────────────────────────────────────────── */
  verifyEmail: {
    s: 'Conferma il tuo indirizzo email',
    b: ['Ciao {name},', 'Ti diamo il benvenuto su ShoeLab. Conferma che questo è il tuo indirizzo email: così il tuo account resta protetto e puoi fare offerte, comprare e vendere su ShoeLab Vault.', '{newsLine}',
      'Il link è valido per 7 giorni.', 'Se non hai creato un account, puoi ignorare questa email.'],
    c: 'Conferma la mia email',
  },
  passwordReset: {
    s: 'Reimposta la tua password ShoeLab',
    b: ['Ciao {name},', 'Abbiamo ricevuto una richiesta di reimpostazione della tua password ShoeLab. Usa il pulsante entro 1 ora per sceglierne una nuova.',
      'Se non l’hai chiesto tu, puoi tranquillamente ignorare questa email.'],
    c: 'Scegli una nuova password',
  },

  /* ── Vault: listings ──────────────────────────────────────────────── */
  listingSubmitted: {
    s: 'Stiamo controllando il tuo annuncio',
    b: ['Ciao {name},', 'Grazie per aver messo in vendita il tuo paio di {title} (EU {size}).', '{next}', 'Di solito ci vuole meno di un giorno lavorativo.'],
    c: 'Vedi il tuo annuncio',
  },
  listingLive: {
    s: 'Congratulazioni: il tuo {title} è online',
    b: ['Ciao {name},', 'congratulazioni! Il tuo {title} ha superato la nostra verifica ed è ora online su ShoeLab Vault.', '{note}', '%rows', '{asked}', '{next}', '{share}'],
    c: 'Guarda il tuo annuncio',
  },
  listingNeedsMore: {
    s: 'Ancora qualche foto per verificare: {title}',
    b: ['Ciao {name},', 'prima che uno specialista approvi il tuo annuncio, il nostro controllo di autenticità ha bisogno di qualcosa in più:', '%message', 'Aggiungilo in Il mio Vault — ci vuole un minuto. Appena arriva, controlliamo di nuovo.'],
    c: 'Aggiungi in Il mio Vault',
  },
  listingRejected: {
    s: 'Non abbiamo potuto approvare il tuo annuncio: {title}',
    b: ['Ciao {name},', 'Il nostro specialista non ha potuto approvare questo annuncio:', '%message', 'Puoi pubblicarlo di nuovo quando vuoi, dopo aver risolto il problema.'],
    c: 'Metti in vendita un paio',
  },
  auctionNoBids: {
    s: 'La tua asta si è conclusa senza offerte',
    b: ['Ciao {name},', 'Il tuo paio di {title} non ha ricevuto offerte. Puoi rimetterlo in vendita con un clic — con un prezzo di partenza più basso o con Compralo Subito. Le tue foto restano salvate.'],
    c: 'Rimettilo in vendita',
  },

  /* ── Vault: bids and offers ───────────────────────────────────────── */
  outbid: {
    s: 'La tua offerta per {title} è stata superata',
    b: ['Ciao {name},', 'Qualcuno ha fatto un’offerta più alta per {title}. Ora il prezzo è {price}.', 'Rilancia prima che l’asta finisca.'],
    c: 'Rilancia',
  },
  offerReceived: {
    s: 'Nuova proposta: {amount} per {title}',
    b: ['Ciao {name},', 'Qualcuno ha proposto {amount} per il tuo paio di {title} (in vendita a {price}).', '%message', 'Accetta, rifiuta o fai una controproposta entro 48 ore.'],
    c: 'Rispondi alla proposta',
  },
  offerDeclined: {
    s: 'La tua proposta è stata rifiutata',
    b: ['Ciao {name},', 'La tua proposta di {amount} per {title} è stata rifiutata. Puoi ancora acquistare il paio al prezzo dell’annuncio o fare una nuova proposta.'],
    c: 'Vedi il paio',
  },
  counterOffer: {
    s: 'Controproposta: {amount} per {title}',
    b: ['Ciao {name},', 'Il venditore ha risposto alla tua proposta di {offer} per {title} con una controproposta di {amount}.', 'Accetta o rifiuta entro 48 ore.'],
    c: 'Rispondi alla controproposta',
  },

  /* ── Vault: the sale ──────────────────────────────────────────────── */
  boughtNow: {
    s: 'Hai acquistato {title}',
    b: ['Ciao {name},', 'Hai acquistato un paio di {title} (EU {size}).', '%rows', 'Completa il pagamento entro 72 ore per assicurarti il paio.'],
    c: 'Paga ora',
  },
  wonAuction: {
    s: 'Hai vinto l’asta per {title}',
    b: ['Ciao {name},', 'Complimenti — hai vinto l’asta per {title} (EU {size}).', '%rows', 'Completa il pagamento entro 72 ore per assicurarti il paio.'],
    c: 'Paga ora',
  },
  offerAccepted: {
    s: 'La tua proposta è stata accettata: {title}',
    b: ['Ciao {name},', 'Il venditore ha accettato la tua proposta per {title} (EU {size}).', '%rows', 'Completa il pagamento entro 72 ore per assicurarti il paio.'],
    c: 'Paga ora',
  },
  sold: {
    s: 'Venduto: {title}',
    b: ['Ciao {name},', 'Il tuo paio di {title} è stato venduto a {price}.', '{payoutLine}', 'Ti invieremo via email le istruzioni per la spedizione appena l’acquirente avrà pagato. Per ora non devi spedire nulla.'],
  },
  paymentManual: {
    s: 'Pagamento per {title}',
    b: ['Ciao {name},', 'Grazie. Entro un giorno lavorativo ti invieremo via email i dati per pagare {amount}. Nel frattempo il paio resta riservato per te.'],
  },
  paidShip: {
    s: 'Pagamento ricevuto — spedisci {title}',
    b: ['Ciao {name},', 'L’acquirente ha completato il pagamento per {title} (ordine #{order}).', '{howToShip}', '%address', 'Ti chiediamo di spedire il paio entro tre giorni lavorativi.'],
    c: 'Inserisci il numero di tracciamento',
  },
  paymentReceived: {
    s: 'Pagamento ricevuto per {title}',
    b: ['Ciao {name},', 'Grazie — abbiamo ricevuto il tuo pagamento di {amount} per {title}.', '{next}'],
    c: 'Segui il tuo ordine',
  },
  shippedToBuyer: {
    s: 'Il tuo paio di {title} è in viaggio',
    b: ['Ciao {name},', 'Il venditore ha spedito il tuo paio.', '%rows', 'Quando arriva, controllalo e conferma la consegna — oppure segnala un problema prima di confermarla.'],
    c: 'Conferma la consegna',
  },
  unpaidCancelled: {
    s: 'Vendita annullata — l’acquirente non ha pagato',
    b: ['Ciao {name},', 'L’acquirente non ha pagato entro 72 ore, quindi l’ordine #{order} per {title} è stato annullato. Puoi rimettere in vendita il paio con un clic.'],
    c: 'Rimettilo in vendita',
  },

  /* ── Vault: delivery, payouts and refunds ─────────────────────────── */
  delivered: {
    s: 'Consegnato — stiamo preparando il tuo accredito',
    b: ['Ciao {name},', 'L’acquirente ha confermato la consegna dell’ordine #{order} ({title}). Stiamo preparando il tuo accredito di {payout}.'],
  },
  deliveredAuto: {
    s: 'L’ordine #{order} risulta consegnato',
    b: ['Ciao {name},', 'L’ordine #{order} ({title}) risulta consegnato: sono passate due settimane dalla spedizione senza segnalazioni di problemi. Stiamo preparando il tuo accredito di {payout}.'],
  },
  payoutSent: {
    s: 'Il tuo accredito di {payout} è in arrivo',
    b: ['Ciao {name},', 'Abbiamo inviato {payout} per l’ordine #{order} ({title}) al tuo account Stripe. Stripe trasferisce poi l’importo sul tuo conto bancario secondo la consueta programmazione, di solito entro pochi giorni lavorativi.'],
    c: 'Apri i tuoi accrediti',
  },
  payoutSetupNeeded: {
    s: 'Configura gli accrediti per ricevere {payout}',
    b: ['Ciao {name},', 'L’ordine #{order} ({title}) è concluso e c’è un accredito di {payout} che ti aspetta. Per riceverlo, completa la configurazione degli accrediti con Stripe, il nostro partner per i pagamenti: ci vogliono circa 3 minuti.'],
    c: 'Configura gli accrediti',
  },
  refundIssued: {
    s: 'Rimborso per l’ordine #{order}',
    b: ['Ciao {name},', 'Abbiamo rimborsato {amount} per l’ordine #{order} ({title}) sul tuo metodo di pagamento originale. A seconda della banca, l’importo sarà visibile entro 5–10 giorni lavorativi.', '%message'],
  },
  refundManual: {
    s: 'Rimborso per l’ordine #{order}',
    b: ['Ciao {name},', 'Ti rimborsiamo per intero il pagamento di {amount} per l’ordine #{order} ({title}). Entro un giorno lavorativo ti contatteremo per organizzare il bonifico.', '%message'],
  },
  refundedSeller: {
    s: 'L’ordine #{order} è stato rimborsato',
    b: ['Ciao {name},', 'Dopo aver esaminato la segnalazione dell’acquirente, abbiamo rimborsato l’ordine #{order} ({title}):', '%message', 'Ti contatteremo per organizzare la restituzione del paio.'],
  },

  /* ── Vault: problems and feedback ─────────────────────────────────── */
  problemReceived: {
    s: 'Abbiamo ricevuto la tua segnalazione sull’ordine #{order}',
    b: ['Ciao {name},', 'Grazie per avercelo segnalato. Il venditore non riceverà il pagamento finché uno specialista ShoeLab non avrà verificato la situazione. Ti risponderemo entro un giorno lavorativo.', 'La tua segnalazione:', '%message'],
  },
  problemSeller: {
    s: 'L’acquirente ha segnalato un problema con l’ordine #{order}',
    b: ['Ciao {name},', 'L’acquirente di {title} ha segnalato un problema con la consegna. Il tuo accredito resta sospeso mentre uno specialista ShoeLab verifica la situazione. Ti contatteremo a breve.'],
  },
  disputeReleased: {
    s: 'Problema risolto — accredito sbloccato',
    b: ['Ciao {name},', 'Il nostro specialista ha chiuso la segnalazione sull’ordine #{order}. Stiamo sbloccando il tuo accredito di {payout}.', '%message'],
  },
  disputeClosed: {
    s: 'La tua segnalazione sull’ordine #{order} è stata chiusa',
    b: ['Ciao {name},', 'Il nostro specialista ha esaminato la tua segnalazione e l’ha chiusa.', '%message', 'Domande? Rispondi pure a questa email.'],
  },
  feedbackNew: {
    s: 'Nuovo feedback {rating}',
    b: ['Ciao {name},', 'L’acquirente dell’ordine #{order} ha lasciato un feedback {rating}.', '%message'],
  },

  /* ── Vault: the lab ───────────────────────────────────────────────── */
  labArrived: {
    s: 'Il tuo paio di {title} è arrivato al lab',
    b: ['Ciao {name},', 'Ora il tuo paio è nelle mani dei nostri specialisti. Ti faremo sapere l’esito.'],
  },
  labPassedBuyer: {
    s: 'Autenticato: {title}',
    b: ['Ciao {name},', 'Ottime notizie — il tuo paio ha superato l’autenticazione nel nostro lab. Ora te lo spediamo.', '%message'],
  },
  labPassedSeller: {
    s: 'Autenticato: {title}',
    b: ['Ciao {name},', 'Il tuo paio ha superato l’autenticazione. Il tuo accredito di {payout} arriverà quando il paio avrà raggiunto l’acquirente.'],
  },
  labFailedBuyer: {
    s: 'L’ordine #{order} non ha superato l’autenticazione',
    b: ['Ciao {name},', 'I nostri specialisti non sono riusciti ad autenticare questo paio, quindi non ti verrà spedito. Il tuo pagamento di {amount} ti verrà rimborsato per intero.'],
  },
  labFailedSeller: {
    s: 'Autenticazione non superata: {title}',
    b: ['Ciao {name},', 'I nostri specialisti non sono riusciti ad autenticare il paio:', '%message', 'Ti contatteremo per organizzarne la restituzione.'],
  },
  labShipped: {
    s: 'Autenticato e in viaggio: {title}',
    b: ['Ciao {name},', 'Il tuo paio Lab Verified è in viaggio.', '%rows', 'Quando arriva, conferma la consegna — oppure segnala un problema prima di confermarla.'],
    c: 'Conferma la consegna',
  },

  /* ── support ──────────────────────────────────────────────────────── */
  supportReceived: {
    s: 'Abbiamo ricevuto il tuo messaggio (#{ticket})',
    b: ['Ciao {name},', 'Grazie per averci scritto. Uno specialista ShoeLab ti risponderà entro un giorno lavorativo — di solito molto prima. Se vuoi aggiungere qualcosa, rispondi semplicemente a questa email.', 'Il tuo messaggio:', '%message'],
  },
  supportReply: {
    s: 'Re: la tua richiesta ShoeLab #{ticket}',
    b: ['Ciao {name},', '%message', 'Se hai altre domande, rispondi semplicemente a questa email.', '{team}'],
  },

  /* ── to the studio (written in the studio's language) ─────────────── */
  sBookingNew: {
    s: '{tag} {customer} — {when} — {service}',
    b: ['Nuova prenotazione {ref}.', '%rows', '%message', 'Rispondi a questa email per scrivere direttamente al cliente.'],
  },
  sBookingPaid: {
    s: '[PAID] {customer} — {when} — {amount}',
    b: ['Pagamento ricevuto per la prenotazione {ref}. L’appuntamento è confermato.', '%rows', 'Rispondi a questa email per scrivere al cliente.'],
  },
  sContact: {
    s: 'Modulo di contatto — {customer}',
    b: ['Un messaggio dal modulo di contatto:', '%rows', '%message'],
  },
  sReview: {
    s: 'Nuova recensione da approvare — {customer} ({rating}★)',
    b: ['{customer} ha lasciato una recensione da {rating}★:', '%message'],
  },
  sCheckFlag: {
    s: '[VAULT] Il Lab Check ha segnalato un annuncio: {title}',
    b: ['Il Lab Check ha trovato dettagli che non corrispondono a un paio originale. Guarda con attenzione prima di decidere.', '%rows', '%message'],
    c: 'Apri la console del lab',
  },
  sListingReview: {
    s: '[VAULT] Nuovo annuncio da controllare: {title}',
    b: ['Un nuovo annuncio è in attesa di revisione.', '%rows'],
    c: 'Apri la console del lab',
  },
  sSale: {
    s: '[VAULT] Vendita #{order}: {title} a {price}',
    b: ['Un paio è stato venduto. Ora l’acquirente ha 72 ore per pagare.', '%rows'],
  },
  sPaymentNeeded: {
    s: '[VAULT] Servono i dati di pagamento per l’ordine #{order}',
    b: ['I pagamenti con carta non sono attivi: invia via email a {buyerEmail} i dati per pagare {amount} ({title}). Quando il denaro arriva, segna l’ordine come pagato nella console del lab.'],
    c: 'Apri la console del lab',
  },
  sIncoming: {
    s: '[VAULT] In arrivo al lab: ordine #{order}',
    b: ['Un paio Lab Verified è in viaggio verso il lab.', '%rows'],
    c: 'Apri la console del lab',
  },
  sProblem: {
    s: '[VAULT] PROBLEMA segnalato sull’ordine #{order}: {title}',
    b: ['Un acquirente ha segnalato un problema. L’accredito resta sospeso finché non lo sblocchi o non rimborsi l’acquirente.', '%rows', 'L’acquirente scrive:', '%message'],
    c: 'Apri la console del lab',
  },
  sLabAddress: {
    s: '[VAULT] Invia l’indirizzo del lab: ordine #{order}',
    b: ['L’ordine #{order} ({title}) è pagato e il venditore deve spedire il paio al lab. DROPOFF_ADDRESS non è impostato, quindi al venditore è stato detto che l’indirizzo arriverà via email. Inviaglielo tu, per favore.', '%rows'],
  },
  sPayoutDue: {
    s: '[VAULT] ACCREDITO da versare: ordine #{order} — {payout}',
    b: ['L’ordine #{order} ({title}) risulta consegnato ({how}). Paga il venditore con un bonifico bancario.', '%rows'],
  },
  sPayoutFailed: {
    s: '[VAULT] Accredito non riuscito per l’ordine #{order}',
    b: ['Stripe non è riuscito a inviare l’accredito per l’ordine #{order} ({title}). Puoi riprovare dalla console del lab.', '%message'],
    c: 'Apri la console del lab',
  },
  sRefund: {
    s: '[VAULT] RIMBORSO ordine #{order}',
    b: ['Rimborsa manualmente {amount} a {buyerEmail}: questo ordine non è stato pagato tramite Stripe.', '%message'],
  },
  sRefunded: {
    s: '[VAULT] Ordine #{order} rimborsato — {amount}',
    b: ['Stripe ha rimborsato {amount} all’acquirente dell’ordine #{order} ({title}). Se serve, organizza la restituzione del paio.', '%message'],
  },
  sRefundFailed: {
    s: '[VAULT] Rimborso non riuscito per l’ordine #{order}',
    b: ['Stripe non è riuscito a rimborsare {amount} per l’ordine #{order} ({title}). Esegui il rimborso dalla dashboard di Stripe.', '%message'],
  },
  sSupport: {
    s: '[VAULT] Richiesta di assistenza #{ticket}: {topic}',
    b: ['{customer} ha bisogno di uno specialista.', '%rows', 'Riepilogo:', '%message', '%transcript', 'Rispondi a questa email oppure dalla console del lab.'],
    c: 'Apri la console del lab',
  },
  // ── the Legit Check ──
  legitPayManual: {
    s: 'Pagamento del tuo Legit Check: {title}',
    b: ['Ciao {name},', 'Grazie per il tuo Legit Check. Ti invieremo via email i dati di pagamento per {amount} entro un giorno lavorativo; il controllo inizia appena arriva il pagamento.'],
  },
  legitPaid: {
    s: 'Stiamo controllando il tuo paio: {title}',
    b: ['Ciao {name},', 'Grazie — il tuo Legit Check {ref} è partito. Il nostro controllo di autenticità sta esaminando le tue foto e uno specialista ShoeLab ti darà la risposta, di solito entro 24 ore.', 'Se ci serve un’altra foto, ti scriveremo.'],
    c: 'Apri Il mio Vault',
  },
  legitNeedsMore: {
    s: 'Ancora qualche foto per il tuo Legit Check: {title}',
    b: ['Ciao {name},', 'Per darti una risposta sicura, il nostro controllo di autenticità ha bisogno di qualcosa in più:', '%message', '{tip}', 'Aggiungilo in Il mio Vault. Appena arriva, controlliamo di nuovo.'],
    c: 'Aggiungi in Il mio Vault',
  },
  legitResult: {
    s: 'Esito del tuo Legit Check: {title}',
    b: ['Ciao {name},', 'Il tuo Legit Check {ref} è concluso.', '{verdictLine}', '%message', '{next}'],
    c: 'Vedi l’esito',
  },
  sLegitNew: {
    s: '[VAULT] Legit Check {ref}: {title}',
    b: ['È stato pagato un Legit Check. Prima lo esamina il Lab Check, poi attende la tua risposta nella console del lab.', '%rows'],
    c: 'Apri la console del lab',
  },
  sLegitPayment: {
    s: '[VAULT] Servono i dati di pagamento per il Legit Check {ref}',
    b: ['I pagamenti con carta non sono attivi: invia via email a {email} i dati per pagare {amount} ({title}). Quando il denaro arriva, segna il controllo come pagato nella console del lab (Legit Check); solo allora inizia.'],
    c: 'Apri la console del lab',
  },
  sLegitRefund: {
    s: '[VAULT] Rimborso Legit Check {ref}',
    b: ['Il controllo non è riuscito ad arrivare a un esito: rimborsa manualmente {amount} a {email} ({title}).'],
  },
  // ── reviews and the satisfaction survey ──
  reviewInvite: {
    s: '{service}: com’è andata?',
    b: ['Ciao {name},', 'Grazie per la tua visita da ShoeLab. Ci avevi chiesto di farci sentire dopo l’appuntamento: come valuti {service}?', 'Ci vuole un minuto — e aiuta noi e gli altri appassionati di sneaker a Brema.'],
    c: 'Valuta la tua esperienza',
  },
  reviewLive: {
    s: 'La tua recensione è online',
    b: ['Ciao {name},', 'Grazie — la tua recensione ora è su shoelabonline.de, visibile a tutti.', '%message'],
    c: 'Vedi la tua recensione',
  },
  reviewReply: {
    s: 'ShoeLab ha risposto alla tua recensione',
    b: ['Ciao {name},', 'Il team ShoeLab ha risposto alla tua recensione:', '%message'],
    c: 'Vedi la risposta',
  },
  sReviewNew: {
    s: '[REVIEW] {stars} {topic}',
    b: ['Una nuova recensione ti aspetta nella console del lab. Pubblicala (positiva o negativa che sia) oppure rifiutala solo indicando un motivo.', '%rows', '%message'],
    c: 'Apri la console del lab',
  },
  sIdea: {
    s: '[IDEA] {topic}',
    b: ['Qualcuno ha un’idea per ShoeLab:', '%rows', '%message'],
    c: 'Apri la console del lab',
  },
  // the console's admin tools (see functions/_shared/admin.js)
  admWarning: {
    s: 'Un avvertimento sul tuo account ShoeLab',
    b: ['Ciao {name},', 'Ti scriviamo per il modo in cui è stato usato il tuo account sullo ShoeLab Vault. Questo è un avvertimento formale: per ora il tuo account non ha alcuna limitazione.', '%rows', '%message',
      'Se dovesse succedere di nuovo, potremmo limitare, sospendere o chiudere il tuo account.', '{terms}', '{appeal}'],
  },
  admRestricted: {
    s: 'Il tuo account ShoeLab è stato limitato',
    b: ['Ciao {name},', 'Abbiamo limitato ciò che il tuo account può fare sullo ShoeLab Vault: {scope}.', '%rows', '%message',
      'Tutto il resto funziona come prima e gli ordini già avviati si possono completare normalmente.', '{terms}', '{appeal}'],
  },
  admHidden: {
    s: 'I tuoi annunci sono nascosti nel Vault',
    b: ['Ciao {name},', 'Abbiamo nascosto i tuoi annunci nello ShoeLab Vault: per ora gli altri membri non possono vederli né acquistarli. Tu continui a vederli in Il mio Vault.', '%rows', '%message', '{terms}', '{appeal}'],
  },
  admListingHidden: {
    s: 'Il tuo annuncio {title} è nascosto',
    b: ['Ciao {name},', 'Abbiamo nascosto il tuo annuncio {title} nello ShoeLab Vault: per ora gli altri membri non possono vederlo né acquistarlo.', '%rows', '%message', '{terms}', '{appeal}'],
    c: 'Vedi il tuo annuncio',
  },
  admListingRemoved: {
    s: 'Abbiamo rimosso il tuo annuncio {title}',
    b: ['Ciao {name},', 'Abbiamo rimosso il tuo annuncio {title} dallo ShoeLab Vault. Se era un’asta, è terminata senza vendita e gli offerenti sono stati avvisati.', '%rows', '%message', '{terms}', '{appeal}'],
  },
  admSuspended: {
    s: 'Il tuo account ShoeLab è sospeso',
    b: ['Ciao {name},', 'Abbiamo sospeso il tuo account ShoeLab Vault. Fine della sospensione: {until}. Finché è sospeso, non puoi pubblicare, acquistare, fare offerte o proposte, e i tuoi annunci sono nascosti. Le tue offerte nelle aste in corso e le tue proposte aperte sono state ritirate.',
      '%rows', '%message', '{open}', '{terms}', '{appeal}'],
  },
  admBanned: {
    s: 'Il tuo account ShoeLab è stato chiuso',
    b: ['Ciao {name},', 'Abbiamo chiuso il tuo account ShoeLab Vault. Non puoi più accedere, i tuoi annunci sono stati rimossi e le tue offerte e proposte aperte sono state ritirate.',
      '%rows', '%message', '{open}', '{terms}', '{appeal}'],
  },
  admLifted: {
    s: 'Buone notizie sul tuo account ShoeLab',
    b: ['Ciao {name},', 'Buone notizie: {what}.', 'Grazie di far parte dello ShoeLab Vault.'],
    c: 'Vedi il tuo annuncio',
  },
  admMessage: {
    s: 'Un messaggio dal team ShoeLab',
    b: ['Ciao {name},', '%message', 'Domande? Rispondi pure a questa email.'],
  },
  admDeleted: {
    s: 'Il tuo account ShoeLab è stato eliminato',
    b: ['Ciao {name},', '{why}', '%message',
      'I tuoi dati personali sono stati cancellati. I dati degli ordini passati vengono conservati per il tempo richiesto dalla legge fiscale tedesca (fino a dieci anni) e non vengono usati per nient’altro.',
      'Se pensi che si tratti di un errore, rispondi a questa email.'],
  },
  admRefund: {
    s: 'Rimborso per l’ordine #{order}',
    b: ['Ciao {name},', 'Abbiamo emesso {which} di {amount} per l’ordine #{order} ({title}).', '%message', '{how}'],
  },
  admRefundSeller: {
    s: 'Ordine #{order}: l’acquirente è stato rimborsato',
    b: ['Ciao {name},', 'Abbiamo rimborsato {amount} all’acquirente dell’ordine #{order} ({title}).', '%message', '{cut}', 'Domande? Rispondi pure a questa email.'],
  },
  admOrderCancelled: {
    s: 'L’ordine #{order} è stato annullato',
    b: ['Ciao {name},', 'Il team ShoeLab ha annullato l’ordine #{order} ({title}).', '%message', '{refund}', '{relist}'],
    c: 'Apri Il mio Vault',
  },
  admAuctionEnded: {
    s: 'L’asta per {title} è terminata',
    b: ['Ciao {name},', 'Il team ShoeLab ha chiuso l’asta per {title} a cui avevi partecipato. È terminata senza vendita: la tua offerta non è più valida e non devi pagare nulla.',
      'Ci scusiamo per il disagio: nel Vault ti aspettano molte altre paia.'],
  },
  reportReceived: {
    s: 'Abbiamo ricevuto la tua segnalazione #{report}',
    b: ['Ciao {name},', 'Grazie: abbiamo ricevuto la tua segnalazione su {what} ({reason}). Una persona del nostro team esamina ogni segnalazione, di solito entro due giorni lavorativi, e ti invieremo la nostra decisione via email.',
      'Le segnalazioni sono riservate: non diciamo al membro segnalato chi sei.'],
  },
  reportDecided: {
    s: 'La tua segnalazione #{report}: la nostra decisione',
    b: ['Ciao {name},', 'Abbiamo esaminato la tua segnalazione su {what}.', '{outcome}', '%message', 'Grazie per aiutarci a mantenere il Vault sicuro.'],
  },
  sReport: {
    s: '[REPORT] {kind}: {what}',
    b: ['Qualcuno ha segnalato qualcosa sul Vault:', '%rows', '%message'],
    c: 'Apri la console del lab',
  },
  sTest: {
    s: '[TEST] Verifica email ShoeLab',
    b: ['Questa è una prova da /api/health?testmail=1.', 'Se la stai leggendo, le email del sito arrivano a {to}.'],
  },

  /* ── ShoeLab news ─────────────────────────────────────────────────── */
  // the studio's own words ({subject}, {message}) inside the recipient's language
  news: { s: '{subject}', b: ["Ciao {name},", '{message}', '{signoff}'], c: "Scopri di più" },
  newsWelcome: { s: "Ora ricevi le news di ShoeLab", b: ["Ciao {name},", "Grazie! D’ora in poi sarai tra i primi a sapere le vere novità: la data della riapertura, i nuovi trattamenti e le novità del Vault. Niente spam, solo ciò che vale un’email.", "Puoi disiscriverti quando vuoi, con il link in fondo a ogni email di news o nel tuo account.", '{signoff}'], c: "Apri il mio account" },
  /* ── "Verträge hier kündigen" (§ 312k BGB) ─────────────────────────── */
  cancelReceived: { s: "Abbiamo ricevuto la tua disdetta — {ref}", b: ["Ciao {name},","confermiamo di aver ricevuto la tua disdetta il {at}. Ecco cosa ci hai inviato:","%rows","{outcome}","Non sei stato tu o hai cambiato idea? Rispondi pure a questa email.","{signoff}"] },
};
