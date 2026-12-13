# Verify donation notifications before relying on them

Status: Proposed
Priority: P1

## Why

The handler places submitted fields in mail without establishing authenticity. A received email alone is insufficient evidence of a donation.

Start with [PayYoomoneyNotification.php](../../public/PayYoomoneyNotification.php).

## Open questions

What verification and delivery guarantees does the owner require?

## Acceptance

Use synthetic offline fixtures and a mail sink. Confirm invalid, repeated and malformed notifications cannot produce trusted confirmations. Never contact production.
