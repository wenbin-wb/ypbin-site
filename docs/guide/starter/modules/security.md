---
title: ypbin-starter-security
description: 认证授权 模块能力说明与配置参考。
---

# security — 认证授权

基于 Sa-Token 封装：

- **全局拦截器**：Servlet Web 环境下自动注册一个 `SaInterceptor`，**做什么由两个开关决定**（见下）。默认拦截 `/**`，放行 `ypbin.security.excludes`；检测到 api-doc 时自动放行 Swagger/`doc.html`/`v3/api-docs`/`webjars` 等文档路径。

```yaml
ypbin:
  security:
    interceptor: true            # 是否执行全局「登录态」校验（默认开）
    annotation-check: true       # 是否执行方法级注解鉴权（@SaCheckPermission 等，默认开）
    includes: ["/**"]            # 拦截路径
    excludes: ["/login", "/captcha"]   # 放行路径（无需登录）
    exclude-api-doc: true        # 有 SpringDoc 时自动放行文档路径（默认开）
```

**路径归一化与绕过防护（4.5.0）**：管理端点守卫（`ypbin.security.management.*`）使用统一 `PathNormalizer` 判定路径（解码、折叠点段、剥离矩阵参数），`/%61ctuator/env`、`/actuator;x=1/heapdump` 等编码或矩阵参数绕过形态不再命中公开/豁免规则；不可信路径按 fail-closed 处理。

**登录校验与注解鉴权是两个独立开关**：`interceptor` 只管 `StpUtil.checkLogin()`，`annotation-check` 只管方法上的 `@SaCheckPermission` / `@SaCheckRole` / `@SaCheckLogin`。**微服务下游服务**（没有 Sa-Token 会话、身份来自网关注入的身份头）应配 `interceptor: false` 而保留 `annotation-check: true`（默认）——这样既不会因登录校验必然失败而 401，注解鉴权又真的生效；两者都设为 `false` 时不注册任何拦截器。

> **升级提示**：在更早的版本里这两件事共用一个开关，下游关掉登录校验会把注解鉴权一起关掉（权限码变成装饰性的）。若你的服务此前配的是 `interceptor: false`，升级后注解鉴权会**开始生效**——请确认已开启 `ypbin.security.identity.enabled=true`（或单体模式有会话）且权限数据已配齐，否则原本「能调用」的端点会开始返回 401/403。

- `LoginHelper`：`login(userId)` / `getUserId()` / `logout()`，统一以 `Long` 用户 ID 进出。
- `UserContext` + `LoginUser`：当前登录用户门面，登录时 `setLoginUser` 存会话，任意层 `getLoginUser`/`getUserId`/`getUsername`/`getTenantId`/`getClientId`/`getClientType`/`getAuthType` 读取。
- 登录客户端：`LoginClientProvider` 提供客户端配置，`LoginHelper.login(userId, LoginClientRequest)` 按客户端独立策略登录；starter 提供配置文件版默认实现，admin 有客户端管理表时实现 Provider 覆盖即可。

**登录客户端策略**：适合后台、App、小程序、开放 API 等不同入口配置不同 token 有效期、活跃超时、多端并发和登录方式。starter 只提供运行时抽象，不内置 admin 表和页面。

```yaml
ypbin:
  security:
    client-enabled: true
    default-client-id: web-admin
    clients:
      - client-id: web-admin
        client-type: WEB
        auth-types: [ACCOUNT, PHONE, EMAIL]
        timeout: 86400              # Token 固定有效期(秒)，为空使用 sa-token 全局配置
        active-timeout: 1800        # 活跃超时(秒)，为空使用 sa-token 全局配置
        concurrent: true            # 是否允许同账号多端同时登录
        share: false                # 多端登录是否共享同一个 token
        max-login-count: -1         # 同账号最大登录数量，-1 不限制
        replaced-range: ALL_DEVICE_TYPE
        replaced-login-exit-mode: OLD_DEVICE
        overflow-logout-mode: KICKOUT
        enabled: true
```

登录流程示例：

