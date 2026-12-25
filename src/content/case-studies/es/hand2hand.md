---
title: Hand2Hand
tagline: "Comercio entre personas, seguro y transparente."
summary: "Diseñé una app nativa de compraventa que convierte el caos de los chats en una subasta transparente y segura."
client: H2H
role: Líder de diseño UI UX
duration: 12 semanas
scope: E-commerce de alto flujo
team: 5 diseñadores
tags: ["E-commerce", "Mobile App", "Android"]
order: 1
heroSlot: true      # reserva espacio para la foto principal; cuando la tengas: heroImage: /case-studies/hand2hand/portada.webp
cover: /case-studies/hand2hand/h2h-1.webp
cover2: /case-studies/hand2hand/h2h-3.webp
figma: "https://embed.figma.com/proto/aDVyWurL3rYNsUQ6tj6sdO/H2H-andy?node-id=1292-57380&p=f&viewport=286%2C-14%2C0.02&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1319%3A64211&page-id=2%3A4&embed-host=share"
---

## Descripción general

**Contexto del problema.** Vender lo que ya no usamos es una necesidad económica, pero se hace en chats improvisados y sin garantías. Quien vende recibe entre 5 y 15 conversaciones por un solo producto, con las mismas preguntas repetidas y ofertas que se pierden entre mensajes, y quien compra no sabe si puede confiar en un desconocido. Según el Barómetro de consumo de eBay (noviembre de 2025), el 64% de los mexicanos compraría artículos usados si el precio y el estado del producto generan confianza: la demanda existe, lo que falta es orden y seguridad.

**Presentación del producto.** Diseñé H2H, una app nativa para Android de compraventa entre personas: una subasta con la cercanía de Facebook Marketplace y la seguridad de un depósito en garantía. El mercado fija el precio a la vista de todos, cada usuario valida su identidad y el pago se retiene dentro de la app hasta que el comprador confirma la entrega.

**Participación personal.** Lideré el equipo de diseño junto con otros 5 diseñadores durante 12 semanas. Participé en varias etapas, empezando por la auditoría competitiva, y rotamos roles según las habilidades de cada quien; yo me enfoqué en definir los flujos y prototipar. Mi objetivo de diseño fue devolver orden y confianza a la compraventa: que vender no se sintiera como un trabajo de tiempo completo ni comprar como una apuesta.

## El reto

Diseñamos Hand2Hand para quienes compran y venden artículos de segunda mano directamente entre personas: ganar dinero con lo que ya no usan o encontrar buenos precios. Pero los marketplaces que analizamos funcionan con chats informales, negociaciones sin estructura y transacciones entre desconocidos. El vendedor pierde tiempo en conversaciones repetidas; el comprador no tiene la confianza para decidirse. Ambos necesitan una transacción simple, predecible y segura.

El desafío de diseño tenía tres niveles:

**Claridad en los chats entre vendedor y comprador.** Un solo producto puede abrir decenas de conversaciones con las mismas preguntas y ofertas de todo tipo. Teníamos que definir un flujo con una jerarquía lógica, en el que el usuario supiera de inmediato en qué etapa está cada operación, ya sea que compre o venda mucho por la app, y en el que ningún chat pasara desapercibido o se perdiera.

**Precios y ofertas transparentes.** En el marketplace más usado de Latinoamérica las ofertas llegan por chats privados y son inconsistentes. Los demás interesados no las ven, así que nadie sabe cuánto vale realmente el artículo: el vendedor no puede fijar un valor con claridad y el comprador no sabe qué tan competitiva es su oferta. A esto se sumaba que venta directa y subasta convivían en el mismo espacio: en las pruebas de usabilidad que hicimos, la gente no distinguía cuándo un producto era negociable y cuándo no antes de abrir la publicación. Teníamos que hacer públicas las ofertas para que el valor se forme a la vista de todos, y dejar claro desde la tarjeta qué se puede negociar, con etiquetas de color y contadores de tiempo real.

**Un sistema que generase confianza.** Identidades poco claras, pagos sin confirmar y entregas inciertas. Teníamos que validar la identidad de todos los usuarios y ofrecer un método de pago que protegiera a ambas partes.

