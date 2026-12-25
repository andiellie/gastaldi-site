---
title: Hand2Hand
tagline: "Making peer-to-peer commerce safer, simpler and more transparent."
summary: "I designed a native marketplace app that turns chat chaos into a transparent, secure auction."
client: H2H
role: UI UX Design Lead
duration: 12 weeks
scope: High-traffic e-commerce
team: 5 designers
tags: ["E-commerce", "Mobile App", "Android"]
order: 1
flow: true
heroSlot: true      # reserva espacio para la foto principal; cuando la tengas: heroImage: /case-studies/hand2hand/portada.webp
cover: /case-studies/hand2hand/h2h-1.webp
cover2: /case-studies/hand2hand/h2h-3.webp
figma: "https://embed.figma.com/proto/aDVyWurL3rYNsUQ6tj6sdO/H2H-andy?node-id=1292-57380&p=f&viewport=286%2C-14%2C0.02&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1319%3A64211&page-id=2%3A4&embed-host=share"
---

## Overview

**Problem context.** Selling what we no longer use is an economic need, but it happens in improvised chats with no guarantees. Sellers receive 5 to 15 conversations for a single product, with the same questions repeated and offers lost between messages, and buyers can’t tell whether a stranger can be trusted. According to the eBay Consumer Barometer (November 2025), 64% of Mexicans would buy used items if the price and condition inspire trust: the demand is there, what’s missing is order and safety.

**Product introduction.** I designed H2H, a native Android app for person-to-person trading: an auction with the closeness of Facebook Marketplace and the safety of an escrow. The market sets the price in public, every user validates their identity and the payment is held inside the app until the buyer confirms delivery.

**My contribution.** I led the design team alongside 5 other designers for 12 weeks. I took part in several stages, starting with the competitive audit, and we rotated roles according to each person’s skills; I focused on defining flows and prototyping. My design goal was to bring order and trust back to peer-to-peer trading: selling shouldn’t feel like a full-time job, nor buying like a gamble.

## The challenge

We designed Hand2Hand for people who buy and sell second-hand items directly with each other: earning money from things they no longer need, or finding good prices. But the marketplaces we analyzed run on informal chats, unstructured negotiation and transactions between strangers. Sellers lose time on repetitive conversations; buyers lack the confidence to commit. Both sides need a transaction that feels simple, predictable and secure.

#### The design challenge had three levels:

**Clarity in chats between seller and buyer.** A single product can open dozens of conversations with the same questions and offers of every kind. We had to define a flow with a logical hierarchy, so users could tell at a glance what stage each transaction is in, whether they buy or sell a lot through the app, and so no chat goes unnoticed or gets lost.

**Transparent prices and offers.** On the most widely used marketplace in Latin America, offers arrive in private chats and are inconsistent. Other interested buyers can't see them, so nobody knows what the item is really worth: sellers can't set a clear value, and buyers can't tell how competitive their offer is. On top of that, direct sales and auctions shared the same space: in the usability tests we ran, people couldn't tell whether a product was negotiable or not before opening the listing. We had to make offers public so the value is set in plain sight, and make it clear from the card what can be negotiated, with color labels and real-time countdowns.

**A system that builds trust.** Unclear identities, unconfirmed payments and uncertain deliveries. We had to validate the identity of every user and offer a payment method that protects both sides.

## The defining design decision

The three problems had something in common: price and terms were negotiated in private, with no rules and no witnesses. We decided to make the process more transparent through the auction system.

- **Organized chats:** we organized chats with clear labels and a summary, so buyers and sellers know who they are talking to. People who buy or sell a lot often end up with confusing messages in their inbox. A subtle change that makes the difference.
- **From haggling to auction:** we turned haggling into an auction visible to all users.
- **More safety:** we designed a system built around user safety, one that grows through reputation.
- **Easy role switching:** moving from the buyer flow to the seller flow is very simple, with one account and without leaving the app.

It was a bet with a risk: people confusing auctions with direct sales. We found out while testing the prototype, and I solved it in the design (see Process).

<div data-slot="flow"></div>

## Process

We started from the real problems of buying and selling between people and narrowed down to a solution that could be tested and built on Android.

**Research.** I took charge of auditing the competition: I analyzed buying and selling apps such as Trendier, Gloset, Mercado Libre and eBay, among others, and drew on their user safety systems. At this stage I analyzed the flows to find patterns. With the team, we mapped the pain points of sellers and buyers: chat chaos, haggling and scams. Those three findings set what the app had to solve first.