```java
LoginClientRequest clientReq = new LoginClientRequest(req.getClientId(), req.getAuthType());
clientReq.setClientSecret(req.getClientSecret());      // 浏览器端可不传；服务端/开放平台可启用
clientReq.setDeviceId(req.getDeviceId());              // App/多设备场景可传
LoginClient client = LoginHelper.login(userId, clientReq);

LoginUser user = new LoginUser(userId, username);
user.setClientId(client.getClientId());
user.setClientType(client.getClientType());
user.setAuthType(clientReq.getAuthType());
UserContext.setLoginUser(user);
```

admin 接数据库客户端管理时，只需实现：

```java
@Component
public class DbLoginClientProvider implements LoginClientProvider {
    @Override
    public Optional<LoginClient> findByClientId(String clientId) {
        // 从 sys_client 查询并转换为 LoginClient
    }
}
```

**登录回验（可选）**：实现并注册 `LoginVerifyProvider` 后，每次登录成功（Sa-Token 已落库会话后）自动回调 `verify(loginId, loginType)` 做二次校验（如禁用账号、风控拦截）；回验失败会**先回收刚建立的 token/会话再抛异常**，杜绝"幽灵登录态"。`LoginHelper.login(...)` 与 Sa-Token 直接登录都会触发。

**Token 续期**：Sa-Token 是「续期」机制，不是 OAuth2 的 access+refresh 双令牌——不换 token，延长现有 token 有效期。两层超时：

```yaml
sa-token:
  timeout: 2592000          # 固定有效期(秒)，30 天，到点必过期
  active-timeout: 1800      # 活跃超时(秒)，30 分钟无操作则冻结
  auto-renew: true          # 活跃用户自动续期（开启后通常无需手动续）
```

开了 `auto-renew` 后活跃用户的 token 自动续期，一般不用手动调。需要显式控制或查剩余时长时用 `LoginHelper`：

```java
long timeout = LoginHelper.getTokenTimeout();          // 剩余有效期(秒)，-1 永不过期
long active = LoginHelper.getTokenActiveTimeout();     // 距被冻结剩余(秒)
LoginHelper.renewTimeout(3600);                        // 手动重设有效期
LoginHelper.updateLastActiveToNow();                   // 续活跃，避免被冻结
SaTokenInfo info = LoginHelper.getTokenInfo();         // token 完整信息
```

> 需要开放平台级 access+refresh 双令牌，才引 `sa-token-oauth2`；后台管理系统用上面的续期即可，不必上 OAuth2。
- 权限数据源：实现 `PermissionProvider` 提供用户的权限码与角色码，框架自动适配为 Sa-Token 的 `StpInterface`，无需直接依赖 Sa-Token API。

获取当前登录人信息：

```java
// 登录成功后写入完整用户信息到会话
LoginUser user = new LoginUser(userId, "tom");
user.setNickname("汤姆");
user.setTenantId(1001L);
user.setDeptId(8L);
user.setRoles(Set.of("admin"));
UserContext.setLoginUser(user);

// 之后任意层读取
Long userId = UserContext.getUserId();                 // 当前用户 ID（来自 Sa-Token 登录态）
Optional<LoginUser> current = UserContext.getLoginUser(); // 完整登录用户信息
Optional<String> name = UserContext.getUsername();     // 用户名
Optional<Long> tenant = UserContext.getTenantId();     // 租户 ID
Optional<String> clientId = UserContext.getClientId(); // 客户端 ID
UserContext.setAttribute("postId", 66L);               // 业务自有字段另存
Optional<Long> post = UserContext.getAttribute("postId", Long.class);
```

```java
@Component
public class MyPermissionProvider implements PermissionProvider {
    @Override
    public List<String> getPermissions(Object loginId, String loginType) {
        return permissionService.listByUserId(Long.valueOf(loginId.toString()));
    }
}
```

引入本模块后会自动对接 data 的审计字段（审计人经 `UserContext` 双形态取值：微服务身份头优先、Sa-Token 会话回退，两种部署形态下都能填充 createUser/updateUser，微服务形态不会恒空）。

**密码编码器** `PasswordEncoderUtil`：BCrypt 加密（自带随机盐），校验用 `matches` 而非比较密文：