## La decisión de diseño clave

Los tres problemas tenían una raíz común: el precio y las condiciones se negociaban en privado, persona por persona, sin reglas ni testigos. Decidimos mover esa negociación a un espacio público y con tiempo límite: la subasta transparente.

- **Menos ruido:** en lugar de 20 personas preguntando “¿cuánto es lo menos?”, el mercado dicta el valor real a la vista de todos.
- **Sin regateo privado:** el precio se forma con ofertas visibles, no con “precios base” irrisorios.
- **Más confianza:** cero anonimato y reglas claras para ambas partes.

Era una apuesta con un riesgo: que la gente confundiera subasta y venta directa. Lo descubrimos probando el prototipo, y yo lo resolví en el diseño (ver Proceso).

## Proceso

Partimos de los problemas reales de comprar y vender entre personas y fuimos acotando hasta una solución que se pudiera probar y construir en Android.

**Investigación.** Hicimos una auditoría competitiva y mapeamos los puntos de dolor del vendedor y del comprador: el caos de chats, el regateo y las estafas. Esos tres hallazgos fijaron lo que la app tenía que resolver primero.

**Definición y diseño.** Rotamos los roles según las habilidades de cada quien, y yo me enfoqué en definir los flujos y prototipar. Diseñé la app con una sola cuenta que alterna entre comprador y vendedor, una paleta de violetas y blancos que transmite confianza y un prototipo interactivo en Figma para recorrer los flujos completos.

**Pruebas e iteración.** Al probar el prototipo, los usuarios confundían las ventas directas con las subastas. Lo resolví con etiquetas de color (rojo para “Finaliza en”, verde para “Venta”) y contadores de tiempo real en cada tarjeta de producto.

**Qué aprendimos.** La simplicidad vence a la funcionalidad excesiva: lo que más ayudó a los vendedores fue ordenar, no agregar. Por eso agrupamos los mensajes por “Compra” y “Venta”.

## La solución: la subasta transparente

Así diseñé que se use H2H:

- **Si vendes,** publicas tu artículo como venta directa o como subasta y ves las ofertas en un solo lugar, en vez de decenas de chats.
- **Si compras,** sabes quién vende (identidad validada con INE/DNI) y cuánto falta para que termine la subasta.
- **Siempre sabes qué estás viendo:** etiquetas de color y contadores de tiempo real distinguen una venta de una subasta.
- **Pagas dentro de la app:** no se maneja efectivo, aunque la entrega sea en persona. El artículo se paga por adelantado y el dinero se retiene hasta que confirmas que lo recibiste.
- **Si algo sale mal,** puedes pedir una devolución o llamar a soporte técnico para aclarar tus dudas.
- **Todo en orden:** una misma cuenta alterna entre comprador y vendedor, los mensajes se agrupan por “Compra” y “Venta”, y “Mis Ventas” y “Mis Compras” guardan tu historial.

<img src="/case-studies/hand2hand/h2h-2.gif" alt="Hand2Hand: flujo de la app" width="1296" height="1296" loading="lazy" decoding="async">

<img src="/case-studies/hand2hand/h2h-3.webp" alt="Hand2Hand: captura de la app" width="1302" height="2438" loading="lazy" decoding="async">

<img src="/case-studies/hand2hand/h2h-4.gif" alt="Hand2Hand: demostración de la app" width="1440" height="1080" loading="lazy" decoding="async">

## Los resultados

Esto es lo que construimos y lo que logramos medir.

**Funcionalidades implementadas**

- **Interfaz adaptativa:** cambio de rol entre comprador y vendedor con una estética limpia, en violetas y blancos.
- **Transacciones rastreables:** el 100% de las operaciones queda registrado en “Mis Ventas” y “Mis Compras”, con control administrativo para quien vende de forma recurrente.
- **Confianza integrada:** validación de identidad y pago retenido dentro de la app.
- **Claridad en el catálogo:** etiquetas de color y contadores de tiempo real.

**Métricas comprobadas**

- **−40% en el tiempo de respuesta de los vendedores** al agrupar los mensajes por “Compra” y “Venta”.
