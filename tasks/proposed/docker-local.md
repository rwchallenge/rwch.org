# Update local PHP and isolate the Docker context

Status: Proposed
Priority: P2

## Why

The local image uses unsupported PHP 7.2 and the checkout lacks a .dockerignore.

Start with [Dockerfile](../../Dockerfile).

## Open questions

Which supported runtime should local tests target?

## Acceptance

Inspect a synthetic context containing dummy private paths. Only intended release files may enter the build. Test locally with outbound mail disabled.