```java
String hash = PasswordEncoderUtil.encode(rawPassword);
boolean ok = PasswordEncoderUtil.matches(rawPassword, hash);
```

**密码安全策略**：复杂度校验 + 错误锁定的运行时能力。starter 提供能力与扩展点，不内置策略配置表；策略来源可用配置文件，也可由业务系统实现 `PasswordPolicyProvider` 从配置中心/数据库读取，支持后台可视化调整。

```yaml
ypbin:
  security:
    password:
      min-length: 8               # 最小长度
      max-length: 32              # 最大长度
      require-digit: true         # 必须含数字
      require-letter: true        # 必须含字母
      require-uppercase: false    # 必须含大写
      require-symbol: false       # 必须含特殊字符
      require-lowercase: false    # 必须含小写
      allow-contain-username: false  # 是否允许含用户名（含反序）
      error-lock-count: 5         # 登录错误锁定阈值，0=不锁定
      lock-minutes: 15            # 账号锁定时长(分钟)
      expiration-days: 0          # 密码有效期(天)，0=永不过期
      expiration-warning-days: 0  # 到期提醒天数，0=不提醒
      history-count: 0            # 历史密码不可重复次数，0=不校验
```

> 策略每次实时读取：配置文件方式改 yml 需重启生效；若 admin 实现 `PasswordPolicyProvider` 从数据库读，则后台改配置即时生效，无需重启。

复杂度校验用 `PasswordValidator`（改密/注册时）：

```java
PasswordCheckResult result = passwordValidator.check(rawPassword, username);
if (!result.passed()) {
    throw new BusinessException(result.message());
}
```

错误锁定用 `PasswordAttemptLimiter`（登录流程）。账号标识大小写归一，失败计数按**双维**同步叠加：`(账号, IP)` 单维与**账号全局维**（同一次失败两维都 +1），任一维度达到阈值即锁定；账号维锁定时长更长（单维的固定倍数，默认 3 倍），轮换 IP 无法绕过：

```java
limiter.checkLocked(username, ip);        // 登录前：已锁定抛 AccountLockedException
if (!PasswordEncoderUtil.matches(raw, hash)) {
    limiter.recordFailure(username, ip);  // 密码错误：计数 +1，本次即达阈值则直接抛锁定
    throw new BusinessException("用户名或密码错误");
}
limiter.reset(username, ip);              // 登录成功：清除计数
```

后台/前端可查锁定状态与解锁：

```java
LockStatus status = limiter.getLockStatus(username, ip); // 是否锁定/失败次数/剩余次数/剩余解锁秒数
limiter.unlock(username);                                // 管理员解锁：清除该账号全部维度（无需知道被哪些 IP 锁）
```

判定以账号全局维优先（账号维达阈值即视为锁定，即使当前 IP 维度未达；`getLockStatus` 反映两维中的更高者）。计数默认存 Redis（有 Redis 时自动用，多节点共享）、否则内存，锁定时长即计数键 TTL、到期自动解锁：账号维键 TTL 为配置锁定时长的 **3 倍**（更长），`(账号, IP)` 维按配置锁定时长。

密码有效期用 `PasswordExpiration`（纯计算，"强制改密"的登录拦截编排由业务侧结合用户表的最后改密时间实现）：

```java
boolean expired = passwordExpiration.isExpired(user.getPwdResetTime());   // 是否已过期
boolean warn = passwordExpiration.shouldWarn(user.getPwdResetTime());     // 是否进入到期提醒窗口
long days = passwordExpiration.remainingDays(user.getPwdResetTime());     // 距过期剩余天数
```

历史密码不重复（`historyCount`）由 starter 提供策略值，历史密码表与比对由 admin 侧实现。

**在线用户**：基于 Sa-Token 会话枚举在线登录记录，支持查询与强制下线。表与页面归 admin，starter 提供运行时 `OnlineUserService`：

```java
@Autowired
private OnlineUserService onlineUserService;

List<OnlineUser> all = onlineUserService.list();          // 全部在线（一个 token 一条）
List<OnlineUser> hit = onlineUserService.list("张三");     // 按用户名/昵称过滤
onlineUserService.kickoutByToken(token);                  // 踢某个登录设备
onlineUserService.kickoutByUserId(userId);                // 踢某用户全部设备
```

