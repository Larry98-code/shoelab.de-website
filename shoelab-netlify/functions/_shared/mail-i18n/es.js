// ShoeLab emails — Spanish (español), a translation of en.js.
// Same keys, same paragraph order, same {placeholders}; en.js explains the format.
export default {
  _: {
    // booking consent (§ 356 Abs. 4 BGB) and the "Verträge hier kündigen" form (§ 312k BGB)
    earlyStart: "Nos pediste que empezáramos el servicio antes de que terminara el plazo de desistimiento de 14 días y confirmaste que sabes que pierdes el derecho de desistimiento una vez prestado el servicio por completo. Si desistes antes, pagas un importe proporcional por el trabajo ya realizado.",
    termsLine: "Nuestras condiciones generales (AGB): https://shoelabonline.de/agb.html — información sobre el desistimiento: https://shoelabonline.de/widerruf.html",
    cxRef: "Referencia",
    cxContract: "Contrato",
    cxDetail: "Datos del contrato",
    cxKind: "Tipo de baja",
    cxWhen: "Baja con efecto desde",
    cxReason: "Motivo",
    cxReceived: "Recibida el",
    cxEnds: "El contrato termina el",
    cx_plan: "Plan mensual (suscripción)",
    cx_booking: "Cita reservada",
    cx_vault: "Cuenta ShoeLab / Vault",
    cx_other: "Otro contrato",
    cxOrdinary: "Baja ordinaria",
    cxExtra: "Baja extraordinaria (por causa justificada)",
    cxNext: "Primera fecha posible",
    cxAuto: "Tu plan mensual está cancelado. Sigue activo hasta la fecha indicada arriba y después no te cobraremos nada más.",
    cxManual: "Tramitaremos tu baja y te confirmaremos por correo la fecha exacta de fin del contrato en un plazo de dos días laborables.",
    // ShoeLab news (_shared/news.js): the line in the confirmation email, and every news email's footer
    verifyNews: "También pediste las novedades de ShoeLab. Al confirmar tu email se activan: te escribiremos cuando haya noticias de verdad, como la fecha de reapertura, y puedes darte de baja cuando quieras.",
    newsWhy: "Recibes este correo porque te suscribiste a las novedades de ShoeLab.", newsUnsub: "Darse de baja",
    // the console's admin tools: the reasons we give (DSA Art. 17), reports (Art. 16)
    rs_counterfeit: 'Artículos falsificados o no auténticos', rs_misleading: 'Un anuncio engañoso: el artículo no es como se describe',
    rs_nonpayment: 'No pagar artículos ganados en subasta o comprados', rs_nonshipment: 'No enviar artículos que se han vendido',
    rs_fraud: 'Fraude, o un intento de engañar a otros miembros', rs_offplatform: 'Pedir que se pague o se negocie fuera del Vault',
    rs_abuse: 'Comportamiento abusivo o amenazante', rs_prohibited: 'Un artículo que no se puede vender en el Vault',
    rs_multiple: 'Varias cuentas, o eludir una restricción anterior', rs_terms: 'Otra infracción de las condiciones del Vault',
    rs_request: 'A petición tuya', rs_other: 'Otro motivo (ver más abajo)',
    rsWhy: 'Motivo', admScope: 'Limitado', admUntil: 'Hasta', untilNotice: 'nuevo aviso',
    scopeSell: 'vender (anuncios nuevos, volver a publicar y aceptar ofertas)', scopeBuy: 'comprar (pujas, Cómpralo ya y ofertas)', scopeBoth: 'comprar y vender',
    admTermsRef: 'Esta decisión se basa en las secciones 12 y 13 de las condiciones del ShoeLab Vault: https://shoelabonline.de/vault-terms.html#en-13',
    admAppeal: 'Si no estás de acuerdo, responde a este correo en un plazo de seis meses y explícanos por qué. Una persona de nuestro equipo que no haya participado en esta decisión la revisará de nuevo y te responderá. Esto no afecta a tu derecho a acudir a los tribunales.',
    admOpenOrders: 'Los pedidos que ya has empezado tienen que completarse: puedes seguir iniciando sesión para pagarlos, enviarlos o confirmarlos.',
    admOpenOrdersBan: 'Nos pondremos en contacto contigo por separado sobre los pedidos que siguen abiertos.',
    liftRestrict: 'vuelves a poder comprar y vender en el Vault sin límites', liftHide: 'tus anuncios vuelven a verse en el Vault',
    liftAccount: 'tu cuenta vuelve a estar totalmente activa', liftListing: 'tu anuncio {title} vuelve a verse en el Vault',
    delByRequest: 'Tal como nos pediste, hemos eliminado tu cuenta de ShoeLab.', delByUs: 'Hemos eliminado tu cuenta de ShoeLab.',
    refundFull: 'un reembolso total', refundPart: 'un reembolso parcial',
    refundStripe: 'El dinero vuelve a la tarjeta o cuenta con la que pagaste. Según tu banco, lo verás reflejado en un plazo de 5 a 10 días laborables.',
    refundBank: 'Te lo devolveremos por transferencia bancaria y nos pondremos en contacto contigo en un plazo de un día laborable.',
    refundCut: 'Hemos descontado {cutAmount} de tu cobro por este pedido.',
    cancelRefundStripe: 'Tu pago de {refundAmount} vuelve a la tarjeta o cuenta con la que pagaste (de 5 a 10 días laborables, según tu banco).',
    cancelRefundBank: 'Te reembolsaremos tu pago de {refundAmount} por transferencia bancaria y nos pondremos en contacto contigo en un plazo de un día laborable.',
    admRelist: 'Tu anuncio ha finalizado: puedes volver a poner el par a la venta en Mi Vault con un clic.',
    rp_counterfeit: 'Falsificación', rp_misleading: 'No es como se describe o es engañoso', rp_prohibited: 'No permitido en el Vault',
    rp_offplatform: 'Pide pagar fuera del Vault', rp_fraud: 'Estafa o fraude', rp_abuse: 'Comportamiento abusivo', rp_other: 'Otra cosa',
    rpListing: 'Anuncio', rpMember: 'Miembro', rpWhat: 'Denunciado', rpWhy: 'Motivo',
    rpActioned: 'Hemos detectado una infracción de nuestras condiciones y hemos tomado medidas. Para proteger la privacidad de todos, no podemos decirte exactamente qué hemos hecho.',
    rpDismissed: 'Lo hemos revisado con atención y no hemos encontrado ninguna infracción de nuestras condiciones ni de la ley, así que por ahora no vamos a tomar medidas.',
    // a listing just went live
    itemNo: 'Número de artículo',
    startPrice: 'Precio de salida',
    endsAt: 'La subasta termina',
    payoutEst: 'Recibes si se vende a este precio',
    liveNoMorePhotos: 'Ya no hace falta que nos envíes las fotos adicionales que te pedimos antes: tu par está aprobado.',
    liveNextFixed: 'Qué pasa ahora: los compradores pueden comprarlo al instante. Cuando se venda, te escribimos enseguida; tú lo envías en un plazo de tres días laborables y cobras en cuanto el comprador lo tenga.',
    liveNextOffers: 'Qué pasa ahora: los compradores pueden comprarlo al instante o hacerte una oferta, que puedes aceptar, rechazar o contraofertar en My Vault. Cuando se venda, te escribimos enseguida; tú lo envías en un plazo de tres días laborables y cobras en cuanto el comprador lo tenga.',
    liveNextAuction: 'Qué pasa ahora: la subasta dura hasta el {ends}. Te escribimos en cuanto termine con un ganador; tú lo envías en un plazo de tres días laborables y cobras en cuanto el comprador lo tenga.',
    liveShare: 'Consejo: comparte el enlace de tu anuncio en Instagram o con tus amigos; los pares compartidos se venden antes.',
    // reviews and the satisfaction survey
    t_studio: 'Limpieza en el estudio', t_vault_buy: 'Compra en el Vault', t_vault_sell: 'Venta en el Vault', t_legit: 'Legit Check', t_shop: 'Tienda', t_other: 'Otra cosa',
    it_studio: 'El estudio', it_vault: 'El Vault', it_legit: 'El Legit Check', it_shop: 'La tienda', it_website: 'La web', it_other: 'Otra cosa',
    topic: 'Tema', rated: 'Valoración', nps: 'Recomendaría', verifiedRow: 'Verificada', publicRow: 'Para publicar', photosRow: 'Fotos', privateNote: 'Nota privada', yes: 'sí', no: 'no',
    // the Legit Check, and the cleaning a buyer adds to a Lab Verified order
    mode: 'Comprobación para', modeBuy: 'Compra', modeSell: 'Venta (certificado)', platform: 'Plataforma', asked: 'Precio pedido', customer: 'Cliente',
    cleaning: 'Limpieza antes del envío', addon_refresh: 'The ShoeLab Refresh', addon_revival: 'The ShoeLab Revival',
    legitTipBuy: 'Consejo: en Mi Vault encontrarás un mensaje listo para el vendedor que se lo pide todo de una vez.',
    lr_authentic: 'Resultado: auténtico. Nuestro especialista no encontró nada que contradiga que sea un par original.',
    lr_not_authentic: 'Resultado: no auténtico. Nuestro especialista encontró detalles que no encajan con un par original.',
    lr_inconclusive: 'Con las fotos que tenemos no pudimos llegar a un resultado seguro.',
    lrCert: 'Tu certificado está listo en Mi Vault: añade su imagen o su enlace a tu anuncio para que los compradores puedan comprobarlo.',
    lrBuyOk: 'Por las fotos, nada desaconseja la compra. Cuando llegue, compáralo con estas fotos.',
    lrBuyNo: 'Te desaconsejamos comprar este par. Si ya has pagado, usa la protección al comprador de la app donde lo compraste.',
    lrSellNo: 'No podemos emitir un certificado para este par.',
    lrRefund: 'Te hemos devuelto el pago.',
    lrRefundManual: 'Te devolveremos el pago en unos días laborables.',
    // the Lab Check (authenticity check) in studio emails
    verdict: 'Resultado', confidence: 'Seguridad', vd_authentic: 'Auténtico', vd_likely_authentic: 'Probablemente auténtico', vd_inconclusive: 'No concluyente', vd_likely_counterfeit: 'Probablemente falso', vd_counterfeit: 'Falso',
    hi: 'Hola, {name}:', hiAll: 'Hola:',
    signoff: '¡Hasta pronto!\nShoeLab', team: 'El equipo de ShoeLab', vaultTeam: 'El equipo de ShoeLab Vault',
    readIn: 'Lee este correo en otro idioma:',
    footer: 'ShoeLab · Estudio de cuidado de sneakers · Bremen',
    footerVault: 'ShoeLab Vault · reventa de sneakers autenticadas de ShoeLab, Bremen',
    replyHint: '¿Tienes alguna pregunta? Responde a este correo.',
    instagram: 'También puedes enviarnos un mensaje directo por Instagram: https://ig.me/m/shoelab.brmn.',
    dropoffTitle: 'Dirección para dejar tus zapatillas:', dropoffLater: 'Antes de tu cita te enviaremos por correo electrónico la dirección exacta donde dejar tus zapatillas.',
    // table labels
    ref: 'Referencia', when: 'Fecha y hora', service: 'Servicio', plan: 'Plan', amount: 'Importe', toPay: 'A pagar en el estudio', paid: 'Pagado',
    item: 'Artículo', auth: 'Autenticación', ship: 'Envío', total: 'Total', commission: 'Comisión de ShoeLab',
    postage: 'Reembolso del envío', payout: 'Cobro del vendedor', order: 'Pedido', tracking: 'N.º de seguimiento', size: 'Talla', price: 'Precio',
    tier: 'Verificación', format: 'Formato', seller: 'Vendedor', buyer: 'Comprador', email: 'Correo electrónico', phone: 'Teléfono',
    name: 'Nombre', notes: 'Notas', language: 'Idioma', payment: 'Pago', status: 'Estado', category: 'Tema',
    oneTime: 'Pago único', monthly: 'Suscripción mensual', atStudio: 'En el estudio (aún no se ha cobrado nada)', online: 'Online con Stripe',
    whenAt: '{date} a las {time}',
    // shared sentences and words
    tierLab: 'Lab Verified', tierPhoto: 'Photo Verified', auction: 'Subasta', fixed: 'Cómpralo ya',
    nextPhotoCheck: 'Ahora un especialista de ShoeLab revisa tus fotos para comprobar que el par es auténtico. Si todo cuadra, el anuncio se publicará con el distintivo Photo Verified.',
    nextLabCheck: 'Le echamos un vistazo rápido y lo publicamos. Cuando se venda, lo envías a nuestro lab y un especialista lo autentica a mano antes de que siga su camino hasta el comprador.',
    liveLab: 'Ya está a la venta, y todos los compradores ven que nuestro lab revisará el par a mano antes de enviarlo.',
    livePhoto: 'Nuestros especialistas han revisado tus fotos, así que lleva el distintivo Photo Verified.',
    paidNextLab: 'Ahora el vendedor envía el par a nuestro lab. Un especialista lo autentica antes de que siga su camino hasta ti.',
    paidNextPhoto: 'Ahora el vendedor te envía el par. Recibirás el número de seguimiento por correo.',
    shipLab: 'Envía el par a ShoeLab para su autenticación, no al comprador. Incluye dentro de la caja una nota con el número de pedido {order} y, después, introduce el número de seguimiento en tu panel del Vault.',
    shipPhoto: 'Envía el par directamente al comprador y, después, introduce el número de seguimiento en tu panel del Vault. Esta es la dirección de envío:',
    labAddressLater: 'Te enviaremos por correo la dirección del lab de ShoeLab en un plazo de un día laborable.',
    // how an order came to count as delivered (studio payout emails)
    howBuyer: 'el comprador confirmó la entrega', howAuto: 'automáticamente, 14 días después del envío',
    howReleased: 'incidencia cerrada a favor del vendedor', howRetry: 'cobro reintentado',
    payoutAfterLab: 'Recibirás {payout} cuando el par haya superado nuestra inspección en el lab y haya llegado al comprador.',
    payoutAfterDelivery: 'Recibirás {payout} cuando el comprador tenga el par.',
    ratePos: 'positiva', rateNeu: 'neutral', rateNeg: 'negativa',
    catOrder: 'Problema con un pedido', catPayment: 'Pago o cobro', catAccount: 'Cuenta', catAuth: 'Autenticación', catTech: 'Problema técnico', catOther: 'Otro',
    statusOpen: 'Abierta', statusAnswered: 'Respondida',
  },

  /* ── bookings ─────────────────────────────────────────────────────── */
  bookingReserved: {
    s: 'Tu cita en ShoeLab está reservada — {ref}',
    b: ['Hola, {name}:', 'Ya tienes tu hora reservada en ShoeLab.', '%rows', '%dropoff',
      '¿Necesitas cambiar algo? Responde a este correo o escríbenos por Instagram: https://ig.me/m/shoelab.brmn.', '{consent}', '{termsLine}', '{signoff}'],
  },
  bookingRequested: {
    s: 'Tu solicitud de cita en ShoeLab — {ref}',
    b: ['Hola, {name}:', 'Gracias por reservar en ShoeLab. Hemos recibido tu solicitud:', '%rows',
      'Recibirás una confirmación aparte en cuanto se procese tu pago. Si cerraste la página de pago antes de terminar, responde a este correo y te guardaremos la hora igualmente.',
      '{consent}', '{termsLine}', '{signoff}'],
  },
  bookingPaid: {
    s: 'Pago confirmado — tu cita en ShoeLab {ref}',
    b: ['Hola, {name}:', 'Hemos recibido tu pago y tu cita está confirmada.', '%rows', '%dropoff',
      'La mayoría de los tratamientos están listos en 48 horas.', '¿Tienes alguna pregunta? Responde a este correo o escríbenos por Instagram: https://ig.me/m/shoelab.brmn.', '{signoff}'],
  },

  /* ── account ──────────────────────────────────────────────────────── */
  verifyEmail: {
    s: 'Confirma tu dirección de correo',
    b: ['Hola, {name}:', 'Te damos la bienvenida a ShoeLab. Confirma que esta es tu dirección de correo: así tu cuenta está protegida y puedes pujar, comprar y vender en el ShoeLab Vault.', '{newsLine}',
      'El enlace es válido durante 7 días.', 'Si no has creado ninguna cuenta, puedes ignorar este correo.'],
    c: 'Confirmar mi correo',
  },
  passwordReset: {
    s: 'Restablece tu contraseña de ShoeLab',
    b: ['Hola, {name}:', 'Hemos recibido una solicitud para restablecer tu contraseña de ShoeLab. Usa el botón de abajo en la próxima hora para elegir una nueva.',
      'Si no lo has pedido tú, puedes ignorar este correo sin problema.'],
    c: 'Elegir una nueva contraseña',
  },

  /* ── Vault: listings ──────────────────────────────────────────────── */
  listingSubmitted: {
    s: 'Estamos revisando tu anuncio',
    b: ['Hola, {name}:', 'Gracias por publicar tu par de {title} (EU {size}).', '{next}', 'Normalmente tardamos menos de un día laborable.'],
    c: 'Ver tu anuncio',
  },
  listingLive: {
    s: 'Enhorabuena: tu {title} ya está publicado',
    b: ['Hola, {name}:', '¡Enhorabuena! Tu {title} ha superado nuestra revisión y ya está publicado en el ShoeLab Vault.', '{note}', '%rows', '{asked}', '{next}', '{share}'],
    c: 'Ver tu anuncio',
  },
  listingNeedsMore: {
    s: 'Unas fotos más para verificar tu {title}',
    b: ['Hola, {name}:', 'Antes de que un especialista apruebe tu anuncio, nuestra comprobación de autenticidad necesita un poco más:', '%message', 'Añádelo en Mi Vault: tarda un minuto. En cuanto llegue, volvemos a comprobarlo.'],
    c: 'Añadir en Mi Vault',
  },
  listingRejected: {
    s: 'No hemos podido aceptar tu anuncio de {title}',
    b: ['Hola, {name}:', 'Nuestro especialista no ha podido aprobar este anuncio:', '%message', 'Puedes volver a publicarlo cuando hayas solucionado el problema.'],
    c: 'Publicar un par',
  },
  auctionNoBids: {
    s: 'Tu subasta ha terminado sin pujas',
    b: ['Hola, {name}:', 'Tu anuncio de {title} no ha recibido ninguna puja. Puedes volver a publicarlo con un solo clic, con un precio de salida más bajo o a precio fijo con «Cómpralo ya». Conservamos tus fotos.'],
    c: 'Volver a publicarlo',
  },

  /* ── Vault: bids and offers ───────────────────────────────────────── */
  outbid: {
    s: 'Han superado tu puja por {title}',
    b: ['Hola, {name}:', 'Alguien ha pujado más alto por {title}. El precio actual es de {price}.', 'Vuelve a pujar antes de que termine la subasta.'],
    c: 'Volver a pujar',
  },
  offerReceived: {
    s: 'Nueva oferta: {amount} por {title}',
    b: ['Hola, {name}:', 'Alguien ha ofrecido {amount} por tu par de {title} (precio del anuncio: {price}).', '%message', 'Acéptala, recházala o haz una contraoferta en un plazo de 48 horas.'],
    c: 'Responder a la oferta',
  },
  offerDeclined: {
    s: 'Han rechazado tu oferta',
    b: ['Hola, {name}:', 'Han rechazado tu oferta de {amount} por {title}. Todavía puedes comprar el par al precio del anuncio o hacer una nueva oferta.'],
    c: 'Ver el par',
  },
  counterOffer: {
    s: 'Contraoferta: {amount} por {title}',
    b: ['Hola, {name}:', 'El vendedor ha respondido a tu oferta de {offer} por {title} con una contraoferta de {amount}.', 'Acéptala o recházala en un plazo de 48 horas.'],
    c: 'Responder a la contraoferta',
  },

  /* ── Vault: the sale ──────────────────────────────────────────────── */
  boughtNow: {
    s: 'Has comprado {title}',
    b: ['Hola, {name}:', 'Has comprado {title} (EU {size}).', '%rows', 'Completa el pago en un plazo de 72 horas para asegurarte el par.'],
    c: 'Pagar ahora',
  },
  wonAuction: {
    s: 'Has ganado la subasta de {title}',
    b: ['Hola, {name}:', '¡Enhorabuena! Has ganado la subasta de {title} (EU {size}).', '%rows', 'Completa el pago en un plazo de 72 horas para asegurarte el par.'],
    c: 'Pagar ahora',
  },
  offerAccepted: {
    s: 'Han aceptado tu oferta: {title}',
    b: ['Hola, {name}:', 'El vendedor ha aceptado tu oferta por {title} (EU {size}).', '%rows', 'Completa el pago en un plazo de 72 horas para asegurarte el par.'],
    c: 'Pagar ahora',
  },
  sold: {
    s: 'Vendido: {title}',
    b: ['Hola, {name}:', 'Tu par de {title} se ha vendido por {price}.', '{payoutLine}', 'Te enviaremos por correo las instrucciones de envío en cuanto el comprador haya pagado. De momento no tienes que enviar nada.'],
  },
  paymentManual: {
    s: 'Pago de {title}',
    b: ['Hola, {name}:', 'Gracias. Te enviaremos por correo los datos para pagar {amount} en un plazo de un día laborable. Mientras tanto, el par sigue reservado para ti.'],
  },
  paidShip: {
    s: 'Pagado — ya puedes enviar {title}',
    b: ['Hola, {name}:', 'El comprador ha pagado tu par de {title} (pedido n.º {order}).', '{howToShip}', '%address', 'Recuerda enviarlo en un plazo de tres días laborables.'],
    c: 'Introducir el número de seguimiento',
  },
  paymentReceived: {
    s: 'Pago recibido: {title}',
    b: ['Hola, {name}:', 'Gracias. Hemos recibido tu pago de {amount} por {title}.', '{next}'],
    c: 'Seguir tu pedido',
  },
  shippedToBuyer: {
    s: 'Tu par de {title} va de camino',
    b: ['Hola, {name}:', 'El vendedor ha enviado tu par.', '%rows', 'Cuando llegue, revísalo y confirma la entrega. Si algo no está bien, comunica el problema antes de confirmar.'],
    c: 'Confirmar entrega',
  },
  unpaidCancelled: {
    s: 'Venta cancelada — el comprador no ha pagado',
    b: ['Hola, {name}:', 'El comprador no ha pagado en un plazo de 72 horas, así que hemos cancelado el pedido n.º {order} de {title}. Puedes volver a publicar el par con un solo clic.'],
    c: 'Volver a publicarlo',
  },

  /* ── Vault: delivery, payouts and refunds ─────────────────────────── */
  delivered: {
    s: 'Entregado — estamos preparando tu cobro',
    b: ['Hola, {name}:', 'El comprador ha confirmado la entrega del pedido n.º {order} ({title}). Estamos preparando tu cobro de {payout}.'],
  },
  deliveredAuto: {
    s: 'El pedido n.º {order} se da por entregado',
    b: ['Hola, {name}:', 'El pedido n.º {order} ({title}) se da por entregado: han pasado dos semanas desde el envío sin que se haya comunicado ningún problema. Estamos preparando tu cobro de {payout}.'],
  },
  payoutSent: {
    s: 'Tu cobro de {payout} va de camino',
    b: ['Hola, {name}:', 'Hemos enviado {payout} del pedido n.º {order} ({title}) a tu cuenta de Stripe. Stripe lo transferirá a tu banco según tu calendario habitual, normalmente en pocos días laborables.'],
    c: 'Ver tus cobros',
  },
  payoutSetupNeeded: {
    s: 'Configura los cobros para recibir {payout}',
    b: ['Hola, {name}:', 'El pedido n.º {order} ({title}) se ha completado y tienes {payout} esperándote. Para recibir el dinero, termina de configurar los cobros con Stripe, nuestro socio de pagos. Se tarda unos 3 minutos.'],
    c: 'Configurar los cobros',
  },
  refundIssued: {
    s: 'Reembolso del pedido n.º {order}',
    b: ['Hola, {name}:', 'Hemos reembolsado {amount} del pedido n.º {order} ({title}) a tu método de pago original. Según tu banco, lo verás reflejado en un plazo de 5 a 10 días laborables.', '%message'],
  },
  refundManual: {
    s: 'Reembolso del pedido n.º {order}',
    b: ['Hola, {name}:', 'Vamos a reembolsarte íntegramente tu pago de {amount} del pedido n.º {order} ({title}). Te escribiremos en un plazo de un día laborable para organizar la transferencia.', '%message'],
  },
  refundedSeller: {
    s: 'Se ha reembolsado el pedido n.º {order}',
    b: ['Hola, {name}:', 'Tras revisar el aviso del comprador, hemos reembolsado el pedido n.º {order} ({title}):', '%message', 'Nos pondremos en contacto contigo para organizar la devolución del par.'],
  },

  /* ── Vault: problems and feedback ─────────────────────────────────── */
  problemReceived: {
    s: 'Hemos recibido tu aviso sobre el pedido n.º {order}',
    b: ['Hola, {name}:', 'Gracias por avisarnos. El vendedor no cobrará mientras un especialista de ShoeLab revisa el caso. Te responderemos en un plazo de un día laborable.', 'Tu aviso:', '%message'],
  },
  problemSeller: {
    s: 'El comprador ha comunicado un problema con el pedido n.º {order}',
    b: ['Hola, {name}:', 'El comprador de {title} ha comunicado un problema con la entrega. Tu cobro queda retenido mientras un especialista de ShoeLab revisa el caso. Nos pondremos en contacto contigo en breve.'],
  },
  disputeReleased: {
    s: 'Problema resuelto — cobro liberado',
    b: ['Hola, {name}:', 'Nuestro especialista ha cerrado el aviso sobre el pedido n.º {order}. Estamos liberando tu cobro de {payout}.', '%message'],
  },
  disputeClosed: {
    s: 'Tu aviso sobre el pedido n.º {order} está cerrado',
    b: ['Hola, {name}:', 'Nuestro especialista ha revisado tu aviso y lo ha cerrado.', '%message', '¿Tienes alguna pregunta? Responde a este correo.'],
  },
  feedbackNew: {
    s: 'Nueva valoración {rating}',
    b: ['Hola, {name}:', 'El comprador del pedido n.º {order} te ha dejado una valoración {rating}.', '%message'],
  },

  /* ── Vault: the lab ───────────────────────────────────────────────── */
  labArrived: {
    s: 'Tu par de {title} ha llegado al lab',
    b: ['Hola, {name}:', 'Tu par ya está en manos de nuestros especialistas. Te avisaremos del resultado.'],
  },
  labPassedBuyer: {
    s: 'Autenticado: {title}',
    b: ['Hola, {name}:', '¡Buenas noticias! Tu par ha superado nuestra autenticación en el lab. Ahora te lo enviamos.', '%message'],
  },
  labPassedSeller: {
    s: 'Autenticado: {title}',
    b: ['Hola, {name}:', 'Tu par ha superado la autenticación. Recibirás tu cobro de {payout} cuando llegue al comprador.'],
  },
  labFailedBuyer: {
    s: 'El pedido n.º {order} no ha superado la autenticación',
    b: ['Hola, {name}:', 'Nuestros especialistas no han podido autenticar este par, así que no te lo enviaremos. Te reembolsamos íntegramente tu pago de {amount}.'],
  },
  labFailedSeller: {
    s: 'Tu par de {title} no ha superado la autenticación',
    b: ['Hola, {name}:', 'Nuestros especialistas no han podido autenticar el par:', '%message', 'Nos pondremos en contacto contigo para devolvértelo.'],
  },
  labShipped: {
    s: 'Autenticado y en camino: {title}',
    b: ['Hola, {name}:', 'Tu par Lab Verified va de camino.', '%rows', 'Cuando llegue, confirma la entrega. Si algo no está bien, comunica el problema antes de confirmar.'],
    c: 'Confirmar entrega',
  },

  /* ── support ──────────────────────────────────────────────────────── */
  supportReceived: {
    s: 'Hemos recibido tu mensaje (n.º {ticket})',
    b: ['Hola, {name}:', 'Gracias por escribirnos. Un especialista de ShoeLab te responderá en un plazo de un día laborable, normalmente mucho antes. Si quieres añadir algo, responde a este correo.', 'Tu mensaje:', '%message'],
  },
  supportReply: {
    s: 'Re: tu solicitud n.º {ticket} a ShoeLab',
    b: ['Hola, {name}:', '%message', 'Si tienes más preguntas, responde a este correo.', '{team}'],
  },

  /* ── to the studio (written in the studio's language) ─────────────── */
  sBookingNew: {
    s: '{tag} {customer} — {when} — {service}',
    b: ['Nueva reserva {ref}.', '%rows', '%message', 'Responde a este correo para contactar directamente con el cliente.'],
  },
  sBookingPaid: {
    s: '[PAID] {customer} — {when} — {amount}',
    b: ['Pago recibido para la reserva {ref}. La cita está confirmada.', '%rows', 'Responde a este correo para contactar con el cliente.'],
  },
  sContact: {
    s: 'Formulario de contacto — {customer}',
    b: ['Un mensaje del formulario de contacto:', '%rows', '%message'],
  },
  sReview: {
    s: 'Nueva reseña pendiente de aprobación — {customer} ({rating}★)',
    b: ['{customer} ha dejado una reseña con {rating} de 5 estrellas:', '%message'],
  },
  sCheckFlag: {
    s: '[VAULT] Lab Check ha marcado un anuncio: {title}',
    b: ['Lab Check ha encontrado detalles que no encajan con un par auténtico. Revísalo con atención antes de decidir.', '%rows', '%message'],
    c: 'Abrir la consola del lab',
  },
  sListingReview: {
    s: '[VAULT] Nuevo anuncio por revisar: {title}',
    b: ['Hay un anuncio nuevo pendiente de revisión.', '%rows'],
    c: 'Abrir la consola del lab',
  },
  sSale: {
    s: '[VAULT] Venta n.º {order}: {title} por {price}',
    b: ['Se ha vendido un par. Ahora el comprador tiene 72 horas para pagar.', '%rows'],
  },
  sPaymentNeeded: {
    s: '[VAULT] Hay que enviar los datos de pago del pedido n.º {order}',
    b: ['Los pagos con tarjeta no están activados, así que envía por correo a {buyerEmail} los datos para pagar {amount} ({title}). Cuando llegue el dinero, marca el pedido como pagado en la consola del lab.'],
    c: 'Abrir la consola del lab',
  },
  sIncoming: {
    s: '[VAULT] En camino al lab: pedido n.º {order}',
    b: ['Un par Lab Verified va de camino al lab.', '%rows'],
    c: 'Abrir la consola del lab',
  },
  sProblem: {
    s: '[VAULT] PROBLEMA comunicado en el pedido n.º {order}: {title}',
    b: ['Un comprador ha comunicado un problema. El cobro queda retenido hasta que lo liberes o reembolses al comprador.', '%rows', 'El comprador dice:', '%message'],
    c: 'Abrir la consola del lab',
  },
  sLabAddress: {
    s: '[VAULT] Envía la dirección del lab: pedido n.º {order}',
    b: ['El pedido n.º {order} ({title}) está pagado y el vendedor tiene que enviarlo al lab. La variable DROPOFF_ADDRESS no está definida, así que al vendedor se le ha dicho que recibirá la dirección por correo. Envíasela, por favor.', '%rows'],
  },
  sPayoutDue: {
    s: '[VAULT] COBRO pendiente: pedido n.º {order} — {payout}',
    b: ['El pedido n.º {order} ({title}) está entregado ({how}). Paga al vendedor por transferencia bancaria.', '%rows'],
  },
  sPayoutFailed: {
    s: '[VAULT] Ha fallado el cobro del pedido n.º {order}',
    b: ['Stripe no ha podido enviar el cobro del pedido n.º {order} ({title}). Puedes reintentarlo desde la consola del lab.', '%message'],
    c: 'Abrir la consola del lab',
  },
  sRefund: {
    s: '[VAULT] REEMBOLSO del pedido n.º {order}',
    b: ['Reembolsa manualmente {amount} a {buyerEmail}: este pedido no se pagó a través de Stripe.', '%message'],
  },
  sRefunded: {
    s: '[VAULT] Pedido n.º {order} reembolsado — {amount}',
    b: ['Stripe ha reembolsado {amount} al comprador del pedido n.º {order} ({title}). Si hace falta, organiza la devolución del par.', '%message'],
  },
  sRefundFailed: {
    s: '[VAULT] Ha fallado el reembolso del pedido n.º {order}',
    b: ['Stripe no ha podido reembolsar {amount} del pedido n.º {order} ({title}). Reembólsalo desde el panel de Stripe.', '%message'],
  },
  sSupport: {
    s: '[VAULT] Solicitud de soporte n.º {ticket}: {topic}',
    b: ['{customer} necesita a un especialista.', '%rows', 'Resumen:', '%message', '%transcript', 'Responde a este correo o contesta desde la consola del lab.'],
    c: 'Abrir la consola del lab',
  },
  // ── the Legit Check ──
  legitPayManual: {
    s: 'Pago de tu Legit Check: {title}',
    b: ['Hola, {name}:', 'Gracias por tu Legit Check. Te enviaremos por correo los datos de pago de {amount} en un plazo de un día laborable; la comprobación empieza en cuanto recibamos el pago.'],
  },
  legitPaid: {
    s: 'Estamos comprobando tu {title}',
    b: ['Hola, {name}:', 'Gracias: tu Legit Check {ref} ha empezado. Nuestra comprobación de autenticidad está revisando tus fotos y un especialista de ShoeLab te dará la respuesta, normalmente en menos de 24 horas.', 'Si necesitamos otra foto, te escribiremos.'],
    c: 'Abrir Mi Vault',
  },
  legitNeedsMore: {
    s: 'Unas fotos más para tu Legit Check: {title}',
    b: ['Hola, {name}:', 'Para darte una respuesta segura, nuestra comprobación de autenticidad necesita un poco más:', '%message', '{tip}', 'Añádelo en Mi Vault. En cuanto llegue, volvemos a comprobarlo.'],
    c: 'Añadir en Mi Vault',
  },
  legitResult: {
    s: 'Resultado de tu Legit Check: {title}',
    b: ['Hola, {name}:', 'Tu Legit Check {ref} está terminado.', '{verdictLine}', '%message', '{next}'],
    c: 'Ver el resultado',
  },
  sLegitNew: {
    s: '[VAULT] Legit Check {ref}: {title}',
    b: ['Se ha pagado un Legit Check. Primero lo revisa el Lab Check; después espera tu respuesta en la consola del lab.', '%rows'],
    c: 'Abrir la consola del lab',
  },
  sLegitPayment: {
    s: '[VAULT] Hay que enviar los datos de pago del Legit Check {ref}',
    b: ['Los pagos con tarjeta no están activados, así que envía por correo a {email} los datos para pagar {amount} ({title}). Cuando llegue el dinero, márcalo como pagado en la consola del lab (Legit Checks); entonces empieza la comprobación.'],
    c: 'Abrir la consola del lab',
  },
  sLegitRefund: {
    s: '[VAULT] Reembolsar el Legit Check {ref}',
    b: ['La comprobación no pudo llegar a un resultado, así que reembolsa manualmente {amount} a {email} ({title}).'],
  },
  // ── reviews and the satisfaction survey ──
  reviewInvite: {
    s: '{service}: ¿qué tal fue?',
    b: ['Hola, {name}:', 'Gracias por visitar ShoeLab. Nos pediste que te escribiéramos después de tu cita, así que aquí estamos: ¿cómo valoras {service}?', 'Solo te llevará un minuto, y nos ayuda a nosotros y a otros amantes de las sneakers de Bremen.'],
    c: 'Valorar mi experiencia',
  },
  reviewLive: {
    s: 'Tu reseña ya está publicada',
    b: ['Hola, {name}:', 'Gracias: tu reseña ya está en shoelabonline.de para que todo el mundo pueda leerla.', '%message'],
    c: 'Ver mi reseña',
  },
  reviewReply: {
    s: 'ShoeLab ha respondido a tu reseña',
    b: ['Hola, {name}:', 'El equipo de ShoeLab ha respondido a tu reseña:', '%message'],
    c: 'Ver la respuesta',
  },
  sReviewNew: {
    s: '[REVIEW] {stars} {topic}',
    b: ['Hay una reseña nueva esperándote en la consola del lab. Publícala (sea positiva o negativa) o recházala solo por un motivo concreto.', '%rows', '%message'],
    c: 'Abrir la consola del lab',
  },
  sIdea: {
    s: '[IDEA] {topic}',
    b: ['Alguien tiene una idea para ShoeLab:', '%rows', '%message'],
    c: 'Abrir la consola del lab',
  },
  // the console's admin tools (see functions/_shared/admin.js)
  admWarning: {
    s: 'Una advertencia sobre tu cuenta de ShoeLab',
    b: ['Hola, {name}:', 'Te escribimos por el uso que se ha hecho de tu cuenta en el ShoeLab Vault. Esta es una advertencia formal: por ahora, tu cuenta no tiene ninguna limitación.', '%rows', '%message',
      'Si vuelve a ocurrir, podemos limitar, suspender o cerrar tu cuenta.', '{terms}', '{appeal}'],
  },
  admRestricted: {
    s: 'Hemos limitado tu cuenta de ShoeLab',
    b: ['Hola, {name}:', 'Hemos limitado lo que puedes hacer con tu cuenta en el ShoeLab Vault: {scope}.', '%rows', '%message',
      'Todo lo demás funciona como antes, y los pedidos que ya has empezado se pueden completar con normalidad.', '{terms}', '{appeal}'],
  },
  admHidden: {
    s: 'Tus anuncios están ocultos en el Vault',
    b: ['Hola, {name}:', 'Hemos ocultado tus anuncios en el ShoeLab Vault: por ahora, los demás miembros no pueden verlos ni comprarlos. Tú sigues viéndolos en Mi Vault.', '%rows', '%message', '{terms}', '{appeal}'],
  },
  admListingHidden: {
    s: 'Tu anuncio {title} está oculto',
    b: ['Hola, {name}:', 'Hemos ocultado tu anuncio {title} en el ShoeLab Vault: por ahora, los demás miembros no pueden verlo ni comprarlo.', '%rows', '%message', '{terms}', '{appeal}'],
    c: 'Ver tu anuncio',
  },
  admListingRemoved: {
    s: 'Hemos retirado tu anuncio {title}',
    b: ['Hola, {name}:', 'Hemos retirado tu anuncio {title} del ShoeLab Vault. Si era una subasta, ha terminado sin venta y se ha avisado a los pujadores.', '%rows', '%message', '{terms}', '{appeal}'],
  },
  admSuspended: {
    s: 'Tu cuenta de ShoeLab está suspendida',
    b: ['Hola, {name}:', 'Hemos suspendido tu cuenta del ShoeLab Vault hasta {until}. Mientras esté suspendida, no puedes publicar, comprar, pujar ni hacer ofertas, y tus anuncios están ocultos. Hemos retirado tus pujas en subastas en curso y tus ofertas abiertas.',
      '%rows', '%message', '{open}', '{terms}', '{appeal}'],
  },
  admBanned: {
    s: 'Hemos cerrado tu cuenta de ShoeLab',
    b: ['Hola, {name}:', 'Hemos cerrado tu cuenta del ShoeLab Vault. Ya no puedes iniciar sesión, tus anuncios se han retirado y tus pujas y ofertas abiertas se han anulado.',
      '%rows', '%message', '{open}', '{terms}', '{appeal}'],
  },
  admLifted: {
    s: 'Buenas noticias sobre tu cuenta de ShoeLab',
    b: ['Hola, {name}:', 'Buenas noticias: {what}.', 'Gracias por formar parte del ShoeLab Vault.'],
    c: 'Ver tu anuncio',
  },
  admMessage: {
    s: 'Un mensaje del equipo de ShoeLab',
    b: ['Hola, {name}:', '%message', '¿Tienes alguna pregunta? Responde a este correo.'],
  },
  admDeleted: {
    s: 'Hemos eliminado tu cuenta de ShoeLab',
    b: ['Hola, {name}:', '{why}', '%message',
      'Tus datos personales se han borrado. Los registros de pedidos anteriores se conservan durante el tiempo que exige la ley fiscal alemana (hasta diez años) y no se usan para nada más.',
      'Si crees que se trata de un error, responde a este correo.'],
  },
  admRefund: {
    s: 'Reembolso del pedido n.º {order}',
    b: ['Hola, {name}:', 'Te hemos hecho {which} de {amount} por el pedido n.º {order} ({title}).', '%message', '{how}'],
  },
  admRefundSeller: {
    s: 'Pedido n.º {order}: se ha reembolsado al comprador',
    b: ['Hola, {name}:', 'Hemos reembolsado {amount} al comprador del pedido n.º {order} ({title}).', '%message', '{cut}', '¿Tienes alguna pregunta? Responde a este correo.'],
  },
  admOrderCancelled: {
    s: 'Se ha cancelado el pedido n.º {order}',
    b: ['Hola, {name}:', 'El equipo de ShoeLab ha cancelado el pedido n.º {order} ({title}).', '%message', '{refund}', '{relist}'],
    c: 'Abrir Mi Vault',
  },
  admAuctionEnded: {
    s: 'La subasta de {title} ha terminado',
    b: ['Hola, {name}:', 'El equipo de ShoeLab ha cerrado la subasta de {title} en la que pujaste. Ha terminado sin venta: tu puja ya no cuenta y no tienes que pagar nada.',
      'Perdona las molestias. Hay muchos más pares esperándote en el Vault.'],
  },
  reportReceived: {
    s: 'Hemos recibido tu denuncia n.º {report}',
    b: ['Hola, {name}:', 'Gracias: hemos recibido tu denuncia sobre {what} ({reason}). Alguien de nuestro equipo revisa cada denuncia, normalmente en un plazo de dos días laborables, y te enviaremos nuestra decisión por correo.',
      'Las denuncias son confidenciales: no le decimos al miembro denunciado quién eres.'],
  },
  reportDecided: {
    s: 'Tu denuncia n.º {report}: nuestra decisión',
    b: ['Hola, {name}:', 'Hemos revisado tu denuncia sobre {what}.', '{outcome}', '%message', 'Gracias por ayudarnos a mantener el Vault seguro.'],
  },
  sReport: {
    s: '[REPORT] {kind}: {what}',
    b: ['Alguien ha denunciado algo en el Vault:', '%rows', '%message'],
    c: 'Abrir la consola del lab',
  },
  sTest: {
    s: '[TEST] Prueba de correo de ShoeLab',
    b: ['Esto es una prueba enviada desde /api/health?testmail=1.', 'Si estás leyendo esto, los correos de la web llegan a {to}.'],
  },

  /* ── ShoeLab news ─────────────────────────────────────────────────── */
  // the studio's own words ({subject}, {message}) inside the recipient's language
  news: { s: '{subject}', b: ["Hola, {name}:", '{message}', '{signoff}'], c: "Más información" },
  newsWelcome: { s: "Ya recibes las novedades de ShoeLab", b: ["Hola, {name}:", "¡Gracias! A partir de ahora te enterarás primero de las noticias de verdad: la fecha de reapertura, los nuevos tratamientos y lo nuevo del Vault. Sin spam, solo lo que merece un correo.", "Puedes darte de baja cuando quieras, con el enlace al final de cada correo de novedades o en tu cuenta.", '{signoff}'], c: "Abrir mi cuenta" },
  /* ── "Verträge hier kündigen" (§ 312k BGB) ─────────────────────────── */
  cancelReceived: { s: "Hemos recibido tu baja — {ref}", b: ["Hola, {name}:","Te confirmamos que recibimos tu baja el {at}. Esto es lo que nos enviaste:","%rows","{outcome}","¿No fuiste tú o cambiaste de idea? Responde a este correo.","{signoff}"] },
};
