# External integrations

Only public variable names belong in examples. Cross-check
[declarations](../src/env.d.ts) and [.env.example](../.env.example).
Values referenced by browser code can end up in generated output.

## Donation flow

1. [Support cards](../src/components/Support) supply a donation label.
   [Action details](../src/components/Action/Action.astro) pass the event
   slug for Target and Active entries. Consider the effect on reporting
   before changing a slug or a team label.
2. [PayYoomoney](../src/components/Pay/PayYoomoney.tsx) reads
   `PUBLIC_YOOMONEY`. The form posts to the YooMoney quickpay confirmation
   endpoint with receiver, label, form type and selected amount.
   [NavSupport](../src/components/Header/NavSupport.tsx) also links directly
   to the configured recipient.
3. [The PHP notification handler](../public/PayYoomoneyNotification.php)
   reads POST fields and calls mail. It includes the received hash in the
   message. The file does not establish notification authenticity. Never
   count a message alone as proof of payment. Host configuration and mail
   delivery cannot be inferred from the file.

For review inspect the built form, labels, amount controls and links locally.
Do not submit a payment, call a live handler, send email or record a real
recipient or notification payload. A build without variables can pass while
the payment destination is unusable. Escalate release configuration to the owner.

[GitHub funding metadata](../.github/FUNDING.yml) also lists Patreon.
On 2026-12-13 the owner indicated that the link is probably outdated.
Leave it out of visitor recommendations until the owner confirms its status.

## Analytics and media

[BaseLayout](../src/layouts/BaseLayout.astro) conditionally initializes Yandex
Metrika from `PUBLIC_YANDEX_METRIKA` and includes a noscript tracking image.
Check the absent-variable case without real identifiers. Review both branches
when changing consent or loading behavior.

[Event video rendering](../src/components/Action/Action.astro) uses astro-embed
for YouTube and a lazy iframe for recognized VK video URLs. Inspect the
generated URL, title, layout and fallback link without relying on third-party
availability. Static verification cannot confirm remote playback.
