# Notices

## BanglaCRM
BanglaCRM is a modified version of **Twenty** (<https://github.com/twentyhq/twenty>), copyright Twenty.com, PBC and contributors.
The changes add a Bangla (bn-BD) translation, make Bangla the default interface language, replace Twenty's commercially licensed code (see below), and add this installation package.

- **Licence:** GNU Affero General Public License, version 3 (AGPL-3.0), with Twenty's additional permission (the "Twenty Application Exception"). The full licence text is in the `LICENSE` file of this package and of the source repository.
- **Source code (AGPL section 13):** the complete corresponding source code of this version is at <https://github.com/Rabbit-s-Hat/bangla-crm>. Each release is tagged `bangla-vX.Y.Z`, and the Docker image of a release carries the same version number.
- **No commercially licensed parts:** in Twenty, some source files carry an "Enterprise" licence header and are covered by the *Twenty.com Commercial License* instead of the AGPL. BanglaCRM removes all of them. Where the rest of the code needed something in their place, BanglaCRM uses its own code, written for BanglaCRM and published under the AGPL. Twenty's paid features (in-app billing, SSO, row-level permission rules, record sharing, audit logs and similar) are therefore not part of BanglaCRM. Record privacy works as follows: open objects are visible to every role that may read them, and private objects (for example workflow runs) show each member the records they created. The commercial licence text at the end of `LICENSE` comes from Twenty and applies to none of the files in BanglaCRM.

## Trademarks
"Twenty" and the Twenty logo are trademarks of Twenty.com, PBC (see `TRADEMARK.md` in the source repository). BanglaCRM is an independent product **built on Twenty**. It is **not** affiliated with or endorsed by Twenty.com, PBC.

## Third-party components used by this package
| Component | Licence |
|---|---|
| PostgreSQL (`postgres` image) | PostgreSQL Licence |
| Redis (`redis` image, version 7) | BSD-3-Clause |
| Caddy (`caddy` image, cloud installs only) | Apache-2.0 |
| Docker / Docker Compose | Apache-2.0 (Docker Desktop has its own licence terms) |

Other open-source libraries included in the BanglaCRM image keep their own licences. See the source repository for details.
