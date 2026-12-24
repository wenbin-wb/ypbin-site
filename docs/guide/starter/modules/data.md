---
title: ypbin-starter-data
description: 数据访问 模块能力说明与配置参考。
---

# data — 数据访问

MyBatis-Plus 增强，引入即生效：

- 分页拦截器（默认单页上限 500 条，可配 `ypbin.data.max-limit`）。
- 实体继承 `BaseEntity` 即获得主键 `id`（Long）、`createUser/createTime/updateUser/updateTime` 审计字段、业务状态字段 `status`（默认 1 正常）与逻辑删除字段 `isDeleted`（列 `is_deleted`）。
- 主键雪花算法（`@TableId(type = ASSIGN_ID)`），并单独序列化为字符串防前端精度丢失；要全局改自增/UUID，配 `mybatis-plus.global-config.db-config.id-type`。
- 审计字段 INSERT/UPDATE 自动填充；操作人来源实现 `AuditorProvider` 扩展点（引入 security 后自动对接登录用户）。
- 业务状态：`status` 只表达启停等业务状态，默认 1 正常、0 禁用；逻辑删除仍由 `isDeleted` 表达，两者不要混用。
- 逻辑删除：`isDeleted` 带 `@TableLogic`，默认规则（0 未删/1 已删）开箱生效，删除转 UPDATE、查询自动过滤；不需要逻辑删除的表对应实体不继承 `BaseEntity` 或建表不加该列即可。
- 拦截器编排：多租户、数据权限等通过 `InnerInterceptorProvider` 按 order 贡献内部拦截器，顺序可控（租户/数据权限先于分页）。

**数据访问防护与审计（4.6.0）**

- **防全表更新/删除**：默认启用 `BlockAttackInnerInterceptor`（`ypbin.data.block-attack.enabled=true`），对缺少 WHERE 条件的 UPDATE/DELETE 直接拒绝。
- **乐观锁**：默认启用 `OptimisticLockerInnerInterceptor`（`ypbin.data.optimistic-locker.enabled=true`）；实体字段标注 `@Version` 后，更新时自动追加版本号条件，需检查更新影响行数处理并发冲突。
- **慢 SQL 审计**：默认启用（`ypbin.data.slow-sql.enabled=true`，`threshold-ms` 默认 `1000`）；超阈值时记录 WARN（`sqlId` 与耗时，不输出 SQL 文本），classpath 存在 `MeterRegistry` 时同时上报 `ypbin.data.sql.slow` 指标。
- **事务提交后执行**：注入 `TransactionAfterCommit`，调用 `execute(Runnable)`——当前存在活跃事务时在提交成功后执行（回滚不执行），无事务时立即执行，适用于发消息、清缓存等副作用。

```java
// 默认雪花 ID（Long），无需再声明 id 字段
public class Article extends BaseEntity {
    private String title;
}
```

**雪花 ID** `IdGenerator`：主动获取分布式唯一 ID（提前生成主键、订单号等）：

```java
long id = IdGenerator.nextId();
String idStr = IdGenerator.nextIdStr();
```

**字段加密**：敏感字段存库自动加密、读库自动解密，对业务透明。配置密钥后在字段上挂 TypeHandler：

```yaml
ypbin:
  data:
    encrypt:
      key: 1234567890abcdef   # AES 密钥，16/24/32 字节
```

```java
@TableField(typeHandler = EncryptTypeHandler.class)
private String idCard;   // 入库密文，查询回来自动解密
```

默认 AES-GCM 实现；需要国密/KMS 时实现 `FieldEncryptor` 覆盖默认 Bean。
