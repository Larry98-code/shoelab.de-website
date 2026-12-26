// ShoeLab emails — Deutsch, the German translation of en.js.
// Same keys, same {placeholders}, same %blocks; [TAGS] in subjects stay English.
export default {
  _: {
    // booking consent (§ 356 Abs. 4 BGB) and the "Verträge hier kündigen" form (§ 312k BGB)
    earlyStart: "Du hast verlangt, dass wir vor Ablauf der 14-tägigen Widerrufsfrist mit der Leistung beginnen, und bestätigt, dass dir bekannt ist: Dein Widerrufsrecht erlischt, sobald die Leistung vollständig erbracht ist. Widerrufst du vorher, zahlst du einen angemessenen Betrag für die bereits erbrachte Leistung.",
    termsLine: "Unsere AGB: https://shoelabonline.de/agb.html — Widerrufsbelehrung: https://shoelabonline.de/widerruf.html",
    cxRef: "Referenz",
    cxContract: "Vertrag",
    cxDetail: "Angaben zum Vertrag",
    cxKind: "Art der Kündigung",
    cxWhen: "Kündigung zum",
    cxReason: "Kündigungsgrund",
    cxReceived: "Eingegangen am",
    cxEnds: "Vertrag endet am",
    cx_plan: "Monatsabo",
    cx_booking: "Gebuchter Termin",
    cx_vault: "ShoeLab-Konto / Vault",
    cx_other: "Anderer Vertrag",
    cxOrdinary: "Ordentliche Kündigung",
    cxExtra: "Außerordentliche Kündigung (aus wichtigem Grund)",
    cxNext: "Nächstmöglicher Zeitpunkt",
    cxAuto: "Dein Monatsabo ist gekündigt. Es bleibt bis zum oben genannten Enddatum aktiv, danach wird nichts mehr abgebucht.",
    cxManual: "Wir bearbeiten deine Kündigung und bestätigen dir das genaue Vertragsende innerhalb von zwei Werktagen per E-Mail.",
    cxStudioAuto: "Stripe: Das Monatsabo endet automatisch zum oben genannten Datum. Sonst ist nichts zu tun.",
    cxStudioTodo: "Bitte von Hand bearbeiten (Stripe-Dashboard oder Buchungsliste) und dem Kunden innerhalb von zwei Werktagen das genaue Vertragsende per E-Mail bestätigen.",
    cxStripe: "Stripe",
    // ShoeLab news (_shared/news.js): the line in the confirmation email, and every news email's footer
    verifyNews: "Du hast dich außerdem für die ShoeLab-News angemeldet. Mit der Bestätigung deiner E-Mail-Adresse wird sie aktiv: Wir schreiben dir, wenn es wirklich Neues gibt — zum Beispiel, wann wir wieder öffnen. Abmelden kannst du dich jederzeit.",
    newsWhy: "Du erhältst diese E-Mail, weil du die ShoeLab-News abonniert hast.", newsUnsub: "Abmelden",
    // the console's admin tools: the reasons we give (DSA Art. 17), reports (Art. 16)
    rs_counterfeit: 'Gefälschte oder nicht echte Artikel', rs_misleading: 'Eine irreführende Anzeige: Der Artikel entspricht nicht der Beschreibung',
    rs_nonpayment: 'Ersteigerte oder gekaufte Artikel wurden nicht bezahlt', rs_nonshipment: 'Verkaufte Artikel wurden nicht verschickt',
    rs_fraud: 'Betrug oder der Versuch, andere Mitglieder zu täuschen', rs_offplatform: 'Aufforderung, außerhalb des Vault zu bezahlen oder zu handeln',
    rs_abuse: 'Beleidigendes oder bedrohendes Verhalten', rs_prohibited: 'Ein Artikel, der im Vault nicht verkauft werden darf',
    rs_multiple: 'Mehrere Konten oder die Umgehung einer früheren Einschränkung', rs_terms: 'Ein anderer Verstoß gegen die Vault-AGB',
    rs_request: 'Auf deinen Wunsch', rs_other: 'Ein anderer Grund (siehe unten)',
    rsWhy: 'Grund', admScope: 'Eingeschränkt', admUntil: 'Bis', untilNotice: 'auf Weiteres',
    scopeSell: 'Verkaufen (neue Anzeigen, erneutes Einstellen und Annehmen von Preisvorschlägen)', scopeBuy: 'Kaufen (Gebote, Sofort-Kaufen und Preisvorschläge)', scopeBoth: 'Kaufen und Verkaufen',
    admTermsRef: 'Diese Entscheidung beruht auf §§ 12 und 13 der AGB des ShoeLab Vault: https://shoelabonline.de/vault-terms.html#de-13',
    admAppeal: 'Wenn du nicht einverstanden bist, antworte innerhalb von sechs Monaten auf diese E-Mail und sag uns, warum. Jemand aus unserem Team, der an dieser Entscheidung nicht beteiligt war, prüft sie dann erneut und antwortet dir. Dein Recht, vor Gericht zu gehen, bleibt davon unberührt.',
    admOpenOrders: 'Bestellungen, die du schon begonnen hast, müssen trotzdem abgeschlossen werden: Du kannst dich weiterhin anmelden, um sie zu bezahlen, zu verschicken oder zu bestätigen.',
    admOpenOrdersBan: 'Wegen der Bestellungen, die noch offen sind, melden wir uns gesondert bei dir.',
    liftRestrict: 'Du kannst im Vault wieder ohne Einschränkungen kaufen und verkaufen', liftHide: 'Deine Anzeigen sind im Vault wieder sichtbar',
    liftAccount: 'Dein Konto ist wieder voll aktiv', liftListing: 'Deine Anzeige {title} ist im Vault wieder sichtbar',
    delByRequest: 'wie von dir gewünscht, haben wir dein ShoeLab-Konto gelöscht.', delByUs: 'wir haben dein ShoeLab-Konto gelöscht.',
    refundFull: 'eine vollständige Erstattung', refundPart: 'eine Teilerstattung',
    refundStripe: 'Das Geld geht auf die Karte oder das Konto zurück, mit dem du bezahlt hast. Je nach Bank siehst du es innerhalb von 5–10 Werktagen.',
    refundBank: 'Wir überweisen dir den Betrag zurück und melden uns innerhalb eines Werktags bei dir.',
    refundCut: 'Wir haben {cutAmount} von deiner Auszahlung für diese Bestellung zurückgeholt.',
    cancelRefundStripe: 'Deine Zahlung von {refundAmount} geht auf die Karte oder das Konto zurück, mit dem du bezahlt hast (5–10 Werktage, je nach Bank).',
    cancelRefundBank: 'Wir erstatten dir deine Zahlung von {refundAmount} per Überweisung und melden uns innerhalb eines Werktags bei dir.',
    admRelist: 'Deine Anzeige ist beendet: Du kannst das Paar in Mein Vault mit einem Klick wieder zum Verkauf stellen.',
    rp_counterfeit: 'Gefälscht oder Fake', rp_misleading: 'Nicht wie beschrieben oder irreführend', rp_prohibited: 'Im Vault nicht erlaubt',
    rp_offplatform: 'Will Zahlung außerhalb des Vault', rp_fraud: 'Betrug oder Abzocke', rp_abuse: 'Beleidigendes Verhalten', rp_other: 'Etwas anderes',
    rpListing: 'Anzeige', rpMember: 'Mitglied', rpWhat: 'Gemeldet', rpWhy: 'Grund',
    rpActioned: 'Wir haben einen Verstoß gegen unsere AGB festgestellt und Maßnahmen ergriffen. Zum Schutz der Privatsphäre aller Beteiligten können wir dir nicht genau sagen, was wir unternommen haben.',
    rpDismissed: 'Wir haben die Sache sorgfältig geprüft und keinen Verstoß gegen unsere AGB oder gegen geltendes Recht festgestellt. Deshalb ergreifen wir vorerst keine Maßnahmen.',
    // a listing just went live
    itemNo: 'Artikelnummer',
    startPrice: 'Startpreis',
    endsAt: 'Auktion endet',
    payoutEst: 'Du erhältst bei Verkauf zu diesem Preis',
    liveNoMorePhotos: 'Die zusätzlichen Fotos, um die wir dich vorhin gebeten hatten, brauchst du nicht mehr zu schicken – dein Paar ist freigegeben.',
    liveNextFixed: 'So geht es weiter: Käufer können das Paar sofort kaufen. Sobald es verkauft ist, schreiben wir dir; du versendest dann innerhalb von drei Werktagen und bekommst dein Geld, sobald der Käufer das Paar hat.',
    liveNextOffers: 'So geht es weiter: Käufer können sofort kaufen oder dir ein Angebot machen, das du in My Vault annimmst, ablehnst oder mit einem Gegenangebot beantwortest. Sobald es verkauft ist, schreiben wir dir; du versendest dann innerhalb von drei Werktagen und bekommst dein Geld, sobald der Käufer das Paar hat.',
    liveNextAuction: 'So geht es weiter: Die Auktion läuft bis {ends}. Sobald sie mit einem Höchstbietenden endet, schreiben wir dir; du versendest dann innerhalb von drei Werktagen und bekommst dein Geld, sobald der Käufer das Paar hat.',
    liveShare: 'Tipp: Teile den Link zu deiner Anzeige auf Instagram oder mit Freunden – geteilte Paare verkaufen sich schneller.',
    // reviews and the satisfaction survey
    t_studio: 'Reinigung im Studio', t_vault_buy: 'Kauf im Vault', t_vault_sell: 'Verkauf im Vault', t_legit: 'Legit Check', t_shop: 'Shop', t_other: 'Etwas anderes',
    it_studio: 'Das Studio', it_vault: 'Der Vault', it_legit: 'Der Legit Check', it_shop: 'Der Shop', it_website: 'Die Website', it_other: 'Etwas anderes',
    topic: 'Thema', rated: 'Bewertung', nps: 'Weiterempfehlung', verifiedRow: 'Verifiziert', publicRow: 'Zur Veröffentlichung', photosRow: 'Fotos', privateNote: 'Private Notiz', yes: 'ja', no: 'nein',
    // the Legit Check, and the cleaning a buyer adds to a Lab Verified order
    mode: 'Prüfung für', modeBuy: 'Kauf', modeSell: 'Verkauf (Zertifikat)', platform: 'Plattform', asked: 'Verlangter Preis', customer: 'Kunde',
    cleaning: 'Reinigung vor dem Versand', addon_refresh: 'The ShoeLab Refresh', addon_revival: 'The ShoeLab Revival',
    legitTipBuy: 'Tipp: In Mein Vault findest du eine fertige Nachricht an den Verkäufer, die nach allem auf einmal fragt.',
    lr_authentic: 'Ergebnis: echt. Unser Spezialist hat nichts gefunden, was gegen ein echtes Paar spricht.',
    lr_not_authentic: 'Ergebnis: nicht echt. Unser Spezialist hat Details gefunden, die nicht zu einem echten Paar passen.',
    lr_inconclusive: 'Anhand der vorliegenden Fotos konnten wir zu keinem sicheren Ergebnis kommen.',
    lrCert: 'Dein Zertifikat liegt in Mein Vault bereit: Füge das Bild oder den Link zu deiner Anzeige hinzu, damit Käufer es prüfen können.',
    lrBuyOk: 'Nach den Fotos spricht nichts gegen den Kauf. Wenn das Paar ankommt, vergleiche es mit diesen Fotos.',
    lrBuyNo: 'Wir raten vom Kauf dieses Paares ab. Wenn du schon bezahlt hast, nutze den Käuferschutz der App, in der du gekauft hast.',
    lrSellNo: 'Für dieses Paar können wir kein Zertifikat ausstellen.',
    lrRefund: 'Wir haben dir deine Zahlung erstattet.',
    lrRefundManual: 'Wir erstatten dir deine Zahlung innerhalb weniger Werktage.',
    // the Lab Check (authenticity check) in studio emails
    verdict: 'Ergebnis', confidence: 'Sicherheit', vd_authentic: 'Echt', vd_likely_authentic: 'Wahrscheinlich echt', vd_inconclusive: 'Nicht eindeutig', vd_likely_counterfeit: 'Wahrscheinlich gefälscht', vd_counterfeit: 'Gefälscht',
    hi: 'Hallo {name},', hiAll: 'Hallo,',
    signoff: 'Bis bald\nDein ShoeLab-Team', team: 'Dein ShoeLab-Team', vaultTeam: 'Dein ShoeLab-Vault-Team',
    readIn: 'Diese E-Mail in einer anderen Sprache lesen:',
    footer: 'ShoeLab · Studio für Sneaker-Pflege · Bremen',
    footerVault: 'ShoeLab Vault · Sneaker-Resale mit Echtheitsprüfung von ShoeLab, Bremen',
    replyHint: 'Fragen? Antworte einfach auf diese E-Mail.',
    instagram: 'Du kannst uns auch eine DM auf Instagram schicken: https://ig.me/m/shoelab.brmn.',
    dropoffTitle: 'Abgabeadresse:', dropoffLater: 'Die genaue Abgabeadresse schicken wir dir vor deinem Termin per E-Mail.',
    // table labels
    ref: 'Buchungsnummer', when: 'Termin', service: 'Leistung', plan: 'Abrechnung', amount: 'Betrag', toPay: 'Im Studio zu zahlen', paid: 'Bezahlt',
    item: 'Artikelpreis', auth: 'Echtheitsprüfung', ship: 'Versand', total: 'Gesamt', commission: 'ShoeLab-Provision',
    postage: 'Portoerstattung', payout: 'Auszahlung', order: 'Bestellung', tracking: 'Sendungsnummer', size: 'Größe', price: 'Preis',
    tier: 'Prüfung', format: 'Format', seller: 'Verkäufer', buyer: 'Käufer', email: 'E-Mail', phone: 'Telefon',
    name: 'Name', notes: 'Anmerkungen', language: 'Sprache', payment: 'Zahlung', status: 'Status', category: 'Thema',
    oneTime: 'Einmalig', monthly: 'Monatliches Abo', atStudio: 'Im Studio — noch nichts berechnet', online: 'Online über Stripe',
    whenAt: '{date} um {time} Uhr',
    // shared sentences and words
    tierLab: 'Lab Verified', tierPhoto: 'Photo Verified', auction: 'Auktion', fixed: 'Sofort-Kaufen',
    nextPhotoCheck: 'Ein ShoeLab-Spezialist prüft jetzt deine Fotos auf Echtheit. Passt alles, geht die Anzeige mit dem Badge „Photo Verified“ online.',
    nextLabCheck: 'Wir werfen einen kurzen Blick darauf und schalten die Anzeige live. Sobald das Paar verkauft ist, schickst du es an unser Lab, und ein Spezialist prüft es von Hand auf Echtheit, bevor es weiter zum Käufer geht.',
    liveLab: 'Jeder Käufer sieht, dass unser Lab das Paar vor dem Versand von Hand prüft.',
    livePhoto: 'Unsere Spezialisten haben deine Fotos geprüft, deshalb trägt die Anzeige das Badge „Photo Verified“.',
    paidNextLab: 'Der Verkäufer schickt das Paar jetzt an unser Lab. Ein Spezialist prüft es auf Echtheit, bevor es weiter zu dir geht.',
    paidNextPhoto: 'Der Verkäufer schickt dir das Paar jetzt zu. Die Sendungsnummer bekommst du per E-Mail.',
    shipLab: 'Schicke das Paar zur Echtheitsprüfung an ShoeLab — nicht an den Käufer. Leg einen Zettel mit der Bestellnummer #{order} in den Karton und trag danach die Sendungsnummer in deinem Vault-Dashboard ein.',
    shipPhoto: 'Schicke das Paar direkt an den Käufer und trag danach die Sendungsnummer in deinem Vault-Dashboard ein. Die Lieferadresse:',
    labAddressLater: 'Die Adresse unseres Labs schicken wir dir innerhalb eines Werktags per E-Mail.',
    // how an order came to count as delivered (studio payout emails)
    howBuyer: 'der Käufer hat die Lieferung bestätigt', howAuto: 'automatisch, 14 Tage nach dem Versand',
    howReleased: 'Problemmeldung zugunsten des Verkäufers abgeschlossen', howRetry: 'Auszahlung erneut versucht',
    payoutAfterLab: 'Du erhältst {payout}, sobald das Paar unsere Prüfung im Lab bestanden hat und beim Käufer angekommen ist.',
    payoutAfterDelivery: 'Du erhältst {payout}, sobald der Käufer das Paar hat.',
    ratePos: 'positive', rateNeu: 'neutrale', rateNeg: 'negative',
    catOrder: 'Problem mit einer Bestellung', catPayment: 'Zahlung oder Auszahlung', catAccount: 'Konto', catAuth: 'Echtheitsprüfung', catTech: 'Technisches Problem', catOther: 'Sonstiges',
    statusOpen: 'Offen', statusAnswered: 'Beantwortet',
  },

  /* ── bookings ─────────────────────────────────────────────────────── */
  bookingReserved: {
    s: 'Deine ShoeLab-Buchung ist reserviert — {ref}',
    b: ['Hallo {name},', 'dein Termin bei ShoeLab ist reserviert.', '%rows', '%dropoff',
      'Möchtest du etwas ändern? Antworte einfach auf diese E-Mail oder schreib uns auf Instagram: https://ig.me/m/shoelab.brmn.', '{consent}', '{termsLine}', '{signoff}'],
  },
  bookingRequested: {
    s: 'Deine Buchungsanfrage bei ShoeLab — {ref}',
    b: ['Hallo {name},', 'danke für deine Buchung bei ShoeLab. Deine Anfrage ist bei uns eingegangen:', '%rows',
      'Sobald deine Zahlung eingegangen ist, bekommst du eine separate Bestätigung. Falls du die Zahlungsseite vor dem Abschluss geschlossen hast, antworte einfach auf diese E-Mail — wir halten dir den Termin trotzdem frei.',
      '{consent}', '{termsLine}', '{signoff}'],
  },
  bookingPaid: {
    s: 'Zahlung bestätigt — dein ShoeLab-Termin {ref}',
    b: ['Hallo {name},', 'deine Zahlung ist eingegangen und dein Termin ist bestätigt.', '%rows', '%dropoff',
      'Die meisten Behandlungen sind innerhalb von 48 Stunden fertig.', 'Fragen? Antworte einfach hier oder schreib uns auf Instagram: https://ig.me/m/shoelab.brmn.', '{signoff}'],
  },

  /* ── account ──────────────────────────────────────────────────────── */
  verifyEmail: {
    s: 'Bestätige deine E-Mail-Adresse',
    b: ['Hallo {name},', 'willkommen bei ShoeLab! Bitte bestätige, dass das deine E-Mail-Adresse ist — so bleibt dein Konto sicher, und du kannst im ShoeLab Vault bieten, kaufen und verkaufen.', '{newsLine}',
      'Der Link ist 7 Tage gültig.', 'Falls du kein Konto erstellt hast, kannst du diese E-Mail einfach ignorieren.'],
    c: 'E-Mail-Adresse bestätigen',
  },
  passwordReset: {
    s: 'Dein ShoeLab-Passwort zurücksetzen',
    b: ['Hallo {name},', 'wir haben eine Anfrage zum Zurücksetzen deines ShoeLab-Passworts erhalten. Über den Button kannst du innerhalb einer Stunde ein neues wählen.',
      'Falls du das nicht angefordert hast, kannst du diese E-Mail einfach ignorieren.'],
    c: 'Neues Passwort wählen',
  },

  /* ── Vault: listings ──────────────────────────────────────────────── */
  listingSubmitted: {
    s: 'Wir prüfen deine Anzeige',
    b: ['Hallo {name},', 'danke, dass du dein Paar {title} (EU {size}) eingestellt hast.', '{next}', 'Das dauert in der Regel weniger als einen Werktag.'],
    c: 'Deine Anzeige ansehen',
  },
  listingLive: {
    s: 'Glückwunsch – dein {title} ist live',
    b: ['Hallo {name},', 'herzlichen Glückwunsch! Dein {title} hat unsere Prüfung bestanden und ist jetzt live im ShoeLab Vault.', '{note}', '%rows', '{asked}', '{next}', '{share}'],
    c: 'Deine Anzeige ansehen',
  },
  listingNeedsMore: {
    s: 'Noch ein paar Fotos für die Echtheitsprüfung: {title}',
    b: ['Hallo {name},', 'bevor ein Spezialist deine Anzeige freigibt, braucht unsere Echtheitsprüfung noch etwas mehr:', '%message', 'Lade es in Mein Vault hoch — das dauert eine Minute. Sobald es da ist, prüfen wir erneut.'],
    c: 'In Mein Vault hochladen',
  },
  listingRejected: {
    s: 'Wir konnten deine Anzeige nicht freigeben: {title}',
    b: ['Hallo {name},', 'unser Spezialist konnte diese Anzeige leider nicht freigeben:', '%message', 'Du kannst das Paar gern erneut einstellen, sobald das Problem behoben ist.'],
    c: 'Paar einstellen',
  },
  auctionNoBids: {
    s: 'Deine Auktion endete ohne Gebote',
    b: ['Hallo {name},', 'für dein Paar {title} ist leider kein Gebot eingegangen. Du kannst es mit einem Klick neu einstellen — mit einem niedrigeren Startpreis oder als Sofort-Kaufen. Deine Fotos bleiben erhalten.'],
    c: 'Neu einstellen',
  },

  /* ── Vault: bids and offers ───────────────────────────────────────── */
  outbid: {
    s: 'Du wurdest überboten: {title}',
    b: ['Hallo {name},', 'jemand hat ein höheres Gebot für {title} abgegeben. Der Preis liegt jetzt bei {price}.', 'Biete noch einmal, bevor die Auktion endet.'],
    c: 'Erneut bieten',
  },
  offerReceived: {
    s: 'Neuer Preisvorschlag: {amount} für {title}',
    b: ['Hallo {name},', 'jemand hat {amount} für dein Paar {title} vorgeschlagen (eingestellt für {price}).', '%message', 'Du hast 48 Stunden Zeit, den Vorschlag anzunehmen, abzulehnen oder ein Gegenangebot zu machen.'],
    c: 'Preisvorschlag beantworten',
  },
  offerDeclined: {
    s: 'Dein Preisvorschlag wurde abgelehnt',
    b: ['Hallo {name},', 'dein Preisvorschlag über {amount} für {title} wurde abgelehnt. Du kannst das Paar trotzdem zum angegebenen Preis kaufen oder einen neuen Vorschlag machen.'],
    c: 'Paar ansehen',
  },
  counterOffer: {
    s: 'Gegenangebot: {amount} für {title}',
    b: ['Hallo {name},', 'der Verkäufer hat auf deinen Preisvorschlag von {offer} für {title} mit einem Gegenangebot über {amount} geantwortet.', 'Du hast 48 Stunden Zeit, es anzunehmen oder abzulehnen.'],
    c: 'Gegenangebot beantworten',
  },

  /* ── Vault: the sale ──────────────────────────────────────────────── */
  boughtNow: {
    s: 'Du hast {title} gekauft',
    b: ['Hallo {name},', 'du hast {title} (EU {size}) gekauft.', '%rows', 'Bezahle innerhalb von 72 Stunden, um dir das Paar zu sichern.'],
    c: 'Jetzt bezahlen',
  },
  wonAuction: {
    s: 'Du hast die Auktion für {title} gewonnen',
    b: ['Hallo {name},', 'herzlichen Glückwunsch — du hast die Auktion für {title} (EU {size}) gewonnen.', '%rows', 'Bezahle innerhalb von 72 Stunden, um dir das Paar zu sichern.'],
    c: 'Jetzt bezahlen',
  },
  offerAccepted: {
    s: 'Dein Preisvorschlag wurde angenommen: {title}',
    b: ['Hallo {name},', 'der Verkäufer hat deinen Preisvorschlag für {title} (EU {size}) angenommen.', '%rows', 'Bezahle innerhalb von 72 Stunden, um dir das Paar zu sichern.'],
    c: 'Jetzt bezahlen',
  },
  sold: {
    s: 'Verkauft: {title}',
    b: ['Hallo {name},', 'dein Paar {title} wurde für {price} verkauft.', '{payoutLine}', 'Sobald der Käufer bezahlt hat, schicken wir dir die Versandanweisungen per E-Mail. Bis dahin musst du noch nichts verschicken.'],
  },
  paymentManual: {
    s: 'Zahlung für {title}',
    b: ['Hallo {name},', 'danke! Wir schicken dir die Zahlungsdetails für {amount} innerhalb eines Werktags per E-Mail. Das Paar bleibt so lange für dich reserviert.'],
  },
  paidShip: {
    s: 'Bezahlt — bitte verschicke {title}',
    b: ['Hallo {name},', 'der Käufer hat für {title} bezahlt (Bestellung #{order}).', '{howToShip}', '%address', 'Bitte verschicke das Paar innerhalb von drei Werktagen.'],
    c: 'Sendungsnummer eintragen',
  },
  paymentReceived: {
    s: 'Zahlung für {title} eingegangen',
    b: ['Hallo {name},', 'danke — deine Zahlung über {amount} für {title} ist bei uns eingegangen.', '{next}'],
    c: 'Bestellung verfolgen',
  },
  shippedToBuyer: {
    s: 'Dein Paar ist unterwegs: {title}',
    b: ['Hallo {name},', 'der Verkäufer hat dein Paar verschickt.', '%rows', 'Prüfe es, wenn es ankommt, und bestätige den Erhalt — oder melde ein Problem, bevor du bestätigst.'],
    c: 'Erhalt bestätigen',
  },
  unpaidCancelled: {
    s: 'Verkauf storniert — der Käufer hat nicht bezahlt',
    b: ['Hallo {name},', 'der Käufer hat nicht innerhalb von 72 Stunden bezahlt, deshalb wurde Bestellung #{order} für {title} storniert. Du kannst das Paar mit einem Klick neu einstellen.'],
    c: 'Neu einstellen',
  },

  /* ── Vault: delivery, payouts and refunds ─────────────────────────── */
  delivered: {
    s: 'Zugestellt — deine Auszahlung wird vorbereitet',
    b: ['Hallo {name},', 'der Käufer hat den Erhalt von Bestellung #{order} ({title}) bestätigt. Deine Auszahlung über {payout} wird vorbereitet.'],
  },
  deliveredAuto: {
    s: 'Bestellung #{order} gilt als zugestellt',
    b: ['Hallo {name},', 'Bestellung #{order} ({title}) gilt als zugestellt: Seit dem Versand sind zwei Wochen vergangen, ohne dass ein Problem gemeldet wurde. Deine Auszahlung über {payout} wird vorbereitet.'],
  },
  payoutSent: {
    s: 'Deine Auszahlung über {payout} ist unterwegs',
    b: ['Hallo {name},', 'wir haben {payout} für Bestellung #{order} ({title}) an dein Stripe-Konto überwiesen. Stripe zahlt den Betrag nach deinem gewohnten Zeitplan auf dein Bankkonto aus — meist innerhalb weniger Werktage.'],
    c: 'Auszahlungen ansehen',
  },
  payoutSetupNeeded: {
    s: 'Richte Auszahlungen ein, um {payout} zu erhalten',
    b: ['Hallo {name},', 'Bestellung #{order} ({title}) ist abgeschlossen, und deine Auszahlung über {payout} wartet auf dich. Damit du sie erhältst, schließ die Einrichtung der Auszahlungen bei unserem Zahlungspartner Stripe ab — das dauert etwa 3 Minuten.'],
    c: 'Auszahlungen einrichten',
  },
  refundIssued: {
    s: 'Erstattung für Bestellung #{order}',
    b: ['Hallo {name},', 'wir haben dir {amount} für Bestellung #{order} ({title}) auf deine ursprüngliche Zahlungsmethode erstattet. Je nach Bank siehst du den Betrag innerhalb von 5–10 Werktagen.', '%message'],
  },
  refundManual: {
    s: 'Erstattung für Bestellung #{order}',
    b: ['Hallo {name},', 'wir erstatten dir deine Zahlung über {amount} für Bestellung #{order} ({title}) in voller Höhe. Wegen der Überweisung melden wir uns innerhalb eines Werktags bei dir.', '%message'],
  },
  refundedSeller: {
    s: 'Bestellung #{order} wurde erstattet',
    b: ['Hallo {name},', 'nach Prüfung der Meldung des Käufers haben wir Bestellung #{order} ({title}) erstattet:', '%message', 'Wegen der Rücksendung des Paares melden wir uns bei dir.'],
  },

  /* ── Vault: problems and feedback ─────────────────────────────────── */
  problemReceived: {
    s: 'Deine Meldung zu Bestellung #{order} ist eingegangen',
    b: ['Hallo {name},', 'danke, dass du uns Bescheid gibst. Der Verkäufer wird nicht ausgezahlt, solange ein ShoeLab-Spezialist den Fall prüft. Wir melden uns innerhalb eines Werktags bei dir.', 'Deine Meldung:', '%message'],
  },
  problemSeller: {
    s: 'Der Käufer hat ein Problem mit Bestellung #{order} gemeldet',
    b: ['Hallo {name},', 'der Käufer von {title} hat ein Problem mit der Lieferung gemeldet. Deine Auszahlung ist angehalten, während ein ShoeLab-Spezialist den Fall prüft. Wir melden uns in Kürze bei dir.'],
  },
  disputeReleased: {
    s: 'Problem geklärt — Auszahlung freigegeben',
    b: ['Hallo {name},', 'unser Spezialist hat die Meldung zu Bestellung #{order} abgeschlossen. Deine Auszahlung über {payout} wird freigegeben.', '%message'],
  },
  disputeClosed: {
    s: 'Deine Meldung zu Bestellung #{order} ist abgeschlossen',
    b: ['Hallo {name},', 'unser Spezialist hat deine Meldung geprüft und abgeschlossen.', '%message', 'Fragen? Antworte einfach auf diese E-Mail.'],
  },
  feedbackNew: {
    s: 'Neue {rating} Bewertung',
    b: ['Hallo {name},', 'der Käufer von Bestellung #{order} hat eine {rating} Bewertung abgegeben.', '%message'],
  },

  /* ── Vault: the lab ───────────────────────────────────────────────── */
  labArrived: {
    s: '{title} ist im Lab angekommen',
    b: ['Hallo {name},', 'dein Paar ist jetzt bei unseren Spezialisten. Wir sagen dir Bescheid, sobald das Ergebnis feststeht.'],
  },
  labPassedBuyer: {
    s: 'Echtheit bestätigt: {title}',
    b: ['Hallo {name},', 'gute Nachrichten — dein Paar hat unsere Echtheitsprüfung im Lab bestanden. Als Nächstes schicken wir es dir zu.', '%message'],
  },
  labPassedSeller: {
    s: 'Echtheit bestätigt: {title}',
    b: ['Hallo {name},', 'dein Paar hat die Echtheitsprüfung bestanden. Deine Auszahlung über {payout} folgt, sobald es beim Käufer angekommen ist.'],
  },
  labFailedBuyer: {
    s: 'Bestellung #{order} hat die Echtheitsprüfung nicht bestanden',
    b: ['Hallo {name},', 'unsere Spezialisten konnten die Echtheit dieses Paares nicht bestätigen, deshalb schicken wir es dir nicht zu. Deine Zahlung über {amount} wird dir vollständig erstattet.'],
  },
  labFailedSeller: {
    s: '{title} hat die Echtheitsprüfung nicht bestanden',
    b: ['Hallo {name},', 'unsere Spezialisten konnten die Echtheit des Paares nicht bestätigen:', '%message', 'Wegen der Rücksendung an dich melden wir uns bei dir.'],
  },
  labShipped: {
    s: 'Echtheit bestätigt und unterwegs: {title}',
    b: ['Hallo {name},', 'dein Paar mit Lab Verified ist auf dem Weg zu dir.', '%rows', 'Wenn es ankommt, bestätige den Erhalt — oder melde ein Problem, bevor du bestätigst.'],
    c: 'Erhalt bestätigen',
  },

  /* ── support ──────────────────────────────────────────────────────── */
  supportReceived: {
    s: 'Deine Nachricht ist eingegangen (#{ticket})',
    b: ['Hallo {name},', 'danke für deine Nachricht. Ein ShoeLab-Spezialist antwortet dir innerhalb eines Werktags — meist deutlich schneller. Wenn du noch etwas ergänzen möchtest, antworte einfach auf diese E-Mail.', 'Deine Nachricht:', '%message'],
  },
  supportReply: {
    s: 'Re: Deine ShoeLab-Anfrage #{ticket}',
    b: ['Hallo {name},', '%message', 'Wenn du noch Fragen hast, antworte einfach auf diese E-Mail.', '{team}'],
  },

  /* ── to the studio (written in the studio's language) ─────────────── */
  sBookingNew: {
    s: '{tag} {customer} — {when} — {service}',
    b: ['Neue Buchung {ref}.', '%rows', '%message', 'Antworte auf diese E-Mail, um den Kunden direkt zu erreichen.'],
  },
  sBookingPaid: {
    s: '[PAID] {customer} — {when} — {amount}',
    b: ['Zahlung für Buchung {ref} eingegangen. Der Termin ist bestätigt.', '%rows', 'Antworte auf diese E-Mail, um den Kunden zu erreichen.'],
  },
  sContact: {
    s: 'Kontaktformular — {customer}',
    b: ['Eine Nachricht über das Kontaktformular:', '%rows', '%message'],
  },
  sReview: {
    s: 'Neue Bewertung wartet auf Freigabe — {customer} ({rating}★)',
    b: ['{customer} hat eine {rating}-Sterne-Bewertung abgegeben:', '%message'],
  },
  sCheckFlag: {
    s: '[VAULT] Lab Check hat eine Anzeige markiert: {title}',
    b: ['Der Lab Check hat Details gefunden, die nicht zu einem echten Paar passen. Bitte sieh genau hin, bevor du entscheidest.', '%rows', '%message'],
    c: 'Lab-Konsole öffnen',
  },
  sListingReview: {
    s: '[VAULT] Neue Anzeige zu prüfen: {title}',
    b: ['Eine neue Anzeige wartet auf Prüfung.', '%rows'],
    c: 'Lab-Konsole öffnen',
  },
  sSale: {
    s: '[VAULT] Verkauf #{order}: {title} für {price}',
    b: ['Ein Paar wurde verkauft. Der Käufer hat jetzt 72 Stunden Zeit zu bezahlen.', '%rows'],
  },
  sPaymentNeeded: {
    s: '[VAULT] Zahlungsdetails für Bestellung #{order} nötig',
    b: ['Kartenzahlung ist nicht aktiviert. Bitte schick {buyerEmail} die Zahlungsdetails für {amount} ({title}) und markiere die Bestellung in der Lab-Konsole als bezahlt, sobald das Geld eingegangen ist.'],
    c: 'Lab-Konsole öffnen',
  },
  sIncoming: {
    s: '[VAULT] Unterwegs ins Lab: Bestellung #{order}',
    b: ['Ein Paar mit Lab Verified ist auf dem Weg ins Lab.', '%rows'],
    c: 'Lab-Konsole öffnen',
  },
  sProblem: {
    s: '[VAULT] PROBLEM gemeldet bei Bestellung #{order}: {title}',
    b: ['Ein Käufer hat ein Problem gemeldet. Die Auszahlung ist angehalten, bis du sie freigibst oder dem Käufer den Betrag erstattest.', '%rows', 'Der Käufer schreibt:', '%message'],
    c: 'Lab-Konsole öffnen',
  },
  sLabAddress: {
    s: '[VAULT] Lab-Adresse schicken: Bestellung #{order}',
    b: ['Bestellung #{order} ({title}) ist bezahlt, und der Verkäufer muss das Paar ans Lab schicken. DROPOFF_ADDRESS ist nicht gesetzt, deshalb wurde ihm mitgeteilt, dass die Adresse per E-Mail folgt. Bitte schick sie dem Verkäufer.', '%rows'],
  },
  sPayoutDue: {
    s: '[VAULT] AUSZAHLUNG fällig: Bestellung #{order} — {payout}',
    b: ['Bestellung #{order} ({title}) ist zugestellt ({how}). Bitte zahl den Verkäufer per Banküberweisung aus.', '%rows'],
  },
  sPayoutFailed: {
    s: '[VAULT] Auszahlung für Bestellung #{order} fehlgeschlagen',
    b: ['Stripe konnte die Auszahlung für Bestellung #{order} ({title}) nicht senden. Du kannst sie in der Lab-Konsole erneut anstoßen.', '%message'],
    c: 'Lab-Konsole öffnen',
  },
  sRefund: {
    s: '[VAULT] ERSTATTUNG für Bestellung #{order}',
    b: ['Bitte erstatte {buyerEmail} manuell {amount} — diese Bestellung wurde nicht über Stripe bezahlt.', '%message'],
  },
  sRefunded: {
    s: '[VAULT] Bestellung #{order} erstattet — {amount}',
    b: ['Stripe hat dem Käufer von Bestellung #{order} ({title}) {amount} erstattet. Kümmere dich bei Bedarf um die Rücksendung des Paares.', '%message'],
  },
  sRefundFailed: {
    s: '[VAULT] Erstattung für Bestellung #{order} fehlgeschlagen',
    b: ['Stripe konnte {amount} für Bestellung #{order} ({title}) nicht erstatten. Bitte erstatte den Betrag über das Stripe-Dashboard.', '%message'],
  },
  sSupport: {
    s: '[VAULT] Supportanfrage #{ticket}: {topic}',
    b: ['{customer} braucht einen Spezialisten.', '%rows', 'Zusammenfassung:', '%message', '%transcript', 'Antworte auf diese E-Mail oder direkt in der Lab-Konsole.'],
    c: 'Lab-Konsole öffnen',
  },
  // ── the Legit Check ──
  legitPayManual: {
    s: 'Zahlung für deinen Legit Check: {title}',
    b: ['Hallo {name},', 'danke für deinen Legit Check. Wir schicken dir innerhalb eines Werktags die Zahlungsdetails für {amount} per E-Mail; die Prüfung beginnt, sobald die Zahlung eingegangen ist.'],
  },
  legitPaid: {
    s: 'Dein Legit Check läuft: {title}',
    b: ['Hallo {name},', 'danke — dein Legit Check {ref} hat begonnen. Unsere Echtheitsprüfung sieht sich gerade deine Fotos an, und ein ShoeLab-Spezialist gibt dir die Antwort, meist innerhalb von 24 Stunden.', 'Wenn wir noch ein Foto brauchen, schreiben wir dir eine E-Mail.'],
    c: 'Mein Vault öffnen',
  },
  legitNeedsMore: {
    s: 'Noch ein paar Fotos für deinen Legit Check: {title}',
    b: ['Hallo {name},', 'damit wir dir eine sichere Antwort geben können, braucht unsere Echtheitsprüfung noch etwas mehr:', '%message', '{tip}', 'Lade es in Mein Vault hoch. Sobald es da ist, prüfen wir erneut.'],
    c: 'In Mein Vault hochladen',
  },
  legitResult: {
    s: 'Ergebnis deines Legit Checks: {title}',
    b: ['Hallo {name},', 'dein Legit Check {ref} ist abgeschlossen.', '{verdictLine}', '%message', '{next}'],
    c: 'Ergebnis ansehen',
  },
  sLegitNew: {
    s: '[VAULT] Legit Check {ref}: {title}',
    b: ['Ein Legit Check wurde bezahlt. Zuerst prüft ihn der Lab Check, danach wartet die Anfrage in der Lab-Konsole auf deine Antwort.', '%rows'],
    c: 'Lab-Konsole öffnen',
  },
  sLegitPayment: {
    s: '[VAULT] Zahlungsdetails für Legit Check {ref} nötig',
    b: ['Kartenzahlung ist nicht aktiviert. Bitte schick {email} die Zahlungsdetails für {amount} ({title}) und markiere den Check in der Lab-Konsole (Legit Checks) als bezahlt, sobald das Geld eingegangen ist; dann beginnt die Prüfung.'],
    c: 'Lab-Konsole öffnen',
  },
  sLegitRefund: {
    s: '[VAULT] Legit Check {ref} erstatten',
    b: ['Die Prüfung kam zu keinem Ergebnis. Bitte erstatte {email} manuell {amount} ({title}).'],
  },
  // ── reviews and the satisfaction survey ──
  reviewInvite: {
    s: '{service}: Wie war’s?',
    b: ['Hallo {name},', 'danke für deinen Besuch bei ShoeLab. Du wolltest, dass wir uns nach deinem Termin melden — also: Wie zufrieden bist du mit {service}?', 'Es dauert nur eine Minute — und hilft uns und anderen Sneaker-Fans in Bremen.'],
    c: 'Erfahrung bewerten',
  },
  reviewLive: {
    s: 'Deine Bewertung ist online',
    b: ['Hallo {name},', 'danke — deine Bewertung ist jetzt auf shoelabonline.de für alle sichtbar.', '%message'],
    c: 'Bewertung ansehen',
  },
  reviewReply: {
    s: 'ShoeLab hat auf deine Bewertung geantwortet',
    b: ['Hallo {name},', 'das ShoeLab-Team hat auf deine Bewertung geantwortet:', '%message'],
    c: 'Antwort ansehen',
  },
  sReviewNew: {
    s: '[REVIEW] {stars} {topic}',
    b: ['Eine neue Bewertung wartet in der Lab-Konsole auf dich. Veröffentliche sie (ob positiv oder negativ) oder lehne sie nur mit einem genannten Grund ab.', '%rows', '%message'],
    c: 'Lab-Konsole öffnen',
  },
  sIdea: {
    s: '[IDEA] {topic}',
    b: ['Jemand hat eine Idee für ShoeLab:', '%rows', '%message'],
    c: 'Lab-Konsole öffnen',
  },
  // the console's admin tools (see functions/_shared/admin.js)
  admWarning: {
    s: 'Eine Verwarnung zu deinem ShoeLab-Konto',
    b: ['Hallo {name},', 'wir schreiben dir, weil es um die Nutzung deines Kontos im ShoeLab Vault geht. Dies ist eine förmliche Verwarnung: Dein Konto ist vorerst in nichts eingeschränkt.', '%rows', '%message',
      'Wenn es wieder vorkommt, können wir dein Konto einschränken, sperren oder schließen.', '{terms}', '{appeal}'],
  },
  admRestricted: {
    s: 'Dein ShoeLab-Konto wurde eingeschränkt',
    b: ['Hallo {name},', 'wir haben eingeschränkt, was du mit deinem Konto im ShoeLab Vault tun kannst: {scope}.', '%rows', '%message',
      'Alles andere funktioniert wie bisher, und bereits begonnene Bestellungen kannst du wie gewohnt abschließen.', '{terms}', '{appeal}'],
  },
  admHidden: {
    s: 'Deine Anzeigen sind im Vault ausgeblendet',
    b: ['Hallo {name},', 'wir haben deine Anzeigen im ShoeLab Vault ausgeblendet: Andere Mitglieder können sie vorerst weder sehen noch kaufen. In Mein Vault siehst du sie weiterhin.', '%rows', '%message', '{terms}', '{appeal}'],
  },
  admListingHidden: {
    s: 'Deine Anzeige {title} ist ausgeblendet',
    b: ['Hallo {name},', 'wir haben deine Anzeige {title} im ShoeLab Vault ausgeblendet: Andere Mitglieder können sie vorerst weder sehen noch kaufen.', '%rows', '%message', '{terms}', '{appeal}'],
    c: 'Deine Anzeige ansehen',
  },
  admListingRemoved: {
    s: 'Wir haben deine Anzeige {title} entfernt',
    b: ['Hallo {name},', 'wir haben deine Anzeige {title} aus dem ShoeLab Vault entfernt. War es eine Auktion, endete sie ohne Verkauf, und die Bietenden wurden informiert.', '%rows', '%message', '{terms}', '{appeal}'],
  },
  admSuspended: {
    s: 'Dein ShoeLab-Konto ist gesperrt',
    b: ['Hallo {name},', 'wir haben dein Konto im ShoeLab Vault bis {until} gesperrt. Solange es gesperrt ist, kannst du nichts einstellen, kaufen, bieten oder Preise vorschlagen, und deine Anzeigen sind ausgeblendet. Deine Gebote in laufenden Auktionen und deine offenen Preisvorschläge wurden zurückgezogen.',
      '%rows', '%message', '{open}', '{terms}', '{appeal}'],
  },
  admBanned: {
    s: 'Dein ShoeLab-Konto wurde geschlossen',
    b: ['Hallo {name},', 'wir haben dein Konto im ShoeLab Vault geschlossen. Du kannst dich nicht mehr anmelden, deine Anzeigen wurden entfernt, und deine Gebote und offenen Preisvorschläge wurden zurückgezogen.',
      '%rows', '%message', '{open}', '{terms}', '{appeal}'],
  },
  admLifted: {
    s: 'Gute Nachrichten zu deinem ShoeLab-Konto',
    b: ['Hallo {name},', 'gute Nachricht: {what}.', 'Danke, dass du Teil des ShoeLab Vault bist.'],
    c: 'Deine Anzeige ansehen',
  },
  admMessage: {
    s: 'Eine Nachricht vom ShoeLab-Team',
    b: ['Hallo {name},', '%message', 'Fragen? Antworte einfach auf diese E-Mail.'],
  },
  admDeleted: {
    s: 'Dein ShoeLab-Konto wurde gelöscht',
    b: ['Hallo {name},', '{why}', '%message',
      'Deine persönlichen Daten wurden entfernt. Unterlagen zu früheren Bestellungen bewahren wir so lange auf, wie es das deutsche Steuerrecht verlangt (bis zu zehn Jahre), und nutzen sie für nichts anderes.',
      'Wenn du glaubst, dass das ein Fehler ist, antworte auf diese E-Mail.'],
  },
  admRefund: {
    s: 'Erstattung für Bestellung #{order}',
    b: ['Hallo {name},', 'wir haben dir für Bestellung #{order} ({title}) {which} über {amount} veranlasst.', '%message', '{how}'],
  },
  admRefundSeller: {
    s: 'Bestellung #{order}: Der Käufer hat eine Erstattung erhalten',
    b: ['Hallo {name},', 'wir haben dem Käufer von Bestellung #{order} ({title}) {amount} erstattet.', '%message', '{cut}', 'Fragen? Antworte einfach auf diese E-Mail.'],
  },
  admOrderCancelled: {
    s: 'Bestellung #{order} wurde storniert',
    b: ['Hallo {name},', 'das ShoeLab-Team hat die Bestellung #{order} ({title}) storniert.', '%message', '{refund}', '{relist}'],
    c: 'Mein Vault öffnen',
  },
  admAuctionEnded: {
    s: 'Die Auktion für {title} wurde beendet',
    b: ['Hallo {name},', 'das ShoeLab-Team hat die Auktion für {title} beendet, auf die du geboten hast. Sie endete ohne Verkauf: Dein Gebot gilt nicht mehr, und du musst nichts bezahlen.',
      'Entschuldige die Umstände – im Vault warten noch viele weitere Paare auf dich.'],
  },
  reportReceived: {
    s: 'Wir haben deine Meldung #{report} erhalten',
    b: ['Hallo {name},', 'danke – wir haben deine Meldung zu {what} ({reason}) erhalten. Jemand aus unserem Team sieht sich jede Meldung an, meist innerhalb von zwei Werktagen, und wir schicken dir unsere Entscheidung per E-Mail.',
      'Meldungen sind vertraulich: Wir sagen dem gemeldeten Mitglied nicht, wer du bist.'],
  },
  reportDecided: {
    s: 'Deine Meldung #{report}: unsere Entscheidung',
    b: ['Hallo {name},', 'wir haben uns deine Meldung zu {what} angesehen.', '{outcome}', '%message', 'Danke, dass du hilfst, den Vault sicher zu halten.'],
  },
  sReport: {
    s: '[REPORT] {kind}: {what}',
    b: ['Jemand hat etwas im Vault gemeldet:', '%rows', '%message'],
    c: 'Lab-Konsole öffnen',
  },
  sTest: {
    s: '[TEST] ShoeLab-E-Mail-Test',
    b: ['Das ist ein Test von /api/health?testmail=1.', 'Wenn du das liest, kommen E-Mails von der Website bei {to} an.'],
  },

  /* ── ShoeLab news ─────────────────────────────────────────────────── */
  // the studio's own words ({subject}, {message}) inside the recipient's language
  news: { s: '{subject}', b: ["Hallo {name},", '{message}', '{signoff}'], c: "Mehr erfahren" },
  newsWelcome: { s: "Du hast die ShoeLab-News abonniert", b: ["Hallo {name},", "Danke! Ab jetzt erfährst du es als Erstes, wenn es wirklich Neues gibt: wann wir wieder öffnen, neue Behandlungen und was es Neues im Vault gibt. Kein Spam, nur was eine E-Mail wert ist.", "Abmelden kannst du dich jederzeit — mit dem Link am Ende jeder News-E-Mail oder in deinem Konto.", '{signoff}'], c: "Mein Konto öffnen" },
  /* ── "Verträge hier kündigen" (§ 312k BGB) ─────────────────────────── */
  cancelReceived: { s: "Deine Kündigung ist eingegangen — {ref}", b: ["Hallo {name},","hiermit bestätigen wir, dass deine Kündigung am {at} bei uns eingegangen ist. Das hast du uns geschickt:","%rows","{outcome}","Das warst nicht du, oder du hast es dir anders überlegt? Antworte einfach auf diese E-Mail.","{signoff}"] },
  sCancel: { s: "[KÜNDIGUNG] {customer} — {ref}", b: ["Über das Formular „Verträge hier kündigen“ ist am {at} eine Kündigung eingegangen:","%rows","{studioNote}"] },
};
