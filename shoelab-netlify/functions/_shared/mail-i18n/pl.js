// ShoeLab emails — Polski: the Polish translation of en.js.
// Same keys, % blocks and {placeholders} as en.js; subject tags in [BRACKETS] stay English.
export default {
  _: {
    // booking consent (§ 356 Abs. 4 BGB) and the "Verträge hier kündigen" form (§ 312k BGB)
    earlyStart: "Poprosiłeś(-aś) nas o rozpoczęcie usługi przed upływem 14-dniowego terminu na odstąpienie od umowy i potwierdziłeś(-aś), że wiesz, iż prawo odstąpienia wygasa po pełnym wykonaniu usługi. Jeśli odstąpisz wcześniej, zapłacisz odpowiednią kwotę za już wykonaną pracę.",
    termsLine: "Nasz regulamin (AGB): https://shoelabonline.de/agb.html — pouczenie o odstąpieniu: https://shoelabonline.de/widerruf.html",
    cxRef: "Numer referencyjny",
    cxContract: "Umowa",
    cxDetail: "Dane umowy",
    cxKind: "Rodzaj wypowiedzenia",
    cxWhen: "Wypowiedzenie na dzień",
    cxReason: "Powód",
    cxReceived: "Otrzymano",
    cxEnds: "Umowa kończy się",
    cx_plan: "Plan miesięczny (abonament)",
    cx_booking: "Zarezerwowany termin",
    cx_vault: "Konto ShoeLab / Vault",
    cx_other: "Inna umowa",
    cxOrdinary: "Zwykłe wypowiedzenie",
    cxExtra: "Wypowiedzenie nadzwyczajne (z ważnego powodu)",
    cxNext: "Najbliższy możliwy termin",
    cxAuto: "Twój plan miesięczny został wypowiedziany. Pozostaje aktywny do podanej wyżej daty, potem nie pobierzemy już żadnych opłat.",
    cxManual: "Zajmiemy się Twoim wypowiedzeniem i w ciągu dwóch dni roboczych potwierdzimy e-mailem dokładną datę zakończenia umowy.",
    // ShoeLab news (_shared/news.js): the line in the confirmation email, and every news email's footer
    verifyNews: "Prosisz też o newsy ShoeLab. Potwierdzenie adresu e-mail je włącza: napiszemy, gdy pojawią się prawdziwe nowości — na przykład data ponownego otwarcia. Zrezygnować możesz w każdej chwili.",
    newsWhy: "Ta wiadomość trafia do Ciebie, bo ten adres jest zapisany na newsy ShoeLab.", newsUnsub: "Wypisz się",
    // the console's admin tools: the reasons we give (DSA Art. 17), reports (Art. 16)
    rs_counterfeit: 'Podrobione lub nieoryginalne przedmioty', rs_misleading: 'Ogłoszenie wprowadzające w błąd: przedmiot jest niezgodny z opisem',
    rs_nonpayment: 'Brak zapłaty za wygrane lub kupione przedmioty', rs_nonshipment: 'Brak wysyłki sprzedanych przedmiotów',
    rs_fraud: 'Oszustwo lub próba wprowadzenia w błąd innych użytkowników', rs_offplatform: 'Namawianie do płatności lub transakcji poza Vault',
    rs_abuse: 'Obraźliwe lub groźne zachowanie', rs_prohibited: 'Przedmiot, którego nie wolno sprzedawać w Vault',
    rs_multiple: 'Kilka kont lub obchodzenie wcześniejszego ograniczenia', rs_terms: 'Inne naruszenie regulaminu Vault',
    rs_request: 'Na Twoją prośbę', rs_other: 'Inny powód (zob. niżej)',
    rsWhy: 'Powód', admScope: 'Ograniczono', admUntil: 'Do', untilNotice: 'odwołania',
    scopeSell: 'sprzedaż (nowe ogłoszenia, ponowne wystawianie i przyjmowanie propozycji cenowych)', scopeBuy: 'zakupy (licytowanie, Kup teraz i propozycje cenowe)', scopeBoth: 'zakupy i sprzedaż',
    admTermsRef: 'Ta decyzja opiera się na punktach 12 i 13 regulaminu ShoeLab Vault: https://shoelabonline.de/vault-terms.html#en-13',
    admAppeal: 'Jeśli się nie zgadzasz, odpowiedz na tę wiadomość w ciągu sześciu miesięcy i napisz nam dlaczego. Osoba z naszego zespołu, która nie brała udziału w tej decyzji, rozpatrzy ją ponownie i Ci odpowie. Nie ma to wpływu na Twoje prawo do drogi sądowej.',
    admOpenOrders: 'Rozpoczęte już zamówienia trzeba dokończyć: nadal możesz się zalogować, aby je opłacić, wysłać lub potwierdzić.',
    admOpenOrdersBan: 'W sprawie zamówień, które są jeszcze otwarte, skontaktujemy się z Tobą osobno.',
    liftRestrict: 'znów możesz kupować i sprzedawać w Vault bez ograniczeń', liftHide: 'Twoje ogłoszenia znów są widoczne w Vault',
    liftAccount: 'Twoje konto znów jest w pełni aktywne', liftListing: 'Twoje ogłoszenie {title} znów jest widoczne w Vault',
    delByRequest: 'Zgodnie z Twoją prośbą usunęliśmy Twoje konto ShoeLab.', delByUs: 'Usunęliśmy Twoje konto ShoeLab.',
    refundFull: 'pełny zwrot pieniędzy', refundPart: 'częściowy zwrot pieniędzy',
    refundStripe: 'Pieniądze wrócą na kartę lub konto użyte do płatności. W zależności od banku pojawią się w ciągu 5–10 dni roboczych.',
    refundBank: 'Odeślemy je przelewem bankowym i skontaktujemy się z Tobą w ciągu jednego dnia roboczego.',
    refundCut: 'Potrąciliśmy {cutAmount} z Twojej wypłaty za to zamówienie.',
    cancelRefundStripe: 'Twoja płatność w wysokości {refundAmount} wróci na kartę lub konto użyte do płatności (5–10 dni roboczych, w zależności od banku).',
    cancelRefundBank: 'Zwrócimy Twoją płatność w wysokości {refundAmount} przelewem bankowym i skontaktujemy się z Tobą w ciągu jednego dnia roboczego.',
    admRelist: 'Twoje ogłoszenie się zakończyło: jednym kliknięciem możesz ponownie wystawić parę w zakładce Mój Vault.',
    rp_counterfeit: 'Podróbka', rp_misleading: 'Niezgodne z opisem lub wprowadzające w błąd', rp_prohibited: 'Niedozwolone w Vault',
    rp_offplatform: 'Prosi o płatność poza Vault', rp_fraud: 'Oszustwo lub wyłudzenie', rp_abuse: 'Obraźliwe zachowanie', rp_other: 'Coś innego',
    rpListing: 'Ogłoszenie', rpMember: 'Użytkownik', rpWhat: 'Zgłoszono', rpWhy: 'Powód',
    rpActioned: 'Stwierdziliśmy naruszenie naszego regulaminu i podjęliśmy działania. Ze względu na ochronę prywatności wszystkich stron nie możemy napisać, co dokładnie zrobiliśmy.',
    rpDismissed: 'Dokładnie to sprawdziliśmy i nie stwierdziliśmy naruszenia naszego regulaminu ani prawa, więc na razie nie podejmujemy działań.',
    // a listing just went live
    itemNo: 'Numer przedmiotu',
    startPrice: 'Cena wywoławcza',
    endsAt: 'Koniec aukcji',
    payoutEst: 'Otrzymasz przy sprzedaży za tę cenę',
    liveNoMorePhotos: 'Nie musisz już wysyłać dodatkowych zdjęć, o które prosiliśmy wcześniej — Twoja para została zatwierdzona.',
    liveNextFixed: 'Co dalej: kupujący mogą kupić parę od razu. Gdy się sprzeda, od razu do Ciebie napiszemy; wysyłasz ją w ciągu trzech dni roboczych, a pieniądze dostajesz, gdy kupujący ją otrzyma.',
    liveNextOffers: 'Co dalej: kupujący mogą kupić parę od razu albo złożyć Ci ofertę, którą przyjmiesz, odrzucisz lub odpowiesz kontrofertą w My Vault. Gdy się sprzeda, od razu do Ciebie napiszemy; wysyłasz ją w ciągu trzech dni roboczych, a pieniądze dostajesz, gdy kupujący ją otrzyma.',
    liveNextAuction: 'Co dalej: aukcja trwa do {ends}. Napiszemy do Ciebie, gdy tylko zakończy się ze zwycięzcą; wysyłasz parę w ciągu trzech dni roboczych, a pieniądze dostajesz, gdy kupujący ją otrzyma.',
    liveShare: 'Wskazówka: udostępnij link do ogłoszenia na Instagramie albo wyślij go znajomym — udostępniane pary sprzedają się szybciej.',
    // reviews and the satisfaction survey
    t_studio: 'Czyszczenie w studiu', t_vault_buy: 'Zakup w Vault', t_vault_sell: 'Sprzedaż w Vault', t_legit: 'Legit Check', t_shop: 'Sklep', t_other: 'Coś innego',
    it_studio: 'Studio', it_vault: 'Vault', it_legit: 'Legit Check', it_shop: 'Sklep', it_website: 'Strona internetowa', it_other: 'Coś innego',
    topic: 'Temat', rated: 'Ocena', nps: 'Chęć polecenia', verifiedRow: 'Zweryfikowana', publicRow: 'Do publikacji', photosRow: 'Zdjęcia', privateNote: 'Prywatna notatka', yes: 'tak', no: 'nie',
    // the Legit Check, and the cleaning a buyer adds to a Lab Verified order
    mode: 'Cel kontroli', modeBuy: 'Zakup', modeSell: 'Sprzedaż (certyfikat)', platform: 'Platforma', asked: 'Cena w ogłoszeniu', customer: 'Klient',
    cleaning: 'Czyszczenie przed wysyłką', addon_refresh: 'The ShoeLab Refresh', addon_revival: 'The ShoeLab Revival',
    legitTipBuy: 'Wskazówka: w Moim Vault znajdziesz gotową wiadomość do sprzedawcy, która prosi o wszystko naraz.',
    lr_authentic: 'Wynik: oryginał. Nasz specjalista nie znalazł niczego, co przeczyłoby oryginalności pary.',
    lr_not_authentic: 'Wynik: to nie oryginał. Nasz specjalista znalazł szczegóły, które nie zgadzają się z oryginalną parą.',
    lr_inconclusive: 'Na podstawie zdjęć, które mamy, nie udało się nam dojść do pewnego wyniku.',
    lrCert: 'Twój certyfikat czeka w Moim Vault: dodaj jego grafikę lub link do ogłoszenia, aby kupujący mogli go sprawdzić.',
    lrBuyOk: 'Na podstawie zdjęć nic nie przemawia przeciwko zakupowi. Gdy para dotrze, porównaj ją z tymi zdjęciami.',
    lrBuyNo: 'Odradzamy zakup tej pary. Jeśli płatność już poszła, skorzystaj z ochrony kupujących w aplikacji, w której dokonano zakupu.',
    lrSellNo: 'Nie możemy wystawić certyfikatu dla tej pary.',
    lrRefund: 'Zwróciliśmy Twoją płatność.',
    lrRefundManual: 'Zwrócimy Twoją płatność w ciągu kilku dni roboczych.',
    // the Lab Check (authenticity check) in studio emails
    verdict: 'Wynik', confidence: 'Pewność', vd_authentic: 'Oryginał', vd_likely_authentic: 'Prawdopodobnie oryginał', vd_inconclusive: 'Niejednoznaczne', vd_likely_counterfeit: 'Prawdopodobnie podróbka', vd_counterfeit: 'Podróbka',
    hi: 'Cześć, {name}!', hiAll: 'Dzień dobry!',
    signoff: 'Do zobaczenia!\nShoeLab', team: 'Zespół ShoeLab', vaultTeam: 'Zespół ShoeLab Vault',
    readIn: 'Przeczytaj tę wiadomość w innym języku:',
    footer: 'ShoeLab · Studio pielęgnacji sneakersów · Brema',
    footerVault: 'ShoeLab Vault · odsprzedaż sneakersów z weryfikacją · ShoeLab, Brema',
    replyHint: 'Masz pytania? Po prostu odpowiedz na tę wiadomość.',
    instagram: 'Możesz też napisać do nas na Instagramie: https://ig.me/m/shoelab.brmn.',
    dropoffTitle: 'Gdzie przynieść buty:', dropoffLater: 'Dokładny adres, pod który przyniesiesz buty, wyślemy Ci e-mailem przed wizytą.',
    // table labels
    ref: 'Numer referencyjny', when: 'Termin', service: 'Usługa', plan: 'Plan', amount: 'Kwota', toPay: 'Do zapłaty w studiu', paid: 'Zapłacono',
    item: 'Cena pary', auth: 'Opłata za weryfikację', ship: 'Wysyłka', total: 'Razem', commission: 'Prowizja ShoeLab',
    postage: 'Zwrot kosztów wysyłki', payout: 'Wypłata', order: 'Zamówienie', tracking: 'Numer przesyłki', size: 'Rozmiar', price: 'Cena',
    tier: 'Weryfikacja', format: 'Rodzaj sprzedaży', seller: 'Sprzedający', buyer: 'Kupujący', email: 'E-mail', phone: 'Telefon',
    name: 'Imię i nazwisko', notes: 'Uwagi', language: 'Język', payment: 'Płatność', status: 'Status', category: 'Temat',
    oneTime: 'Jednorazowo', monthly: 'Abonament miesięczny', atStudio: 'W studiu — na razie nic nie pobrano', online: 'Online przez Stripe',
    whenAt: '{date}, godz. {time}',
    // shared sentences and words
    tierLab: 'Lab Verified', tierPhoto: 'Photo Verified', auction: 'Licytacja', fixed: 'Kup teraz',
    nextPhotoCheck: 'Specjalista ShoeLab sprawdza teraz autentyczność pary na podstawie Twoich zdjęć. Jeśli wszystko się zgadza, ogłoszenie zostanie opublikowane z odznaką Photo Verified.',
    nextLabCheck: 'Szybko przejrzymy ogłoszenie i je opublikujemy. Gdy para się sprzeda, wyślesz ją do naszego laboratorium, gdzie specjalista ręcznie sprawdzi jej autentyczność, zanim trafi do kupującego.',
    liveLab: 'Każdy kupujący widzi, że przed wysyłką para przejdzie ręczną kontrolę w naszym laboratorium.',
    livePhoto: 'Nasi specjaliści sprawdzili Twoje zdjęcia, dlatego ogłoszenie ma odznakę Photo Verified.',
    paidNextLab: 'Sprzedający wyśle teraz parę do naszego laboratorium. Specjalista sprawdzi jej autentyczność, zanim trafi ona do Ciebie.',
    paidNextPhoto: 'Sprzedający wyśle teraz parę bezpośrednio do Ciebie. Numer przesyłki dostaniesz e-mailem.',
    shipLab: 'Wyślij parę do ShoeLab na weryfikację — nie do kupującego. Włóż do pudełka kartkę z dopiskiem „zamówienie nr {order}”, a potem wpisz numer przesyłki w zakładce Mój Vault.',
    shipPhoto: 'Wyślij parę bezpośrednio do kupującego, a potem wpisz numer przesyłki w zakładce Mój Vault. Adres kupującego:',
    labAddressLater: 'Adres laboratorium ShoeLab wyślemy Ci e-mailem w ciągu jednego dnia roboczego.',
    // how an order came to count as delivered (studio payout emails)
    howBuyer: 'kupujący potwierdził dostawę', howAuto: 'automatycznie, 14 dni po wysyłce',
    howReleased: 'zgłoszenie problemu zamknięte na korzyść sprzedającego', howRetry: 'ponowiono wypłatę',
    payoutAfterLab: 'Otrzymasz {payout}, gdy para przejdzie kontrolę w naszym laboratorium i dotrze do kupującego.',
    payoutAfterDelivery: 'Otrzymasz {payout}, gdy para dotrze do kupującego.',
    ratePos: 'pozytywna', rateNeu: 'neutralna', rateNeg: 'negatywna',
    catOrder: 'Problem z zamówieniem', catPayment: 'Płatność lub wypłata', catAccount: 'Konto', catAuth: 'Weryfikacja', catTech: 'Problem techniczny', catOther: 'Inne',
    statusOpen: 'Otwarte', statusAnswered: 'Z odpowiedzią',
  },

  /* ── bookings ─────────────────────────────────────────────────────── */
  bookingReserved: {
    s: 'Zarezerwowano Twój termin w ShoeLab — {ref}',
    b: ['Cześć, {name}!', 'Twój termin w ShoeLab jest zarezerwowany.', '%rows', '%dropoff',
      'Chcesz coś zmienić? Po prostu odpowiedz na tę wiadomość albo napisz do nas na Instagramie: https://ig.me/m/shoelab.brmn.', '{consent}', '{termsLine}', '{signoff}'],
  },
  bookingRequested: {
    s: 'Twoja prośba o rezerwację w ShoeLab — {ref}',
    b: ['Cześć, {name}!', 'Dziękujemy za rezerwację w ShoeLab. Otrzymaliśmy Twoją prośbę:', '%rows',
      'Gdy płatność zostanie zaksięgowana, dostaniesz osobne potwierdzenie. Jeśli strona płatności zamknęła się, zanim udało Ci się zapłacić, odpowiedz na tę wiadomość — i tak zatrzymamy dla Ciebie ten termin.',
      '{consent}', '{termsLine}', '{signoff}'],
  },
  bookingPaid: {
    s: 'Płatność potwierdzona — Twoja wizyta w ShoeLab {ref}',
    b: ['Cześć, {name}!', 'Otrzymaliśmy Twoją płatność, a wizyta jest potwierdzona.', '%rows', '%dropoff',
      'Większość zabiegów kończymy w ciągu 48 godzin.', 'Masz pytania? Odpowiedz na tę wiadomość albo napisz do nas na Instagramie: https://ig.me/m/shoelab.brmn.', '{signoff}'],
  },

  /* ── account ──────────────────────────────────────────────────────── */
  verifyEmail: {
    s: 'Potwierdź swój adres e-mail',
    b: ['Cześć, {name}!', 'Witamy w ShoeLab! Potwierdź, że to Twój adres e-mail — dzięki temu Twoje konto jest bezpieczne, a Ty możesz licytować, kupować i sprzedawać w ShoeLab Vault.', '{newsLine}',
      'Link jest ważny przez 7 dni.', 'Jeśli konto nie zostało założone przez Ciebie, możesz zignorować tę wiadomość.'],
    c: 'Potwierdź adres e-mail',
  },
  passwordReset: {
    s: 'Zresetuj hasło do konta ShoeLab',
    b: ['Cześć, {name}!', 'Otrzymaliśmy prośbę o zresetowanie hasła do Twojego konta ShoeLab. Użyj przycisku w ciągu godziny, aby ustawić nowe hasło.',
      'Jeśli ta prośba nie pochodzi od Ciebie, możesz spokojnie zignorować tę wiadomość.'],
    c: 'Ustaw nowe hasło',
  },

  /* ── Vault: listings ──────────────────────────────────────────────── */
  listingSubmitted: {
    s: 'Sprawdzamy Twoje ogłoszenie',
    b: ['Cześć, {name}!', 'Dziękujemy za wystawienie pary {title} (EU {size}).', '{next}', 'Zwykle trwa to krócej niż jeden dzień roboczy.'],
    c: 'Zobacz ogłoszenie',
  },
  listingLive: {
    s: 'Gratulacje — Twoja para {title} jest już w sprzedaży',
    b: ['Cześć, {name}!', 'Gratulacje! Twoja para {title} przeszła naszą weryfikację i jest już w sprzedaży w ShoeLab Vault.', '{note}', '%rows', '{asked}', '{next}', '{share}'],
    c: 'Zobacz ogłoszenie',
  },
  listingNeedsMore: {
    s: 'Jeszcze kilka zdjęć do weryfikacji: {title}',
    b: ['Cześć, {name}!', 'Zanim specjalista zatwierdzi Twoje ogłoszenie, nasza kontrola autentyczności potrzebuje jeszcze trochę więcej:', '%message', 'Dodaj to w Moim Vault — zajmie to minutę. Gdy tylko to dotrze, sprawdzimy ponownie.'],
    c: 'Dodaj w Moim Vault',
  },
  listingRejected: {
    s: 'Nie mogliśmy zatwierdzić Twojego ogłoszenia: {title}',
    b: ['Cześć, {name}!', 'Niestety, nie możemy zatwierdzić tego ogłoszenia. Uwagi naszego specjalisty:', '%message', 'Gdy poprawisz to, co wskazaliśmy, możesz śmiało wystawić parę ponownie.'],
    c: 'Wystaw parę',
  },
  auctionNoBids: {
    s: 'Twoja licytacja zakończyła się bez ofert',
    b: ['Cześć, {name}!', 'Nikt nie złożył oferty na Twoją parę {title}. Możesz wystawić ją ponownie jednym kliknięciem — z niższą ceną wywoławczą albo z opcją Kup teraz. Twoje zdjęcia zostają zachowane.'],
    c: 'Wystaw ponownie',
  },

  /* ── Vault: bids and offers ───────────────────────────────────────── */
  outbid: {
    s: 'Twoja oferta na {title} została przebita',
    b: ['Cześć, {name}!', 'Ktoś złożył wyższą ofertę na {title}. Aktualna cena to {price}.', 'Podbij ofertę, zanim licytacja się zakończy.'],
    c: 'Podbij ofertę',
  },
  offerReceived: {
    s: 'Nowa propozycja: {amount} za {title}',
    b: ['Cześć, {name}!', 'Ktoś proponuje {amount} za Twoją parę {title} (cena w ogłoszeniu: {price}).', '%message', 'Masz 48 godzin, aby przyjąć propozycję, odrzucić ją albo złożyć kontrofertę.'],
    c: 'Odpowiedz na propozycję',
  },
  offerDeclined: {
    s: 'Twoja propozycja została odrzucona',
    b: ['Cześć, {name}!', 'Twoja propozycja {amount} za {title} została odrzucona. Nadal możesz kupić parę za cenę z ogłoszenia albo zaproponować nową cenę.'],
    c: 'Zobacz parę',
  },
  counterOffer: {
    s: 'Kontroferta: {amount} za {title}',
    b: ['Cześć, {name}!', 'Sprzedający odpowiedział na Twoją propozycję {offer} za {title} kontrofertą: {amount}.', 'Masz 48 godzin, aby ją przyjąć lub odrzucić.'],
    c: 'Odpowiedz na kontrofertę',
  },

  /* ── Vault: the sale ──────────────────────────────────────────────── */
  boughtNow: {
    s: 'Twój zakup: {title}',
    b: ['Cześć, {name}!', 'Dziękujemy za zakup: {title} (EU {size}).', '%rows', 'Dokończ płatność w ciągu 72 godzin, aby zapewnić sobie tę parę.'],
    c: 'Zapłać teraz',
  },
  wonAuction: {
    s: 'Wygrana licytacja: {title}',
    b: ['Cześć, {name}!', 'Gratulacje — wygrywasz licytację {title} (EU {size})!', '%rows', 'Dokończ płatność w ciągu 72 godzin, aby zapewnić sobie tę parę.'],
    c: 'Zapłać teraz',
  },
  offerAccepted: {
    s: 'Twoja propozycja została przyjęta: {title}',
    b: ['Cześć, {name}!', 'Sprzedający przyjął Twoją propozycję za {title} (EU {size}).', '%rows', 'Dokończ płatność w ciągu 72 godzin, aby zapewnić sobie tę parę.'],
    c: 'Zapłać teraz',
  },
  sold: {
    s: 'Sprzedano: {title}',
    b: ['Cześć, {name}!', 'Twoja para {title} sprzedała się za {price}.', '{payoutLine}', 'Gdy tylko kupujący zapłaci, wyślemy Ci e-mailem instrukcje wysyłki. Na razie niczego nie nadawaj.'],
  },
  paymentManual: {
    s: 'Płatność za {title}',
    b: ['Cześć, {name}!', 'Dziękujemy! W ciągu jednego dnia roboczego wyślemy Ci e-mailem dane do płatności na kwotę {amount}. Do tego czasu para pozostaje zarezerwowana dla Ciebie.'],
  },
  paidShip: {
    s: 'Opłacone — wyślij parę {title}',
    b: ['Cześć, {name}!', 'Kupujący zapłacił za {title} (zamówienie nr {order}).', '{howToShip}', '%address', 'Prosimy o wysyłkę w ciągu trzech dni roboczych.'],
    c: 'Wpisz numer przesyłki',
  },
  paymentReceived: {
    s: 'Otrzymaliśmy płatność za {title}',
    b: ['Cześć, {name}!', 'Dziękujemy — otrzymaliśmy Twoją płatność w wysokości {amount} za {title}.', '{next}'],
    c: 'Śledź zamówienie',
  },
  shippedToBuyer: {
    s: 'Twoja para {title} jest w drodze',
    b: ['Cześć, {name}!', 'Sprzedający nadał Twoją parę.', '%rows', 'Gdy paczka dotrze, sprawdź parę i potwierdź odbiór — a jeśli coś jest nie tak, zgłoś problem, zanim potwierdzisz.'],
    c: 'Potwierdź odbiór',
  },
  unpaidCancelled: {
    s: 'Sprzedaż anulowana — kupujący nie zapłacił',
    b: ['Cześć, {name}!', 'Kupujący nie zapłacił w ciągu 72 godzin, więc zamówienie nr {order} ({title}) zostało anulowane. Możesz wystawić parę ponownie jednym kliknięciem.'],
    c: 'Wystaw ponownie',
  },

  /* ── Vault: delivery, payouts and refunds ─────────────────────────── */
  delivered: {
    s: 'Doręczono — przygotowujemy Twoją wypłatę',
    b: ['Cześć, {name}!', 'Kupujący potwierdził odbiór zamówienia nr {order} ({title}). Przygotowujemy Twoją wypłatę w wysokości {payout}.'],
  },
  deliveredAuto: {
    s: 'Zamówienie nr {order} uznane za doręczone',
    b: ['Cześć, {name}!', 'Zamówienie nr {order} ({title}) uznajemy za doręczone: od wysyłki minęły dwa tygodnie, a nikt nie zgłosił problemu. Przygotowujemy Twoją wypłatę w wysokości {payout}.'],
  },
  payoutSent: {
    s: 'Twoja wypłata w wysokości {payout} jest w drodze',
    b: ['Cześć, {name}!', 'Przelaliśmy {payout} za zamówienie nr {order} ({title}) na Twoje konto Stripe. Stripe przekaże te pieniądze na Twoje konto bankowe zgodnie z Twoim zwykłym harmonogramem wypłat — zazwyczaj w ciągu kilku dni roboczych.'],
    c: 'Zobacz swoje wypłaty',
  },
  payoutSetupNeeded: {
    s: 'Skonfiguruj wypłaty, aby otrzymać {payout}',
    b: ['Cześć, {name}!', 'Zamówienie nr {order} ({title}) zostało zrealizowane i czeka na Ciebie {payout}. Aby otrzymać te pieniądze, dokończ konfigurację wypłat u naszego partnera płatniczego Stripe — zajmie to około 3 minut.'],
    c: 'Skonfiguruj wypłaty',
  },
  refundIssued: {
    s: 'Zwrot pieniędzy za zamówienie nr {order}',
    b: ['Cześć, {name}!', 'Zwróciliśmy {amount} za zamówienie nr {order} ({title}) na Twoją pierwotną metodę płatności. W zależności od banku pieniądze pojawią się na koncie w ciągu 5–10 dni roboczych.', '%message'],
  },
  refundManual: {
    s: 'Zwrot pieniędzy za zamówienie nr {order}',
    b: ['Cześć, {name}!', 'Zwracamy Ci całą kwotę {amount} za zamówienie nr {order} ({title}). W ciągu jednego dnia roboczego skontaktujemy się z Tobą w sprawie przelewu.', '%message'],
  },
  refundedSeller: {
    s: 'Zwrot pieniędzy dla kupującego — zamówienie nr {order}',
    b: ['Cześć, {name}!', 'Po rozpatrzeniu zgłoszenia kupującego zwróciliśmy pieniądze za zamówienie nr {order} ({title}). Nasze ustalenia:', '%message', 'Skontaktujemy się z Tobą w sprawie odesłania pary.'],
  },

  /* ── Vault: problems and feedback ─────────────────────────────────── */
  problemReceived: {
    s: 'Otrzymaliśmy Twoje zgłoszenie dotyczące zamówienia nr {order}',
    b: ['Cześć, {name}!', 'Dziękujemy za informację. Dopóki specjalista ShoeLab wyjaśnia sprawę, sprzedający nie otrzyma pieniędzy. Odezwiemy się w ciągu jednego dnia roboczego.', 'Twoje zgłoszenie:', '%message'],
  },
  problemSeller: {
    s: 'Kupujący zgłosił problem z zamówieniem nr {order}',
    b: ['Cześć, {name}!', 'Kupujący zgłosił problem z dostawą pary {title}. Twoja wypłata jest wstrzymana, dopóki specjalista ShoeLab nie wyjaśni sprawy. Wkrótce się z Tobą skontaktujemy.'],
  },
  disputeReleased: {
    s: 'Sprawa wyjaśniona — wypłata uruchomiona',
    b: ['Cześć, {name}!', 'Nasz specjalista zamknął zgłoszenie dotyczące zamówienia nr {order}. Uruchamiamy Twoją wypłatę w wysokości {payout}.', '%message'],
  },
  disputeClosed: {
    s: 'Twoje zgłoszenie dotyczące zamówienia nr {order} zostało zamknięte',
    b: ['Cześć, {name}!', 'Nasz specjalista rozpatrzył Twoje zgłoszenie i je zamknął.', '%message', 'Masz pytania? Po prostu odpowiedz na tę wiadomość.'],
  },
  feedbackNew: {
    s: 'Nowa ocena: {rating}',
    b: ['Cześć, {name}!', 'Kupujący wystawił ocenę za zamówienie nr {order}: {rating}.', '%message'],
  },

  /* ── Vault: the lab ───────────────────────────────────────────────── */
  labArrived: {
    s: 'Para {title} dotarła do laboratorium',
    b: ['Cześć, {name}!', 'Twoja para jest już u naszych specjalistów. Damy Ci znać o wyniku.'],
  },
  labPassedBuyer: {
    s: 'Autentyczność potwierdzona: {title}',
    b: ['Cześć, {name}!', 'Dobra wiadomość — Twoja para przeszła weryfikację w naszym laboratorium. Teraz wysyłamy ją do Ciebie.', '%message'],
  },
  labPassedSeller: {
    s: 'Autentyczność potwierdzona: {title}',
    b: ['Cześć, {name}!', 'Twoja para przeszła weryfikację. Wypłatę w wysokości {payout} otrzymasz, gdy para dotrze do kupującego.'],
  },
  labFailedBuyer: {
    s: 'Para z zamówienia nr {order} nie przeszła weryfikacji',
    b: ['Cześć, {name}!', 'Nasi specjaliści nie mogli potwierdzić autentyczności tej pary, dlatego nie zostanie ona do Ciebie wysłana. Twoja płatność w wysokości {amount} zostanie zwrócona w całości.'],
  },
  labFailedSeller: {
    s: 'Para {title} nie przeszła weryfikacji',
    b: ['Cześć, {name}!', 'Nasi specjaliści nie mogli potwierdzić autentyczności pary. Ich ustalenia:', '%message', 'Skontaktujemy się z Tobą w sprawie odesłania pary.'],
  },
  labShipped: {
    s: 'Para zweryfikowana i już w drodze: {title}',
    b: ['Cześć, {name}!', 'Twoja para Lab Verified jest już w drodze.', '%rows', 'Gdy dotrze, potwierdź odbiór — a jeśli coś jest nie tak, zgłoś problem, zanim potwierdzisz.'],
    c: 'Potwierdź odbiór',
  },

  /* ── support ──────────────────────────────────────────────────────── */
  supportReceived: {
    s: 'Otrzymaliśmy Twoją wiadomość (zgłoszenie nr {ticket})',
    b: ['Cześć, {name}!', 'Dziękujemy za kontakt. Specjalista ShoeLab odpowie w ciągu jednego dnia roboczego — zwykle dużo szybciej. Jeśli chcesz coś dodać, po prostu odpowiedz na tę wiadomość.', 'Twoja wiadomość:', '%message'],
  },
  supportReply: {
    s: 'Re: Twoje zgłoszenie nr {ticket} w ShoeLab',
    b: ['Cześć, {name}!', '%message', 'Jeśli masz więcej pytań, po prostu odpowiedz na tę wiadomość.', '{team}'],
  },

  /* ── to the studio (written in the studio's language) ─────────────── */
  sBookingNew: {
    s: '{tag} {customer} — {when} — {service}',
    b: ['Nowa rezerwacja {ref}.', '%rows', '%message', 'Odpowiedz na tę wiadomość, aby skontaktować się bezpośrednio z klientem.'],
  },
  sBookingPaid: {
    s: '[PAID] {customer} — {when} — {amount}',
    b: ['Otrzymaliśmy płatność za rezerwację {ref}. Wizyta jest potwierdzona.', '%rows', 'Odpowiedz na tę wiadomość, aby skontaktować się z klientem.'],
  },
  sContact: {
    s: 'Formularz kontaktowy — {customer}',
    b: ['Nowa wiadomość z formularza kontaktowego:', '%rows', '%message'],
  },
  sReview: {
    s: 'Nowa opinia czeka na zatwierdzenie — {customer} ({rating}★)',
    b: ['{customer} — nowa opinia z oceną {rating}★:', '%message'],
  },
  sCheckFlag: {
    s: '[VAULT] Lab Check oznaczył ogłoszenie: {title}',
    b: ['Lab Check znalazł szczegóły, które nie pasują do oryginalnej pary. Przyjrzyj się dokładnie, zanim zdecydujesz.', '%rows', '%message'],
    c: 'Otwórz konsolę labu',
  },
  sListingReview: {
    s: '[VAULT] Nowe ogłoszenie do sprawdzenia: {title}',
    b: ['Nowe ogłoszenie czeka na sprawdzenie.', '%rows'],
    c: 'Otwórz panel laboratorium',
  },
  sSale: {
    s: '[VAULT] Sprzedaż nr {order}: {title} za {price}',
    b: ['Para została sprzedana. Kupujący ma teraz 72 godziny na zapłatę.', '%rows'],
  },
  sPaymentNeeded: {
    s: '[VAULT] Potrzebne dane do płatności: zamówienie nr {order}',
    b: ['Płatności kartą nie są włączone, więc wyślij, proszę, na adres {buyerEmail} dane do płatności na kwotę {amount} ({title}). Gdy pieniądze wpłyną, oznacz zamówienie w panelu laboratorium jako opłacone.'],
    c: 'Otwórz panel laboratorium',
  },
  sIncoming: {
    s: '[VAULT] Przesyłka do laboratorium: zamówienie nr {order}',
    b: ['Para Lab Verified jest w drodze do laboratorium.', '%rows'],
    c: 'Otwórz panel laboratorium',
  },
  sProblem: {
    s: '[VAULT] PROBLEM z zamówieniem nr {order}: {title}',
    b: ['Kupujący zgłosił problem. Wypłata jest wstrzymana, dopóki jej nie uruchomisz albo nie zwrócisz pieniędzy kupującemu.', '%rows', 'Kupujący pisze:', '%message'],
    c: 'Otwórz panel laboratorium',
  },
  sLabAddress: {
    s: '[VAULT] Wyślij adres laboratorium: zamówienie nr {order}',
    b: ['Zamówienie nr {order} ({title}) jest opłacone i sprzedający musi wysłać parę do laboratorium. Zmienna DROPOFF_ADDRESS nie jest ustawiona, więc sprzedający dostał informację, że adres przyjdzie e-mailem. Prześlij mu go, proszę.', '%rows'],
  },
  sPayoutDue: {
    s: '[VAULT] DO WYPŁATY: zamówienie nr {order} — {payout}',
    b: ['Zamówienie nr {order} ({title}) jest doręczone ({how}). Wypłać, proszę, pieniądze sprzedającemu przelewem bankowym.', '%rows'],
  },
  sPayoutFailed: {
    s: '[VAULT] Wypłata nieudana: zamówienie nr {order}',
    b: ['Stripe nie mógł wysłać wypłaty za zamówienie nr {order} ({title}). Możesz ją ponowić w panelu laboratorium.', '%message'],
    c: 'Otwórz panel laboratorium',
  },
  sRefund: {
    s: '[VAULT] ZWROT: zamówienie nr {order}',
    b: ['Zwróć, proszę, ręcznie {amount} kupującemu ({buyerEmail}) — to zamówienie nie zostało opłacone przez Stripe.', '%message'],
  },
  sRefunded: {
    s: '[VAULT] Zwrócono pieniądze: zamówienie nr {order} — {amount}',
    b: ['Stripe zwrócił {amount} kupującemu z zamówienia nr {order} ({title}). W razie potrzeby zorganizuj zwrot pary.', '%message'],
  },
  sRefundFailed: {
    s: '[VAULT] Zwrot nieudany: zamówienie nr {order}',
    b: ['Stripe nie mógł zwrócić {amount} za zamówienie nr {order} ({title}). Zwróć, proszę, pieniądze w panelu Stripe.', '%message'],
  },
  sSupport: {
    s: '[VAULT] Zgłoszenie nr {ticket}: {topic}',
    b: ['{customer} potrzebuje pomocy specjalisty.', '%rows', 'Podsumowanie:', '%message', '%transcript', 'Odpowiedz na tę wiadomość albo w panelu laboratorium.'],
    c: 'Otwórz panel laboratorium',
  },
  // ── the Legit Check ──
  legitPayManual: {
    s: 'Płatność za Twój Legit Check: {title}',
    b: ['Cześć, {name}!', 'Dziękujemy za zlecenie Legit Check. W ciągu jednego dnia roboczego wyślemy Ci e-mailem dane do płatności na kwotę {amount}; kontrola zacznie się, gdy tylko wpłynie płatność.'],
  },
  legitPaid: {
    s: 'Sprawdzamy Twoją parę: {title}',
    b: ['Cześć, {name}!', 'Dziękujemy — Twój Legit Check {ref} się rozpoczął. Nasza kontrola autentyczności właśnie sprawdza Twoje zdjęcia, a specjalista ShoeLab da Ci odpowiedź, zwykle w ciągu 24 godzin.', 'Jeśli będziemy potrzebować kolejnego zdjęcia, napiszemy do Ciebie.'],
    c: 'Otwórz Mój Vault',
  },
  legitNeedsMore: {
    s: 'Jeszcze kilka zdjęć do Legit Check: {title}',
    b: ['Cześć, {name}!', 'Aby dać Ci pewną odpowiedź, nasza kontrola autentyczności potrzebuje jeszcze trochę więcej:', '%message', '{tip}', 'Dodaj to w Moim Vault. Gdy tylko to dotrze, sprawdzimy ponownie.'],
    c: 'Dodaj w Moim Vault',
  },
  legitResult: {
    s: 'Wynik Twojego Legit Check: {title}',
    b: ['Cześć, {name}!', 'Twój Legit Check {ref} jest zakończony.', '{verdictLine}', '%message', '{next}'],
    c: 'Zobacz wynik',
  },
  sLegitNew: {
    s: '[VAULT] Legit Check {ref}: {title}',
    b: ['Opłacono Legit Check. Najpierw sprawdza go Lab Check, potem zgłoszenie czeka na Twoją odpowiedź w panelu laboratorium.', '%rows'],
    c: 'Otwórz panel laboratorium',
  },
  sLegitPayment: {
    s: '[VAULT] Potrzebne dane do płatności: Legit Check {ref}',
    b: ['Płatności kartą nie są włączone, więc wyślij, proszę, na adres {email} dane do płatności na kwotę {amount} ({title}). Gdy pieniądze wpłyną, oznacz kontrolę w panelu laboratorium (Legit Check) jako opłaconą; wtedy się zacznie.'],
    c: 'Otwórz panel laboratorium',
  },
  sLegitRefund: {
    s: '[VAULT] Zwrot za Legit Check {ref}',
    b: ['Kontrola nie doprowadziła do wyniku, więc zwróć, proszę, ręcznie {amount} klientowi ({email}, {title}).'],
  },
  // ── reviews and the satisfaction survey ──
  reviewInvite: {
    s: '{service}: jak było?',
    b: ['Cześć, {name}!', 'Dziękujemy za wizytę w ShoeLab. Zgodnie z Twoją prośbą odzywamy się po wizycie: jak oceniasz {service}?', 'To zajmie minutę — a pomoże nam i innym fanom sneakersów w Bremie.'],
    c: 'Oceń swoją wizytę',
  },
  reviewLive: {
    s: 'Twoja opinia jest już opublikowana',
    b: ['Cześć, {name}!', 'Dziękujemy — Twoja opinia jest już na shoelabonline.de i każdy może ją przeczytać.', '%message'],
    c: 'Zobacz swoją opinię',
  },
  reviewReply: {
    s: 'ShoeLab odpowiedział na Twoją opinię',
    b: ['Cześć, {name}!', 'Zespół ShoeLab odpowiedział na Twoją opinię:', '%message'],
    c: 'Zobacz odpowiedź',
  },
  sReviewNew: {
    s: '[REVIEW] {stars} {topic}',
    b: ['Nowa opinia czeka na Ciebie w panelu laboratorium. Opublikuj ją (pozytywną czy negatywną) albo odrzuć — ale tylko z podaniem powodu.', '%rows', '%message'],
    c: 'Otwórz panel laboratorium',
  },
  sIdea: {
    s: '[IDEA] {topic}',
    b: ['Ktoś ma pomysł dla ShoeLab:', '%rows', '%message'],
    c: 'Otwórz panel laboratorium',
  },
  // the console's admin tools (see functions/_shared/admin.js)
  admWarning: {
    s: 'Ostrzeżenie dotyczące Twojego konta ShoeLab',
    b: ['Cześć, {name}!', 'Piszemy w sprawie sposobu korzystania z Twojego konta w ShoeLab Vault. To formalne ostrzeżenie: na razie Twoje konto nie ma żadnych ograniczeń.', '%rows', '%message',
      'Jeśli sytuacja się powtórzy, możemy ograniczyć, zawiesić lub zamknąć Twoje konto.', '{terms}', '{appeal}'],
  },
  admRestricted: {
    s: 'Twoje konto ShoeLab zostało ograniczone',
    b: ['Cześć, {name}!', 'Ograniczyliśmy możliwości Twojego konta w ShoeLab Vault: {scope}.', '%rows', '%message',
      'Wszystko inne działa jak dotąd, a rozpoczęte już zamówienia możesz normalnie dokończyć.', '{terms}', '{appeal}'],
  },
  admHidden: {
    s: 'Twoje ogłoszenia są ukryte w Vault',
    b: ['Cześć, {name}!', 'Ukryliśmy Twoje ogłoszenia w ShoeLab Vault: na razie inni użytkownicy nie mogą ich zobaczyć ani kupić. Ty nadal widzisz je w zakładce Mój Vault.', '%rows', '%message', '{terms}', '{appeal}'],
  },
  admListingHidden: {
    s: 'Twoje ogłoszenie {title} jest ukryte',
    b: ['Cześć, {name}!', 'Ukryliśmy Twoje ogłoszenie {title} w ShoeLab Vault: na razie inni użytkownicy nie mogą go zobaczyć ani kupić.', '%rows', '%message', '{terms}', '{appeal}'],
    c: 'Zobacz swoje ogłoszenie',
  },
  admListingRemoved: {
    s: 'Usunęliśmy Twoje ogłoszenie {title}',
    b: ['Cześć, {name}!', 'Usunęliśmy Twoje ogłoszenie {title} z ShoeLab Vault. Jeśli była to licytacja, zakończyła się bez sprzedaży, a licytujący zostali o tym poinformowani.', '%rows', '%message', '{terms}', '{appeal}'],
  },
  admSuspended: {
    s: 'Twoje konto ShoeLab jest zawieszone',
    b: ['Cześć, {name}!', 'Zawiesiliśmy Twoje konto w ShoeLab Vault do {until}. W tym czasie nie możesz wystawiać, kupować, licytować ani składać propozycji cenowych, a Twoje ogłoszenia są ukryte. Twoje oferty w trwających licytacjach i otwarte propozycje cenowe zostały wycofane.',
      '%rows', '%message', '{open}', '{terms}', '{appeal}'],
  },
  admBanned: {
    s: 'Twoje konto ShoeLab zostało zamknięte',
    b: ['Cześć, {name}!', 'Zamknęliśmy Twoje konto w ShoeLab Vault. Nie możesz się już zalogować, Twoje ogłoszenia zostały usunięte, a Twoje oferty i otwarte propozycje cenowe — wycofane.',
      '%rows', '%message', '{open}', '{terms}', '{appeal}'],
  },
  admLifted: {
    s: 'Dobra wiadomość dotycząca Twojego konta ShoeLab',
    b: ['Cześć, {name}!', 'Dobra wiadomość: {what}.', 'Dziękujemy, że jesteś częścią ShoeLab Vault.'],
    c: 'Zobacz swoje ogłoszenie',
  },
  admMessage: {
    s: 'Wiadomość od zespołu ShoeLab',
    b: ['Cześć, {name}!', '%message', 'Masz pytania? Po prostu odpowiedz na tę wiadomość.'],
  },
  admDeleted: {
    s: 'Twoje konto ShoeLab zostało usunięte',
    b: ['Cześć, {name}!', '{why}', '%message',
      'Twoje dane osobowe zostały usunięte. Dane dotyczące wcześniejszych zamówień przechowujemy tak długo, jak wymaga tego niemieckie prawo podatkowe (do dziesięciu lat), i nie używamy ich do żadnych innych celów.',
      'Jeśli uważasz, że to pomyłka, odpowiedz na tę wiadomość.'],
  },
  admRefund: {
    s: 'Zwrot pieniędzy za zamówienie nr {order}',
    b: ['Cześć, {name}!', 'Zleciliśmy {which} w wysokości {amount} za zamówienie nr {order} ({title}).', '%message', '{how}'],
  },
  admRefundSeller: {
    s: 'Zamówienie nr {order}: kupujący otrzymał zwrot pieniędzy',
    b: ['Cześć, {name}!', 'Zwróciliśmy kupującemu {amount} za zamówienie nr {order} ({title}).', '%message', '{cut}', 'Masz pytania? Po prostu odpowiedz na tę wiadomość.'],
  },
  admOrderCancelled: {
    s: 'Zamówienie nr {order} zostało anulowane',
    b: ['Cześć, {name}!', 'Zespół ShoeLab anulował zamówienie nr {order} ({title}).', '%message', '{refund}', '{relist}'],
    c: 'Otwórz Mój Vault',
  },
  admAuctionEnded: {
    s: 'Licytacja {title} została zakończona',
    b: ['Cześć, {name}!', 'Zespół ShoeLab zakończył licytację {title}, w której była Twoja oferta. Licytacja zakończyła się bez sprzedaży: Twoja oferta jest nieważna i nie musisz nic płacić.',
      'Przepraszamy za kłopot — w Vault czeka na Ciebie wiele innych par.'],
  },
  reportReceived: {
    s: 'Otrzymaliśmy Twoje zgłoszenie nr {report}',
    b: ['Cześć, {name}!', 'Dziękujemy: otrzymaliśmy Twoje zgłoszenie dotyczące „{what}” ({reason}). Ktoś z naszego zespołu sprawdza każde zgłoszenie, zwykle w ciągu dwóch dni roboczych, a naszą decyzję wyślemy Ci e-mailem.',
      'Zgłoszenia są poufne: nie mówimy zgłoszonej osobie, kim jesteś.'],
  },
  reportDecided: {
    s: 'Twoje zgłoszenie nr {report}: nasza decyzja',
    b: ['Cześć, {name}!', 'Sprawdziliśmy Twoje zgłoszenie dotyczące „{what}”.', '{outcome}', '%message', 'Dziękujemy, że pomagasz dbać o bezpieczeństwo Vault.'],
  },
  sReport: {
    s: '[REPORT] {kind}: {what}',
    b: ['Ktoś zgłosił coś w Vault:', '%rows', '%message'],
    c: 'Otwórz panel laboratorium',
  },
  sTest: {
    s: '[TEST] Test poczty ShoeLab',
    b: ['To jest wiadomość testowa z /api/health?testmail=1.', 'Skoro ją czytasz, e-maile ze strony docierają na adres {to}.'],
  },

  /* ── ShoeLab news ─────────────────────────────────────────────────── */
  // the studio's own words ({subject}, {message}) inside the recipient's language
  news: { s: '{subject}', b: ["Cześć, {name}!", '{message}', '{signoff}'], c: "Dowiedz się więcej" },
  newsWelcome: { s: "Newsy ShoeLab są włączone", b: ["Cześć, {name}!", "Dziękujemy! Od teraz dowiesz się jako pierwszy/pierwsza, gdy pojawią się prawdziwe nowości: data ponownego otwarcia, nowe zabiegi i nowości w Vault. Bez spamu, tylko to, co warte wiadomości.", "Zrezygnować możesz w każdej chwili — linkiem na dole każdej wiadomości z newsami albo na swoim koncie.", '{signoff}'], c: "Otwórz moje konto" },
  /* ── "Verträge hier kündigen" (§ 312k BGB) ─────────────────────────── */
  cancelReceived: { s: "Otrzymaliśmy Twoje wypowiedzenie — {ref}", b: ["Cześć, {name}!","Potwierdzamy, że Twoje wypowiedzenie dotarło do nas {at}. Oto, co nam wysłałeś(-aś):","%rows","{outcome}","To nie Ty albo zmieniłeś(-aś) zdanie? Po prostu odpowiedz na tego e-maila.","{signoff}"] },
};