用户名/昵称/租户/客户端等展示字段来自登录时写入会话的 `LoginUser`；IP/浏览器/操作系统/登录时间为可选，登录成功时用 `OnlineUserHelper.record(ip, browser, os)` 记录即可在列表展示：

```java
LoginHelper.login(userId, clientReq);
UserContext.setLoginUser(loginUser);
OnlineUserHelper.record(ip, browser, os);   // 可选：记录终端信息供在线列表展示
```

## 微服务身份头模式（identity）

微服务架构下服务间不各自校验 token，由**网关统一校验并签发可信身份头**，下游服务从身份头构建当前用户：

- `IdentityHeaders`：身份头常量（`X-User-Id`/`X-User-Name`/`X-Tenant-Id`/`X-Dept-Id`/`X-Roles`），网关签发与下游读取共用。
- `IdentityHeaderFilter`：Servlet 服务装配，解析身份头构建 `LoginUser` 写入 `IdentityContext`，请求结束清理。开关 `ypbin.security.identity.enabled`（**默认关闭**——安全默认：仅当服务位于可信网关之后、且网关负责清洗外部头并签发内部身份头时显式开启，避免外部伪造 `X-User-Id` 直达业务服务被当作已认证用户）。
- 畸形头容错：`Long` 型身份头（userId/tenantId/deptId）解析失败按"该字段缺失"处理，仅记 debug、不中断请求。
- `IdentityContext`：当前用户上下文（ThreadLocal），提供 `getUserId()`/`getUsername()`/`getTenantId()`/`isLogin()`（均返回 `Optional`）。
- `IdentityStpLogic`：`identity.enabled=true` 时把身份头接进 Sa-Token 的账号解析（当前请求身份的 token 值即账号标识，不访问 token 存储），使 `@SaCheckPermission` 等**注解鉴权在没有 Sa-Token 会话的下游服务里也能正确判定**；权限数据仍由宿主的 `PermissionProvider` 提供，平台超管约定的 `*:*:*` 会被归一为 Sa-Token 官方通配符 `*`。该模式的能力边界：按 token 反查的 API 只认与当前请求身份一致的 token；无活跃续期（`renewTimeout` 在有身份无会话时抛异常）；`@SaCheckSafe` 一律拒绝（fail-closed）；`logout` 不影响登录态。

```yaml
ypbin:
  security:
    identity:
      enabled: true            # 是否装配身份头过滤器（默认关闭，需显式开启）
```

```java
// 微服务下游读取当前用户（身份头模式）
Long userId = IdentityContext.getUserId().orElse(null);
```

> 与单体 `UserContext`（sa-token 会话）职责对等但实现无关：微服务版依赖网关签发的可信头，不依赖 sa-token 会话。单体应用继续用 `UserContext`，微服务应用用 `IdentityContext`。

## 平台访问控制（platform）

`@PlatformAccess` 标注平台级接口（仅平台用户可访问，租户用户禁止）：

- 切面经 `UserContext` 双形态取当前用户（微服务身份头优先、Sa-Token 会话回退，两种部署形态都能取到真实 userId），再经 `PlatformUserChecker` SPI 判定是否平台用户；未登录或非平台用户抛 403。
- `PlatformUserChecker` 默认拒绝（fail-closed，未实现 SPI 时 `@PlatformAccess` 资源全部拒绝；未登录直接 403、不把 null 交给判定器，避免默认实现误放行），业务方实现并注册为 Bean 即启用严格校验。

```yaml
ypbin:
  security:
    platform:
      enabled: true            # 是否装配平台访问切面（默认开）
```

```java
// 业务方实现平台用户判定（admin 示例：查 sys_user.user_type = PLATFORM）
@Service
public class SysPermissionServiceImpl implements PlatformUserChecker {
    @Override
    public boolean isPlatformUser(Long userId) {
        // 查询用户类型，返回是否为平台用户
        return ...;
    }
}

// 标注平台级接口
@RestController
@RequestMapping("/system/menu")
@PlatformAccess
public class SysMenuController { ... }
```
