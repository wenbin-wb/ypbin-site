---
title: Release Status
description: Version status of the three ypbin products and the ypbin-starter release history.
---

# Release Status

## Version status

| Product | Channel | Version | Status |
| --- | --- | --- | --- |
| ypbin-starter | Stable | `v@STARTER_VERSION@` | Released; use for production integrations |
| ypbin-admin | Development | `@ADMIN_VERSION@` | Not yet a stable release; built on starter `@STARTER_VERSION@` |
| ypbin-admin-ui | Private | `@ADMIN_UI_VERSION@` | Workspace-only version; not a public npm stable package |

## Release history

| Version | Date | Highlights |
| --- | --- | --- |
| v4.6.0 | 2026-12-22 | Data/CRUD hardening (block-attack, optimistic lock, slow-SQL audit, transaction-after-commit, unique check, batch delete/status endpoints), cache SCAN prefix delete and pipeline batch read/write, `StateMachine`, message template renderer, SSE Last-Event-ID replay, gateway access log, web request-id MDC and security headers, `BeanDiffUtils`; constant-time Feign token compare and AI property binding fixes |
| v4.5.0 | 2026-12-22 | Security and boundary fixes: unified path normalization for management endpoints/sign/blocklist/gateway, tenant/data-permission/cache/scheduling/storage/SSE fixes; `ypbin.ai.enabled` umbrella switch covers all AI modules; `ypbin.xxl-job.glue-enabled` defaults to `false`; `ypbin.mqtt.time-to-wait` added |
| v4.4.1 | 2026-11-07 | Tenant INSERT compatibility fix: explicit `tenant_id` equal to the current context is preserved, unequal values are still rejected |
| v4.4.0 | 2026-11-06 | Client IP resolution (`ClientIpResolver`), trusted-proxy settings, access-blocklist decoupling, error-code and AI timeout fixes (#140–#162) |
| v4.3.0 | 2026-11-05 | Access blocklist with auto-ban (`ypbin.security.blocklist`), zero-config local storage source, 13 fixes and conventions (#128–#139, #113) |
| v4.2.1 | 2026-10-20 | Fix startup OOM in `BaseEnum` zero-hit diagnostic scan (bounded scan, skip third-party classes, `ypbin.data.base-enum.empty-scan-diagnostic`) |
| v4.2.0 | 2026-10-20 | Backports from admin/iot: cache `getOrLoad` overload without `Class`, `KeyedWarnThrottled`, clock constructor for `WarnThrottled`; backwards compatible |
| v4.1.0 | 2026-10-19 | Remote log/track ingest SPIs, issues #100–#107 and tech-debt cleanup; backwards compatible |
| v4.0.0 | 2026-10-17 | Breaking release (cache/messaging/tools): `DistributedLockAspect` constructor, `LockService#renew`, `SseFanoutSubscriber` constructor/codec ownership, `MultiLevelCacheAutoConfiguration#cacheService` signature; see upstream CHANGELOG for migration steps |
| v3.1.0 | 2026-09-14 | Engineering governance and hardening: null-safety analysis covers every module, log-injection guard added, CodeQL alerts reduced to zero; dependency baseline refreshed (Testcontainers 2.0, Error Prone 2.50, NullAway 0.14) |
| v3.0.0 | 2026-09-13 | Platform baseline: JDK 21 + Spring Boot 4.1 + Jackson 3 (Jackson 2 removed from the runtime); tenant isolation fails closed, gateway auth exclusions narrowed, Feign timeouts injected by default, project generator and test harness added |
| v2.2.1 | 2026-09-07 | SSE subscription/`userId` resolution accepts the gateway identity-header form — the microservice downstream real-time push can subscribe again |
| v2.2.0 | 2026-09-05 | Centralized scheduling: XXL-JOB executor wiring added, business jobs move from the built-in scheduler to the XXL-JOB center |
| v2.1.1 | 2026-09-04 | Microservice fixes: Jackson 3 timestamp alignment, unified `FeignResponses` parsing, WebFlux gateway assembly fix, release pipeline fix |
| v2.1.0 | 2026-09-01 | Microservice identity-header context and `@PlatformAccess` in starter; declarative cache eviction and permanent cache mode; `UserContext` facade; Feign header/tenant propagation |
| v2.0.0 | 2026-08-31 | Breaking release: `BaseController` removed — request context moves to `WebRequestUtils`, current user to `UserContext`, responses to the `R` static factories |
| v1.4.0 | 2026-08-28 | Java 21 + Spring Boot 4.1.0 baseline; AI conversation module; annotation-driven sensitive-word filtering; AI usage listener and actuator self-diagnosis |
| v1.3.0 | 2026-08-14 | Cron validation, license online-verification failure policy, dynamic social sign-in registration, captcha resource self-healing, wider unit coverage |
| v1.2.0 | 2026-08-07 | `@LogMask` field masking, access-log aspect rework, license online verification hardening, SSE heartbeat keep-alive |
| v1.1.0 | 2026-08-06 | Commercial license module (SM2/SM4/SM3 signing and verification) plus SSE security hardening |
| v1.0.0 | — | First stable release: out-of-the-box starter set for monolith and microservice use, published to Maven Central (`cn.ypbin`) |

The version-status table above is kept aligned with the Chinese [release status](/releases) page (Chinese docs available), whose release metadata is verified against the corresponding repository root configuration and `CHANGELOG.md` and synced automatically from the upstream release pipeline.

## Version conventions

This site always distinguishes stable releases, development snapshots and private workspace versions. Documentation examples default to stable dependencies; SNAPSHOT versions appear only in cross-repository development notes. ypbin-starter releases and this page are kept in sync automatically from the upstream release pipeline.

Also available in: [Chinese (Simplified)](/releases)
