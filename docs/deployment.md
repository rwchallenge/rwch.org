# Release boundaries

The owner confirmed on 2026-12-13 that Docker is for local testing only.
The owner manually uploads the contents of dist. Automated deployment is
planned. [GitHub Actions](../.github/workflows/check.yml) checks pushes and
pull requests. A green run alone does not publish a release.

## Before an authorized release

1. Confirm the intended revision and scope with the owner. Use the pinned
   toolchain, prepared photos and [verification sequence](testing.md).
2. Confirm the two [public settings](integrations.md) in the release build
   environment before building. Have the owner check the recipient privately.
   Never copy a variable file, repository metadata or originals into dist.
3. Inspect the artifact, including robots.txt, sitemap files, generated
   pages, hashed assets and the PHP notification handler. Preview the site
   and inspect changed routes. Static preview cannot validate PHP execution.
4. Establish the previous good artifact, hosting destination, PHP handling
   and a rollback procedure with the owner before upload. Host, transfer
   method, server version, mail setup and rollback commands remain unknown.
5. The owner performs the manual upload. Check the deployed routes and
   assets without payments. Record the deployed revision and exceptions.
   On failure notify the owner and use only the agreed rollback procedure.

## Questions for the owner before release

- Which host, delivery method and destination are current?
- Which PHP version handles notifications and which callback path is configured?
- How can the owner confirm mail delivery without a live payment?
- Where is the last verified artifact and who can authorize and perform rollback?

Keep access details and sensitive configuration in private operational notes.

## Local Docker

[Dockerfile](../Dockerfile) copies dist into the Apache web root. Build the
site first. Avoid sending a working checkout containing private material as
a Docker build context. The repository has no .dockerignore. Avoid building
from the checkout root. Use a disposable directory containing only the
Dockerfile and the verified dist tree. Keep local tests isolated from public
traffic and real mail delivery.

The image uses php:7.2-apache. [PHP lists 7.2 as unsupported since
30 November 2020](https://www.php.net/eol.php). Propose a separate local
runtime upgrade and a mail-isolated handler test. This observation says
nothing about the production PHP version.