**Definition and design.** We rotated roles according to each person’s skills, and I focused on defining flows and prototyping. I designed the app around a single account that switches between buyer and seller, a palette of violets and whites that conveys trust, and an interactive Figma prototype to walk through the complete flows.

**Visual identity.** The identity combines a logomark that looks like a hand with the app’s name. It was designed to stand out from existing marketplaces while inspiring trust through a modern look and a rounded typeface: the rounder a design is, the friendlier users perceive it to be.

**Testing and iteration.** I tested a low-fidelity prototype with 20 people to validate my flow. I asked questions like “Do you find it easy to buy in the app?”. In the tests, users confused direct sales with auctions. I solved it with color labels (red for “Ends in”, green for “Sale”) and real-time countdowns on every product card.

**What we learned.** Simplicity beats excessive functionality: what helped sellers most was order, not more features. That’s why we grouped messages by “Purchase” and “Sale”.

## The solution: the transparent auction

This is how I designed H2H to work:

- **If you sell,** you list your item as a direct sale or an auction and see the offers in one place, instead of dozens of chats.
- **If you buy,** you know who is selling (identity validated with INE/DNI) and how long the auction has left.
- **You always know what you’re looking at:** color labels and real-time countdowns tell a sale from an auction.
- **You pay inside the app:** no cash is handled, even for in-person handovers. The item is paid for in advance and the money is held until you confirm you received it.
- **If something goes wrong,** you can request a refund or call technical support to clear up your doubts.
- **Everything in order:** one account switches between buyer and seller, messages are grouped by “Purchase” and “Sale”, and “My Sales” and “My Purchases” keep your history.

### Key screens

The sample data and copy were refined in 2026 so that every screen follows the established rules.

**Logo.** The app’s name in a violet handwritten stroke, with a heart-shaped “2” that adds warmth to the brand.

<img src="/case-studies/hand2hand/h2h-2.gif" alt="Hand2Hand: animated logo" width="1296" height="1296" loading="lazy" decoding="async">

**The key screens of the app:**

- **Home.** Categories, a promotions banner and “Today’s auctions” to start exploring.
- **My account.** Profile with rating and reviews, plus access to personal information, account details, security, cards and address.
- **Messages.** Conversations split into Everything, Purchase and Sale tabs, with color labels (“Purchase” and a green “Sale”), an unread counter and the time of the last message.
- **Favorites.** Saved sales and auctions in separate tabs; auctions show the current bid and the “Ends in” countdown.
- **Auction.** “Today’s auctions” and all other auctions, with search, filters, current bid and time left.
- **My purchases.** History by date, with the status of each order (Delivered, Auctioned) and Everything, Purchase and Auction tabs.
- **My sales.** The same history from the seller’s side.
- **Help center.** Frequently asked questions by category, such as how to sell, how to buy, payment methods, how auctions work and how to make sure a seller is trustworthy.

<img src="/case-studies/hand2hand/h2h-3.webp" alt="Hand2Hand: key screens of the app" width="1302" height="2438" loading="lazy" decoding="async">

**App walkthrough.** From the user’s first touchpoints, through posting a new product and the saved addresses used in buyer–seller transactions, to the profile with settings, help and sign out.

<img src="/case-studies/hand2hand/h2h-4.gif" alt="Hand2Hand: app walkthrough" width="1440" height="1080" loading="lazy" decoding="async">

## Impact and results

It launched as a standalone mobile app with all the features implemented:

- **Adaptive interface:** role switching between buyer and seller with a clean look in violets and whites.
- **Traceable transactions:** 100% of operations are recorded in “My Sales” and “My Purchases”, with administrative control for recurring sellers.
- **Built-in trust:** identity validation and payments held inside the app.
- **Clarity in the catalog:** color labels and real-time countdowns.

**Verified metrics**

- **−40% in seller response time** after grouping messages by “Purchase” and “Sale”.

**What we didn’t measure.** Because it was a native app launched in Argentina in record time, the client wanted a finished product and did not give us access to download and usage statistics. That is why this case study includes no adoption metrics.

**What we did detect.** At least through user research we were able to identify two things: people tended to tap elements that weren’t clickable, and they reported wanting to verify their identity with other types of documents, not only INE or ID.

**What the research and testing told us before launch.** Not all users are used to auctions. That is why, for a second phase, I propose iterating on labels that mark products as “negotiable” or “not negotiable”, so sellers don’t receive unwanted messages from people who aren’t open to negotiating.

Onboarding flows tend to be less effective than expected, so we also considered launching a tutorial-style help section users can turn to when they don’t know how to use a feature. That way nobody gets lost in the app, and we avoid an annoying onboarding.
