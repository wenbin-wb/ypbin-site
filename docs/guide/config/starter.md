---
title: Starter 配置参考
description: ypbin-starter 全量配置项、默认值、启用条件与生产注意。
---

# Starter 配置参考

本页由 starter 构建产物中的 configuration-metadata 生成，覆盖 **488** 个配置项，其中 `ypbin.*` 435 项、宿主标准配置 53 项。默认值以源码为准。表格支持左右滚动。

## ypbin-starter-ai


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.ai.chat.client-timeout` | `duration` | 60s | 动态构建 OpenAI 兼容客户端时的读写超时：约束「两次数据包之间」的最长等待，默认 60s。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiChatProperties.java:52</span> |
| `ypbin.ai.chat.connect-timeout` | `duration` | 10s | 动态构建 OpenAI 兼容客户端时的连接超时，默认 10s（建连卡住时快速失败）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiChatProperties.java:55</span> |
| `ypbin.ai.chat.default-system-prompt` | `string` | 你是一个专业的企业级 AI 助手，请用简洁清晰的中文回答问题。 | 默认系统提示词。使用 DeepSeek/GPT 等模型时作为 system 角色消息注入<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiChatProperties.java:38</span> |
| `ypbin.ai.chat.enabled` | `boolean` | true | 是否启用对话能力，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiChatProperties.java:35</span> |
| `ypbin.ai.chat.rag-enabled` | `boolean` | false | 是否在对话中启用 RAG 检索增强（需要同时配置 ypbin.ai.rag.enabled=true）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiChatProperties.java:41</span> |
| `ypbin.ai.chat.stream-timeout-ms` | `long` | 0 | 流式响应超时（毫秒），0 表示不超时<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiChatProperties.java:44</span> |
| `ypbin.ai.enabled` | `boolean` | true | 是否启用 AI 模块（伞开关，默认开启；关闭后 chat/rag/vector-store/memory/tool 全部不装配）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiProperties.java:40</span> |
| `ypbin.ai.memory.type` | `aiMemoryProperties$Type` | in-memory | 记忆存储类型。 in-memory — 默认，重启后丢失，适合演示 jdbc — 持久化到 MySQL，需要 spring-ai-starter-model-chat-memory-repository-jdbc<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiMemoryProperties.java:38</span> |
| `ypbin.ai.memory.window-size` | `integer` | 20 | 记忆窗口大小（每次请求携带的历史消息条数），默认 20<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiMemoryProperties.java:41</span> |
| `ypbin.ai.rag.client-timeout` | `duration` | 60s | 动态构建 embedding 客户端时的传输层超时（连接 + 读写），默认 60s<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiRagProperties.java:60</span> |
| `ypbin.ai.rag.enabled` | `boolean` | false | 是否启用 RAG，默认关闭（需要向量库才有意义）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiRagProperties.java:36</span> |
| `ypbin.ai.rag.max-context-length` | `integer` | 8000 | 最大 context 长度（字符数），防止超出模型上下文窗口<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiRagProperties.java:45</span> |
| `ypbin.ai.rag.persist-debounce-ms` | `long` | 0 | 向量库落盘防抖间隔（毫秒）；0（默认）= 每次变更立即写透。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiRagProperties.java:57</span> |
| `ypbin.ai.rag.similarity-threshold` | `double` | 0.7 | 相似度阈值，低于此值的片段不纳入 context，默认 0.7<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiRagProperties.java:42</span> |
| `ypbin.ai.rag.simple-store-path` | `string` | — | SimpleVectorStore 序列化文件路径；配置后重启不丢向量（自动加载/保存）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiRagProperties.java:48</span> |
| `ypbin.ai.rag.top-k` | `integer` | 5 | 检索最近 TopK 片段，默认 5<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiRagProperties.java:39</span> |
| `spring.ai.openai.chat.options.stream-options.include-usage` | `boolean` | — | Spring AI 流式用量回传开关；宿主自定义 stream-options.&#42; 时必须显式设为 true，否则上游不回传 usage、用量字段为 null。starter 只做启动期告警，不自动补全。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AiStreamOptionsMissingIncludeUsageAutoConfiguration.java:68</span> |

</div>


## ypbin-starter-api-crypto


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.api-crypto.enabled` | `boolean` | true | 是否启用接口加解密，默认开启（仍需方法上标注 @ApiEncrypt 才生效）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiCryptoProperties.java:32</span> |
| `ypbin.api-crypto.key` | `string` | — | 默认 AES 实现的密钥，长度需为 16/24/32 字节。配置后才装配默认加解密器<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：ApiCryptoProperties.java:37</span> |

</div>


## ypbin-starter-api-doc


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.api-doc.contact.email` | `string` |  | 邮箱<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.api-doc.contact.name` | `string` |  | 姓名<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.api-doc.contact.url` | `string` |  | 主页地址<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.api-doc.default-group-enabled` | `boolean` | true | 是否创建默认 GroupedOpenApi<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiDocProperties.java:58</span> |
| `ypbin.api-doc.description` | `string` |  | 文档描述<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiDocProperties.java:49</span> |
| `ypbin.api-doc.disable-in-prod` | `boolean` | true | 生产环境是否关闭 SpringDoc 端点， 默认 true（即生产环境默认关闭文档） 。<br>可选值：—<br><strong>注意</strong>：生产环境应关闭或严格限制文档端点。<br><span class="cfg-src">来源：ApiDocProperties.java:43</span> |
| `ypbin.api-doc.enabled` | `boolean` | true | 是否启用 API 文档，默认开启<br>可选值：—<br><strong>注意</strong>：生产环境应关闭或严格限制文档端点。<br><span class="cfg-src">来源：ApiDocProperties.java:35</span> |
| `ypbin.api-doc.group-name` | `string` | default | 默认分组名称<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiDocProperties.java:55</span> |
| `ypbin.api-doc.license.name` | `string` |  | 协议名称<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.api-doc.license.url` | `string` |  | 协议地址<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.api-doc.order-enabled` | `boolean` | true | 是否启用 @ApiOrder 排序<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiDocProperties.java:61</span> |
| `ypbin.api-doc.packages-to-exclude` | `list<String>` | — | 排除包<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiDocProperties.java:73</span> |
| `ypbin.api-doc.packages-to-scan` | `list<String>` | — | 扫描包<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiDocProperties.java:70</span> |
| `ypbin.api-doc.paths-to-exclude` | `list<String>` | — | 排除路径<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiDocProperties.java:67</span> |
| `ypbin.api-doc.paths-to-match` | `list<String>` | — | 扫描路径<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiDocProperties.java:64</span> |
| `ypbin.api-doc.security-headers` | `list<String>` | — | 全局安全请求头<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiDocProperties.java:76</span> |
| `ypbin.api-doc.title` | `string` | API 文档 | 文档标题<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiDocProperties.java:46</span> |
| `ypbin.api-doc.version` | `string` | 1.0.0 | 文档版本<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiDocProperties.java:52</span> |
| `springdoc.api-docs.enabled` | `boolean` | true | SpringDoc OpenAPI JSON 端点开关；prod 且 disable-in-prod=true 时 starter 低优先级设为 false。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiDocDefaultsEnvironmentPostProcessor.java:54</span> |
| `springdoc.swagger-ui.enabled` | `boolean` | true | SpringDoc Swagger UI 开关；prod 且 disable-in-prod=true 时 starter 低优先级设为 false。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiDocDefaultsEnvironmentPostProcessor.java:55</span> |

</div>


## ypbin-starter-async


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.async.allow-core-thread-timeout` | `boolean` | false | 是否允许核心线程超时回收。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AsyncProperties.java:53</span> |
| `ypbin.async.await-termination` | `boolean` | true | 关闭时是否等待任务执行完。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AsyncProperties.java:62</span> |
| `ypbin.async.await-termination-seconds` | `integer` | 30 | 关闭时最长等待秒数。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AsyncProperties.java:65</span> |
| `ypbin.async.core-size` | `integer` | 8 | 核心线程数。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AsyncProperties.java:41</span> |
| `ypbin.async.enable-annotation` | `boolean` | true | 是否接管 @Async（启用 @EnableAsync 并把默认执行器指向本模块线程池）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AsyncProperties.java:35</span> |
| `ypbin.async.enabled` | `boolean` | true | 是否启用异步能力。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AsyncProperties.java:32</span> |
| `ypbin.async.keep-alive-seconds` | `integer` | 60 | 空闲线程存活秒数。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AsyncProperties.java:50</span> |
| `ypbin.async.max-size` | `integer` | 32 | 最大线程数。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AsyncProperties.java:44</span> |
| `ypbin.async.queue-capacity` | `integer` | 1000 | 队列容量。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AsyncProperties.java:47</span> |
| `ypbin.async.rejection-policy` | `asyncProperties$RejectionPolicy` | caller-runs | 线程池拒绝策略：CALLER&#95;RUNS/ABORT/DISCARD/DISCARD&#95;OLDEST。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AsyncProperties.java:59</span> |
| `ypbin.async.scheduler-pool-size` | `integer` | 2 | 调度线程池大小。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AsyncProperties.java:68</span> |
| `ypbin.async.scheduler-thread-name-prefix` | `string` | ypbin-scheduler- | 调度线程名前缀。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AsyncProperties.java:71</span> |
| `ypbin.async.thread-name-prefix` | `string` | ypbin-async- | 线程名前缀。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AsyncProperties.java:56</span> |
| `ypbin.async.virtual-threads` | `boolean` | false | 是否优先使用虚拟线程（JDK 21+ 生效）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AsyncProperties.java:38</span> |

</div>


## ypbin-starter-cache


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.cache.batch-delete.scan-count` | `integer` | 200 | 传递给 Redis SCAN 命令 COUNT 选项的步长，默认 RedisUtils#DEFAULT&#95;SCAN&#95;COUNT。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.cache.enabled` | `boolean` | true | 是否启用缓存自动配置（定制 RedisTemplate 与 CacheService）。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.cache.load-wait-timeout` | `duration` | 5s | 未抢到回源锁时的最长等待时间，默认 5 秒。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：CacheProperties.java:44</span> |
| `ypbin.cache.multi-level.enabled` | `boolean` | false | 是否启用多级缓存（L1 Caffeine 本地 + L2 Redis），需类路径存在 Caffeine。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MultiLevelCacheProperties.java:41</span> |
| `ypbin.cache.multi-level.invalidation-broadcast` | `boolean` | true | 是否开启跨实例失效广播（多副本部署需开启）。<br>可选值：—<br><strong>注意</strong>：多副本部署应开启跨实例失效广播；强一致数据不应依赖本地 L1。<br><span class="cfg-src">来源：MultiLevelCacheProperties.java:50</span> |
| `ypbin.cache.multi-level.invalidation-channel` | `string` | ypbin:cache:invalidation | 失效广播 Redis Pub/Sub 频道名。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MultiLevelCacheProperties.java:53</span> |
| `ypbin.cache.multi-level.local-expire-seconds` | `long` | 300 | L1 本地缓存写后过期秒数（应小于 L2 TTL，作为最终一致兜底）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MultiLevelCacheProperties.java:47</span> |
| `ypbin.cache.multi-level.local-max-size` | `long` | 10000 | L1 本地缓存最大条目数。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MultiLevelCacheProperties.java:44</span> |
| `ypbin.cache.multi-level.metrics-cache-name` | `string` | multi-level | 多级缓存运行时指标的 cache 标签值，默认 #DEFAULT&#95;METRICS&#95;CACHE&#95;NAME。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MultiLevelCacheProperties.java:67</span> |
| `spring.data.redis.host` | `string` | localhost | Redis 主机；缓存、多级缓存和分布式存储使用。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：CacheAutoConfiguration.java:55</span> |
| `spring.data.redis.port` | `integer` | 6379 | Redis 端口。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：CacheAutoConfiguration.java:55</span> |
| `spring.data.redis.password` | `string` | — | Redis 密码。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：CacheAutoConfiguration.java:55</span> |

</div>


## ypbin-starter-captcha


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.captcha.background-resources` | `list<String>` | — | 自定义背景图资源（classpath 相对路径，如 captcha/bg/1.jpg，对应 resources/captcha/bg/1.jpg）。 为空时回退加载 tianai 内置的单张默认背景图；配置多张时全部注册，验证码随机取用，避免背景单一。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：CaptchaProperties.java:40</span> |
| `ypbin.captcha.enabled` | `boolean` | true | 是否启用验证码（行为验证码）自动配置。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：CaptchaProperties.java:34</span> |

</div>


## ypbin-starter-cloud-core


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.cloud.feign.circuitbreaker-enabled` | `boolean` | true | 是否默认开启 OpenFeign circuitbreaker，默认开启。 开启时同时注入 resilience4j 默认熔断/超时参数（见 FeignDefaultsEnvironmentPostProcessor： TimeLimiter 10s、20 次滑动窗口、50% 失败率阈值等），业务可通过 resilience4j.&#42; 配置整体或逐项覆盖。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignProperties.java:51</span> |
| `ypbin.cloud.feign.enabled` | `boolean` | true | 是否启用 Feign 增强（请求头透传等），默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignProperties.java:41</span> |
| `ypbin.cloud.feign.error-decoder-enabled` | `boolean` | true | 是否启用统一错误解码，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignProperties.java:44</span> |
| `ypbin.cloud.feign.identity-headers` | `list<String>` | — | 身份类请求头名单（大小写不敏感）。这些头只应由可信网关签发，故当配置了 #trustedSourceToken 时，仅当入站请求携带匹配的 #trustedSourceHeader 才会二次透传，避免直连服务伪造身份后经 Feign 调用放大越权。<br>可选值：—<br><strong>注意</strong>：未配置 trusted-source-token 时身份头不做来源校验直接透传（保持兼容），启动时会打印 WARN 提示。<br><span class="cfg-src">来源：FeignProperties.java:70</span> |
| `ypbin.cloud.feign.internal-token` | `string` |  | 内部调用凭证（密钥），默认空即不注入；真实凭据，绝不进入日志、异常消息或 toString。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignProperties.java:94</span> |
| `ypbin.cloud.feign.internal-token-header` | `string` | — | 内部调用凭证请求头名，默认 X-Internal-Token（必须与 security 守卫侧逐字一致，见常量注释）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignProperties.java:91</span> |
| `ypbin.cloud.feign.propagate-headers` | `list<String>` | — | 需要透传到下游服务的请求头名单（大小写不敏感）。 默认透传认证、链路追踪与身份头（身份头由可信网关统一清洗/签发，二次 RPC 时保证 下游仍能识别调用者身份；若需自定义可在配置中覆盖）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignProperties.java:58</span> |
| `ypbin.cloud.feign.require-trusted-source` | `boolean` | false | 是否要求必须配置可信来源标记，默认 false（仅启动告警）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignProperties.java:88</span> |
| `ypbin.cloud.feign.trusted-source-header` | `string` | X-Gateway-Signed | 可信来源标记头名（由可信网关在清洗外部头后签发）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignProperties.java:74</span> |
| `ypbin.cloud.feign.trusted-source-token` | `string` |  | 可信来源标记期望值； 为空表示不启用来源校验 （保持既有透传行为）。 生产环境建议在网关与各下游服务统一配置同一随机串后启用。<br>可选值：—<br><strong>注意</strong>：为空时身份头透传不做来源校验；服务可被外部直连时存在身份伪造放大风险，建议配置。<br><span class="cfg-src">来源：FeignProperties.java:80</span> |
| `spring.cloud.openfeign.circuitbreaker.enabled` | `boolean` | true | Feign CircuitBreaker 标准开关；由 ypbin.cloud.feign.circuitbreaker-enabled 低优先级映射。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignDefaultsEnvironmentPostProcessor.java:49</span> |
| `ypbin.downstream.defaults-enabled` | `boolean` | true | 下游服务默认属性注入总开关：开启时以最低优先级注入 ypbin.tenant.fail-on-missing-tenant=true（方向安全）；关闭后不注入这些默认值。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：DownstreamDefaultsEnvironmentPostProcessor.java:89</span> |
| `ypbin.downstream.security-interceptor-disabled` | `boolean` | false | 显式 opt-in：设为 true 时本组件注入 ypbin.security.interceptor=false（关闭全局登录拦截）；默认 false，不自动放宽安全校验。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：DownstreamDefaultsEnvironmentPostProcessor.java:99</span> |
| `spring.cloud.openfeign.client.config.default.connect-timeout` | `integer` | 5000 | OpenFeign 默认建连超时（毫秒）；starter 注入最低优先级默认值，业务可覆盖。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignDefaultsEnvironmentPostProcessor.java:76</span> |
| `spring.cloud.openfeign.client.config.default.read-timeout` | `integer` | 10000 | OpenFeign 默认读取超时（毫秒）；starter 注入最低优先级默认值，业务可覆盖。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignDefaultsEnvironmentPostProcessor.java:78</span> |
| `spring.cloud.compatibility-verifier.enabled` | `boolean` | false | Spring Cloud compatibility-verifier 开关；starter 注入 false 以避免 Boot 4.x 兼容性误报。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignDefaultsEnvironmentPostProcessor.java:82</span> |
| `resilience4j.timelimiter.configs.default.timeout-duration` | `string` | 15s | Resilience4j TimeLimiter 默认超时；starter 注入最低优先级默认值，业务可覆盖。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignDefaultsEnvironmentPostProcessor.java:90</span> |
| `resilience4j.circuitbreaker.configs.default.sliding-window-size` | `integer` | 20 | Resilience4j CircuitBreaker 默认滑动窗口大小；starter 注入最低优先级默认值。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignDefaultsEnvironmentPostProcessor.java:93</span> |
| `resilience4j.circuitbreaker.configs.default.failure-rate-threshold` | `integer` | 50 | Resilience4j CircuitBreaker 默认失败率阈值（%）；starter 注入最低优先级默认值。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignDefaultsEnvironmentPostProcessor.java:95</span> |
| `resilience4j.circuitbreaker.configs.default.minimum-number-of-calls` | `integer` | 10 | Resilience4j CircuitBreaker 默认最小调用次数；starter 注入最低优先级默认值。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignDefaultsEnvironmentPostProcessor.java:97</span> |
| `resilience4j.circuitbreaker.configs.default.permitted-number-of-calls-in-half-open-state` | `integer` | 10 | Resilience4j CircuitBreaker 半开态最大放行调用数；starter 注入最低优先级默认值。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignDefaultsEnvironmentPostProcessor.java:100</span> |
| `resilience4j.circuitbreaker.configs.default.wait-duration-in-open-state` | `string` | 10s | Resilience4j CircuitBreaker 打开态等待时长；starter 注入最低优先级默认值。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：FeignDefaultsEnvironmentPostProcessor.java:102</span> |

</div>


## ypbin-starter-cloud-gateway


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.gateway.access-log.enabled` | `boolean` | true | 是否启用访问日志，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AccessLogProperties.java:46</span> |
| `ypbin.gateway.access-log.order` | `integer` | LOWEST&#95;PRECEDENCE - 100 | 过滤器顺序（数值越小越先执行）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AccessLogProperties.java:49</span> |
| `ypbin.gateway.auth.enabled` | `boolean` | false | 是否启用统一认证，默认关闭；需同时提供 GatewayAuthProvider Bean<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.gateway.auth.exclude-paths` | `list<String>` | <code class="cfg-value">/actuator/health / /actuator/health/&#42;&#42; / /actuator/info / /v3/api-docs/&#42;&#42; / /swagger-ui/&#42;&#42; / /swagger-ui.html</code> | 可选值：—<br><strong>注意</strong>：如需暴露更多 actuator 端点请显式声明，建议仅放行 health/info。 |
| `ypbin.gateway.auth.trusted-source-header` | `string` | X-Gateway-Signed | 身份头签名标记的头名，需与下游 trusted-source-header 一致<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.gateway.auth.trusted-source-token` | `string` |  | 网关身份头签名标记值。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.gateway.cors.allow-credentials` | `boolean` | true | 是否允许携带凭证<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.gateway.cors.allowed-headers` | `list<String>` | — | 允许的请求头<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.gateway.cors.allowed-methods` | `list<String>` | — | 允许的请求方法<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.gateway.cors.allowed-origin-patterns` | `list<String>` | — | 允许的来源模式<br>可选值：—<br><strong>注意</strong>：生产环境避免通配跨域来源；启用凭证时必须使用受控来源。 |
| `ypbin.gateway.cors.enabled` | `boolean` | false | 是否启用跨域，默认关闭<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.gateway.cors.exposed-headers` | `list<String>` | — | 暴露给浏览器的响应头<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.gateway.cors.max-age` | `long` | 3600 | 预检请求缓存时间（秒）<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.gateway.enabled` | `boolean` | true | 是否启用网关增强，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：GatewayProperties.java:34</span> |
| `ypbin.gateway.header-sanitize.enabled` | `boolean` | true | 是否清洗客户端传入的身份类请求头，默认开启<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.gateway.header-sanitize.headers` | `list<String>` | <code class="cfg-value">X-User-Id / X-User-Name / X-Tenant-Id / X-Dept-Id / X-Roles / X-Gateway-Signed / X-Internal-Token</code> | 客户端不可直接传入、需由可信网关签发/重写的请求头<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.gateway.internal-path-block.enabled` | `boolean` | true | 是否启用内部端点路径阻断，默认 true（安全默认：内部端点不应经网关对外暴露）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：InternalPathBlockProperties.java:85</span> |
| `ypbin.gateway.internal-path-block.not-found-status` | `integer` | 404 | 命中时写回的 HTTP 状态码，默认 404（用 404 而非 403，避免暴露内部端点存在性）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：InternalPathBlockProperties.java:91</span> |
| `ypbin.gateway.internal-path-block.path-patterns` | `list<String>` | — | 生效路径模式清单，默认任意层级前缀下的 /internal/&#42;&#42;（含顶层）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：InternalPathBlockProperties.java:88</span> |
| `ypbin.gateway.rate-limit.default-qps` | `integer` | 10 | 每个窗口内的请求上限（0 = 不限）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RateLimitProperties.java:71</span> |
| `ypbin.gateway.rate-limit.default-quota` | `integer` | 100000 | 默认日配额（0 = 不限）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RateLimitProperties.java:74</span> |
| `ypbin.gateway.rate-limit.enabled` | `boolean` | false | 是否启用（默认关闭：新过滤器不得在业务方不知情时激活）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RateLimitProperties.java:42</span> |
| `ypbin.gateway.rate-limit.key-attribute` | `string` | rate-limit.key | 维度键的 attribute 名（如 API Key 场景放 accessKeyId）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RateLimitProperties.java:48</span> |
| `ypbin.gateway.rate-limit.order` | `integer` | — | 过滤器顺序（默认与既有鉴权链衔接：清洗 &lt; 签发 &lt; 鉴权 &lt; 限流）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RateLimitProperties.java:77</span> |
| `ypbin.gateway.rate-limit.path-prefixes` | `list<String>` | — | 生效路径前缀（任一命中即限流；为空 = 过滤器不生效，不碰 Redis）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RateLimitProperties.java:45</span> |
| `ypbin.gateway.rate-limit.qps-attribute` | `string` | rate-limit.qps | QPS 配额的 attribute 名（缺席用默认）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RateLimitProperties.java:51</span> |
| `ypbin.gateway.rate-limit.qps-key-prefix` | `string` | ypbin:ratelimit:qps: | QPS 计数 Redis key 前缀。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RateLimitProperties.java:57</span> |
| `ypbin.gateway.rate-limit.quota-attribute` | `string` | rate-limit.quota | 日配额的 attribute 名（缺席用默认）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RateLimitProperties.java:54</span> |
| `ypbin.gateway.rate-limit.quota-key-prefix` | `string` | ypbin:ratelimit:quota: | 日配额计数 Redis key 前缀。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RateLimitProperties.java:60</span> |
| `ypbin.gateway.rate-limit.window-seconds` | `integer` | 1 | 限流窗口长度（秒），窗口按 epoch 整除对齐，最小 1。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RateLimitProperties.java:68</span> |
| `ypbin.gateway.request-id-header` | `string` | X-Request-Id | 请求 ID 请求头名称<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：GatewayProperties.java:37</span> |
| `ypbin.gateway.route.nacos.data-id` | `string` | gateway-routes.json | Nacos 配置 Data ID<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosRouteProperties.java:35</span> |
| `ypbin.gateway.route.nacos.enabled` | `boolean` | false | 是否启用 Nacos 动态路由，默认关闭<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosRouteProperties.java:32</span> |
| `ypbin.gateway.route.nacos.group` | `string` | DEFAULT&#95;GROUP | Nacos 配置 Group<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosRouteProperties.java:38</span> |
| `ypbin.gateway.route.nacos.timeout-ms` | `long` | 5000 | Nacos 读取配置超时（毫秒）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosRouteProperties.java:41</span> |
| `ypbin.gateway.swagger.api-docs-path` | `string` | /v3/api-docs | 下游服务 /v3/api-docs 路径<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：GatewaySwaggerAggregationProperties.java:37</span> |
| `ypbin.gateway.swagger.enabled` | `boolean` | false | 是否启用 Swagger 聚合，默认关闭<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：GatewaySwaggerAggregationProperties.java:34</span> |
| `ypbin.gateway.swagger.excluded-route-prefixes` | `list<String>` | — | 需要排除的路由 ID 前缀<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：GatewaySwaggerAggregationProperties.java:43</span> |
| `ypbin.gateway.swagger.group-name` | `string` | default | 下游服务分组名<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：GatewaySwaggerAggregationProperties.java:40</span> |
| `spring.cloud.gateway.routes[]` | `list<RouteDefinition>` | — | 静态网关路由列表；starter 不预设业务路由。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:2363</span> |

</div>


## ypbin-starter-cloud-loadbalancer


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.cloud.loadbalancer.allowed-versions` | `list<String>` | — | 允许通过请求头指定的灰度版本白名单。<br>可选值：—<br><strong>注意</strong>：留空即不限制，外部调用方可任意指定版本把流量导向灰度/未加固实例；生产建议显式枚举。<br><span class="cfg-src">来源：LoadBalancerProperties.java:73</span> |
| `ypbin.cloud.loadbalancer.default-weight` | `integer` | 1 | metadata 未配置或配置非法时使用的默认权重<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoadBalancerProperties.java:52</span> |
| `ypbin.cloud.loadbalancer.enabled` | `boolean` | true | 是否启用版本灰度负载均衡，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoadBalancerProperties.java:37</span> |
| `ypbin.cloud.loadbalancer.fallback-to-stable` | `boolean` | true | 灰度版本无匹配实例时是否回退到正式实例<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoadBalancerProperties.java:55</span> |
| `ypbin.cloud.loadbalancer.metadata-key` | `string` | version | 服务实例 metadata 中保存版本的 key<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoadBalancerProperties.java:46</span> |
| `ypbin.cloud.loadbalancer.prefer-stable-without-version` | `boolean` | true | 无版本请求是否优先选择未标记版本的正式实例<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoadBalancerProperties.java:58</span> |
| `ypbin.cloud.loadbalancer.prior-ip-patterns` | `list<String>` | — | 优先 IP 通配列表，例如 10.20.0.8&#42;、10.20.0.&#42;<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoadBalancerProperties.java:61</span> |
| `ypbin.cloud.loadbalancer.register-nacos-metadata` | `boolean` | true | 是否把当前服务版本写入 Nacos discovery metadata<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoadBalancerProperties.java:64</span> |
| `ypbin.cloud.loadbalancer.version` | `string` | — | 当前服务实例版本；配置后可自动写入 Nacos metadata<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoadBalancerProperties.java:40</span> |
| `ypbin.cloud.loadbalancer.version-headers` | `list<String>` | — | 请求头中的灰度版本名，按顺序取第一个非空值<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoadBalancerProperties.java:43</span> |
| `ypbin.cloud.loadbalancer.weight-metadata-key` | `string` | weight | 服务实例 metadata 中保存权重的 key<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoadBalancerProperties.java:49</span> |
| `spring.cloud.nacos.discovery.metadata.<metadata-key>` | `string` | — | 当前服务版本写入 Nacos metadata 的动态标准键。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoadBalancerEnvironmentPostProcessor.java:56</span> |

</div>


## ypbin-starter-cloud-nacos


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.cloud.nacos.application-description` | `string` | — | 应用描述兜底值；为空时不注入 info.desc。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:50</span> |
| `ypbin.cloud.nacos.application-name` | `string` | — | 应用名兜底值；为空时不注入 spring.application.name。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:47</span> |
| `ypbin.cloud.nacos.bean-definition-overriding-enabled` | `boolean` | false | 是否允许 Bean 覆盖；默认不开启，避免掩盖重复 Bean 问题。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:83</span> |
| `ypbin.cloud.nacos.config-file-extension` | `string` | yaml | Nacos 配置文件后缀。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:65</span> |
| `ypbin.cloud.nacos.config-import` | `string` | — | 显式指定 Nacos ConfigData 导入地址；为空时按 prefix/profile/applicationName 自动生成。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:59</span> |
| `ypbin.cloud.nacos.config-import-check-enabled` | `boolean` | false | Nacos config import 检查开关。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:74</span> |
| `ypbin.cloud.nacos.config-import-enabled` | `boolean` | true | 是否注入 Nacos ConfigData 导入默认值。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:56</span> |
| `ypbin.cloud.nacos.config-prefix` | `string` | application | Nacos 公共配置前缀。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:62</span> |
| `ypbin.cloud.nacos.default-profile` | `string` | dev | 默认 profile；仅在无 active profile 时以低优先级写入 spring.profiles.default。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:41</span> |
| `ypbin.cloud.nacos.default-profile-enabled` | `boolean` | true | 无 active profile 时是否注入默认 profile。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:38</span> |
| `ypbin.cloud.nacos.enabled` | `boolean` | true | 是否启用 Nacos 启动增强。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:35</span> |
| `ypbin.cloud.nacos.fail-on-multiple-preset-profiles` | `boolean` | true | 是否禁止 dev/test/prod 同时激活。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:44</span> |
| `ypbin.cloud.nacos.include-application-profile-config` | `boolean` | true | 是否加载应用 profile 级配置，如 order-service-dev.yaml。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:71</span> |
| `ypbin.cloud.nacos.include-profile-config` | `boolean` | true | 是否加载 profile 级配置，如 application-dev.yaml。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:68</span> |
| `ypbin.cloud.nacos.logging-default-config-enabled` | `boolean` | false | 是否启用 Nacos 默认日志配置。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:77</span> |
| `ypbin.cloud.nacos.management-info-process-enabled` | `boolean` | true | 是否开启 Actuator process info。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:80</span> |
| `ypbin.cloud.nacos.service-version` | `string` | — | 服务版本兜底值；为空时不注入 info.version。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosProperties.java:53</span> |
| `spring.application.name` | `string` | — | 服务名；影响 Nacos 注册和应用级配置 DataId。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosEnvironmentPostProcessor.java:48</span> |
| `spring.profiles.active` | `string` | — | 显式激活的环境 profile。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosEnvironmentPostProcessor.java:50</span> |
| `spring.profiles.default` | `string` | dev | 无 active profile 时的默认环境；可由 ypbin.cloud.nacos.default-profile 控制。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosEnvironmentPostProcessor.java:52</span> |
| `spring.config.import` | `string` | 自动生成 optional:nacos:... | ConfigData 导入列表；宿主显式配置时优先。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosEnvironmentPostProcessor.java:46</span> |
| `spring.cloud.nacos.discovery.server-addr` | `string` | — | Nacos 注册发现服务地址。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:2270</span> |
| `spring.cloud.nacos.config.server-addr` | `string` | — | Nacos 配置中心服务地址。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:2270</span> |
| `spring.cloud.nacos.config.import-check.enabled` | `boolean` | false | Nacos ConfigData import 检查开关。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosEnvironmentPostProcessor.java:54</span> |
| `nacos.logging.default.config.enabled` | `boolean` | false | 是否启用 Nacos 默认日志配置。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosEnvironmentPostProcessor.java:70</span> |
| `management.info.process.enabled` | `boolean` | true | 是否暴露 Actuator process info。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosEnvironmentPostProcessor.java:72</span> |
| `spring.main.allow-bean-definition-overriding` | `boolean` | false | 是否允许同名 Bean 覆盖。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosEnvironmentPostProcessor.java:74</span> |
| `info.desc` | `string` | — | Actuator 应用描述，可由 ypbin.cloud.nacos.application-description 注入。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosEnvironmentPostProcessor.java:101</span> |
| `info.version` | `string` | — | Actuator 服务版本，可由 ypbin.cloud.nacos.service-version 注入。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：NacosEnvironmentPostProcessor.java:105</span> |

</div>


## ypbin-starter-cloud-observability


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.observability.enabled` | `boolean` | true | 是否启用可观测性（X-Request-Id 与 MDC 关联），默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ObservabilityProperties.java:32</span> |
| `ypbin.observability.mdc-key` | `string` | requestId | 写入 MDC 的键名，日志 pattern 可引用<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ObservabilityProperties.java:38</span> |
| `ypbin.observability.request-id-header` | `string` | X-Request-Id | 请求 ID 请求头名称，与网关 RequestId 保持一致<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ObservabilityProperties.java:35</span> |
| `logging.pattern.level` | `string` | — | 日志级别 pattern；可引用 MDC requestId。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:2459</span> |
| `management.tracing.sampling.probability` | `double` | — | 分布式追踪采样概率，范围 0.0 到 1.0。<br>可选值：0.0..1.0<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:2459</span> |
| `management.otlp.tracing.endpoint` | `string` | — | OTLP trace 上报端点。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:2459</span> |

</div>


## ypbin-starter-cloud-sentinel


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.cloud.sentinel.block-message` | `string` | 请求过于频繁，请稍后重试 | 被限流时的提示信息<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SentinelProperties.java:35</span> |
| `ypbin.cloud.sentinel.enabled` | `boolean` | true | 是否启用被限流/降级时的统一 R 响应，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SentinelProperties.java:32</span> |
| `spring.cloud.sentinel.transport.dashboard` | `string` | — | Sentinel Dashboard 地址。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:2513</span> |
| `spring.cloud.sentinel.datasource.<name>.nacos.*` | `object` | — | Sentinel Nacos 规则源：server-addr、data-id、group-id、rule-type。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:2513</span> |

</div>


## ypbin-starter-core


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `management.endpoint.ypbin.access` | `access` | unrestricted | Permitted level of access for the ypbin endpoint.<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StarterDiagnosticEndpoint.java:</span> |
| `management.endpoint.ypbin.cache.time-to-live` | `duration` | 0ms | Maximum time that a response can be cached.<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StarterDiagnosticEndpoint.java:</span> |
| `ypbin.core.diagnostics.startup-summary-enabled` | `boolean` | true | 应用就绪时是否打印单行「已激活 starter 模块」自省清单。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StarterDiagnosticsProperties.java:38</span> |
| `ypbin.resilience.enabled` | `boolean` | true | 条件开关：ypbin.resilience.enabled=true 时装配 ResilienceAutoConfiguration。<br>可选值：true<br><strong>注意</strong>：与所有 Spring AOP 能力一致：同类内部自调用不经过代理，弹性注解不生效，须跨 Bean 调用。<br><span class="cfg-src">来源：ResilienceAutoConfiguration.java:46</span> |
| `ypbin.security.blocklist.auto-ban.allow-non-public-ip` | `boolean` | false | 是否允许自动封禁非公网地址，默认 false。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.security.blocklist.auto-ban.ban-seconds` | `integer` | 600 | 封禁时长秒数。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.security.blocklist.auto-ban.enabled` | `boolean` | true | 是否启用自动封禁。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.security.blocklist.auto-ban.max-violation-entries` | `integer` | 10000 | 内存存储的违规计数条目上限；超过后先清理过期项，仍满则本次不计数。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.security.blocklist.auto-ban.path-prefixes` | `list<String>` | — | 非 429 状态码只在这些路径前缀上计数（默认登录类路径）。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.security.blocklist.auto-ban.status-codes` | `list<Integer>` | — | 参与计数的响应状态码；默认仅真 429。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.security.blocklist.auto-ban.threshold` | `integer` | 20 | 窗口内达到该次数即封禁。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.security.blocklist.auto-ban.window-seconds` | `integer` | 60 | 计数窗口秒数。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.security.blocklist.enabled` | `boolean` | false | 是否启用访问黑名单。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：BlocklistProperties.java:39</span> |
| `ypbin.security.blocklist.exclude-ips` | `list<String>` | — | 放行 IP（精确 IP 或 CIDR）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：BlocklistProperties.java:55</span> |
| `ypbin.security.blocklist.exclude-paths` | `list<String>` | — | 放行路径（永不拦截），避免健康检查/错误页被误伤。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：BlocklistProperties.java:45</span> |
| `ypbin.security.blocklist.order` | `integer` | — | 过滤器顺序：早于 XSS（HIGHEST&#95;PRECEDENCE + 100），晚于可重复读包装。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：BlocklistProperties.java:42</span> |
| `ypbin.security.blocklist.response-message` | `string` | 访问已被限制 | 命中黑名单时的响应文案。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：BlocklistProperties.java:70</span> |
| `ypbin.security.blocklist.rules` | `list<BlocklistRule>` | — | 静态规则（也可由管理端下发；二者合并生效）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：BlocklistProperties.java:64</span> |
| `ypbin.security.blocklist.rules-cache-seconds` | `integer` | 5 | Servlet 与网关两侧共用的规则本地缓存秒数；管理端下发后最迟在该时间内生效。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：BlocklistProperties.java:67</span> |
| `ypbin.security.blocklist.rules[].enabled` | `boolean` | true | 是否启用；默认启用。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：BlocklistRule.java:47</span> |
| `ypbin.security.blocklist.rules[].expire-at` | `instant` | — | 到期时间；为空表示长期有效。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：BlocklistRule.java:44</span> |
| `ypbin.security.blocklist.rules[].id` | `string` | — | 规则标识；静态配置可为空，管理端下发时使用数据库主键。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：BlocklistRule.java:34</span> |
| `ypbin.security.blocklist.rules[].reason` | `string` | — | 命中原因，用于日志与后台展示。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：BlocklistRule.java:51</span> |
| `ypbin.security.blocklist.rules[].type` | `blocklistMatchType` | BlocklistMatchType.IP | 匹配维度。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：BlocklistRule.java:37</span> |
| `ypbin.security.blocklist.rules[].value` | `string` | "" | 匹配值；语义由 {@link #type} 决定。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：BlocklistRule.java:40</span> |
| `ypbin.security.blocklist.trusted-proxies` | `list<String>` | — | 可信代理（精确 IP 或 CIDR）；只有直连地址命中时才采信 X-Forwarded-For / X-Real-IP，取值口径为「从右往左跳过可信代理，取第一个不可信地址」。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：BlocklistProperties.java:61</span> |

</div>


## ypbin-starter-data


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.data.base-enum.empty-scan-diagnostic` | `boolean` | true | 「零命中诊断」开关，默认开启。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.data.base-enum.enabled` | `boolean` | true | 是否启用「实现 BaseEnum 的枚举按 value 落库/回填」，默认开启。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.data.base-enum.scan-packages` | `set<String>` | — | 扫描 BaseEnum 枚举实现的根包，默认 cn.ypbin。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.data.block-attack.enabled` | `boolean` | true | 是否启用防全表更新/删除，默认开启<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.data.db-type` | `dbType` | mysql | 数据库类型，用于分页方言，默认 MySQL<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：DataProperties.java:39</span> |
| `ypbin.data.enabled` | `boolean` | true | 是否启用数据增强，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：DataProperties.java:36</span> |
| `ypbin.data.encrypt.key` | `string` | — | AES 密钥，长度需为 16/24/32 字节。配置后才装配默认字段加密器<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。 |
| `ypbin.data.max-limit` | `long` | 500 | 单页最大条数限制，防止恶意超大分页，-1 表示不限制<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：DataProperties.java:42</span> |
| `ypbin.data.optimistic-locker.enabled` | `boolean` | true | 是否启用乐观锁，默认开启<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.data.overflow` | `boolean` | false | 溢出总页数后是否进行处理（跳回首页）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：DataProperties.java:45</span> |
| `ypbin.data.slow-sql.enabled` | `boolean` | true | 是否启用慢 SQL 审计，默认开启<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.data.slow-sql.threshold-ms` | `long` | 1000 | 阈值（毫秒），超阈值时记录 WARN，默认 1000ms<br>可选值：—<br><strong>注意</strong>：— |
| `spring.datasource.url` | `string` | — | JDBC 数据源连接地址；数据模块执行数据库访问时由宿主配置。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：pom.xml:1</span> |
| `spring.datasource.username` | `string` | — | JDBC 数据库用户名。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：pom.xml:1</span> |
| `spring.datasource.password` | `string` | — | JDBC 数据库密码。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：pom.xml:1</span> |
| `mybatis-plus.global-config.banner` | `boolean` | false | 是否打印 MyBatis-Plus banner；starter 低优先级关闭。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：DataDefaultsEnvironmentPostProcessor.java:47</span> |
| `mybatis-plus.global-config.db-config.id-type` | `idType` | — | 宿主需要覆盖默认雪花 ID 策略时配置。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:215</span> |

</div>


## ypbin-starter-extension-tenant


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.tenant.column` | `string` | tenant&#95;id | 租户字段列名<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TenantProperties.java:37</span> |
| `ypbin.tenant.enabled` | `boolean` | false | 是否启用多租户，默认关闭（需显式开启）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TenantProperties.java:34</span> |
| `ypbin.tenant.fail-on-missing-tenant` | `boolean` | true | 缺少租户上下文时是否直接拒绝（fail-closed），默认 true。<br>可选值：—<br><strong>注意</strong>：默认 true（fail-closed）。上线后若出现「缺少租户上下文」错误，说明该路径漏了显式忽略声明，应补 @TenantIgnore / executeIgnore，而非关闭本开关。<br><span class="cfg-src">来源：TenantProperties.java:49</span> |
| `ypbin.tenant.ignore-tables` | `list<String>` | — | 忽略租户隔离的表（这些表不追加租户条件）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TenantProperties.java:40</span> |

</div>


## ypbin-starter-i18n


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.i18n.default-locale` | `string` | zh&#95;CN | 默认语言标签（如 zh&#95;CN / en&#95;US），为空则用系统默认<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：I18nProperties.java:41</span> |
| `ypbin.i18n.enabled` | `boolean` | true | 是否启用国际化，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：I18nProperties.java:32</span> |
| `ypbin.i18n.header-name` | `string` | Accept-Language | 从请求头取语言的头名<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：I18nProperties.java:38</span> |
| `ypbin.i18n.param-name` | `string` | lang | 从请求参数取语言的参数名（如 ?lang=en&#95;US）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：I18nProperties.java:35</span> |
| `spring.messages.basename` | `string` | messages | 国际化资源 basename。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:2059</span> |

</div>


## ypbin-starter-job


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.job.enabled` | `boolean` | true | 是否启用定时任务调度，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：JobProperties.java:32</span> |
| `ypbin.job.executor.max-concurrency` | `integer` | 64 | 同时执行的任务数上限，默认 64<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.job.executor.queue-capacity` | `integer` | 256 | 等待执行的任务数上限，默认 256；超出即拒绝<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.job.pool-size` | `integer` | 4 | 调度线程池大小<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：JobProperties.java:35</span> |
| `ypbin.job.thread-name-prefix` | `string` | ypbin-job- | 线程名前缀<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：JobProperties.java:38</span> |

</div>


## ypbin-starter-json


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.json.base-enum.enabled` | `boolean` | true | 是否启用「实现 BaseEnum 的枚举按 value 序列化/反序列化」，默认开启。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.json.date-format` | `string` | yyyy-MM-dd | 日期格式<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：JacksonProperties.java:44</span> |
| `ypbin.json.date-time-format` | `string` | yyyy-MM-dd HH:mm:ss | 日期时间格式<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：JacksonProperties.java:41</span> |
| `ypbin.json.dict.max-size` | `integer` | 10000 | 缓存容量上限（不同字典类型数），默认 1 万。超出时先清理过期条目，仍满则淘汰最早到期的一条， 保证新字典类型仍可缓存。设为 0 或负数表示关闭字典缓存（每次读取都回源）。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.json.dict.ttl-seconds` | `long` | 300 | 字典缓存有效期（秒），默认 5 分钟。多实例部署下，单个实例的字典文案最长陈旧时间即为该值 （refresh 只清当前 JVM 缓存）。设为 0 或负数表示关闭字典缓存（每次读取都回源）， 与 ref-text.ttl-seconds 的 0 值语义一致；本模块不提供「永不过期」开关，需要长缓存请给一个大值。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.json.enabled` | `boolean` | true | 是否启用统一 Jackson 定制，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：JacksonProperties.java:32</span> |
| `ypbin.json.ref-text.auto-resolve` | `boolean` | true | 是否自动预加载（拦截响应体在序列化前批量翻译，业务无需手动 preload），默认开启<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.json.ref-text.max-size` | `integer` | 10000 | 缓存容量上限（条），超出触发清理，仍满则不再写入，默认 1 万<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.json.ref-text.ttl-seconds` | `long` | 300 | 翻译结果缓存有效期（秒），默认 5 分钟<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.json.time-format` | `string` | HH:mm:ss | 时间格式<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：JacksonProperties.java:47</span> |
| `ypbin.json.write-big-number-as-string` | `boolean` | true | 是否将 Long / BigInteger / BigDecimal 序列化为字符串，规避前端 JS 大数精度丢失。 默认开启。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：JacksonProperties.java:38</span> |

</div>


## ypbin-starter-license


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.license.allow-startup-without-license` | `boolean` | false | 无授权文件时是否允许启动。<br>可选值：—<br><strong>注意</strong>：开启后无授权也可启动，但受保护能力仍不可用；必须确保保护注解覆盖完整。<br><span class="cfg-src">来源：LicenseProperties.java:58</span> |
| `ypbin.license.enabled` | `boolean` | true | 是否启用授权校验，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LicenseProperties.java:37</span> |
| `ypbin.license.fingerprint-enabled` | `boolean` | true | 是否启用机器指纹绑定校验，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LicenseProperties.java:49</span> |
| `ypbin.license.location` | `string` | ./license.dat | 授权文件路径：默认文件存储实现从此读取授权串<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LicenseProperties.java:46</span> |
| `ypbin.license.online.access-key` | `string` | — | 开放应用 Access Key（公开标识，与签发端应用管理注册的应用一致）<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。 |
| `ypbin.license.online.base-url` | `string` | — | 联机校验服务根地址（如 http&#58;//license-admin:8080）；为空则不装配联机校验<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.license.online.cache-seconds` | `long` | 3600 | 联机校验缓存窗口（秒）：最近一次服务端 明确返回有效 后，窗口内不再重复联机校验， 避免 @LicenseCheck(online=true) 每次方法调用都发 HTTP。吊销感知延迟 ≤ 缓存窗口， 默认 1 小时。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.license.online.fail-open-backoff-seconds` | `long` | 300 | 退避窗口（秒）：连续放行次数达到 #failOpenThreshold 后使用的更长窗口，默认 5 分钟， 进一步降低对故障中的联机服务的调用频率。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.license.online.fail-open-cache-seconds` | `long` | 60 | 放行窗口（秒）：网络异常/HTTP 非 200/响应解析失败/valid 字段缺失或非布尔等「放行但不明确 有效」结果，进入这个短窗口，窗口内不再重复联机（防止联机服务不可用时被高频调用打爆），默认 1 分钟。 与 #cacheSeconds 是两套独立窗口：只有服务端明确返回有效才用长窗口，放行永远只用这个短窗口。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.license.online.fail-open-threshold` | `integer` | 5 | 连续放行次数阈值：达到该阈值后放行窗口升级为 #failOpenBackoffSeconds（更长）， 默认 5 次。服务端任意一次明确返回（有效或无效）都会重置计数——只有「连续不可达/异常」才升级退避。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.license.online.failure-policy` | `remoteFailurePolicy` | fail-open-with-warning | 联机服务无法明确裁决时的处理策略<br>可选值：—<br><strong>注意</strong>：FAIL&#95;OPEN&#95;WITH&#95;WARNING 会在联机服务异常时临时放行，必须配套监控告警。 |
| `ypbin.license.online.secret-key` | `string` | — | 开放应用 Secret Key（私有密钥，参与请求签名，不下发）<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。 |
| `ypbin.license.online.timeout` | `duration` | 5s | 单次联机校验超时时间<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.license.public-key` | `string` | — | SM2 公钥（Base64）：运行端仅需公钥用于验签，私钥仅在供应方签发端持有<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：LicenseProperties.java:40</span> |
| `ypbin.license.secret-key` | `string` | — | SM4 密钥（Base64，16 字节）：授权文件对称加解密密钥<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：LicenseProperties.java:43</span> |

</div>


## ypbin-starter-log


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.log.access.enabled` | `boolean` | false | 是否启用全量访问日志切面，默认关闭（与 @Log 注解版互补，按需开启）<br>可选值：—<br><strong>注意</strong>：请求体、响应体和请求头可能包含凭据或个人信息，生产环境需掩码并控制留存。<br><span class="cfg-src">来源：AccessLogProperties.java:34</span> |
| `ypbin.log.access.exclude-path-patterns` | `list<String>` | — | 排除路径（静态资源、健康检查等）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AccessLogProperties.java:37</span> |
| `ypbin.log.access.mask-headers` | `list<String>` | authorization / cookie / token / x-gateway-signed | 敏感请求头关键字（头名小写包含即掩码值），默认掩码授权/会话相关头<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：AccessLogProperties.java:40</span> |
| `ypbin.log.async` | `boolean` | true | 是否异步持久化操作日志，默认开启。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LogProperties.java:48</span> |
| `ypbin.log.async-pool-size` | `integer` | 2 | 异步落库线程数，默认 2（日志落库是 IO 密集型，少量线程即可）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LogProperties.java:51</span> |
| `ypbin.log.async-queue-capacity` | `integer` | 1000 | 异步落库队列容量，默认 1000；队列满时回退到调用线程执行（不丢日志）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LogProperties.java:54</span> |
| `ypbin.log.enabled` | `boolean` | true | 是否启用操作日志，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LogProperties.java:37</span> |
| `ypbin.log.includes` | `set<Include>` | — | 全局默认采集项，为空时使用 Include#defaultIncludes()<br>可选值：—<br><strong>注意</strong>：请求体、响应体和请求头可能包含凭据或个人信息，生产环境需掩码并控制留存。<br><span class="cfg-src">来源：LogProperties.java:40</span> |

</div>


## ypbin-starter-messaging


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.mail.default-encoding` | `string` | UTF-8 | 编码<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MailConfig.java:78</span> |
| `ypbin.mail.enabled` | `boolean` | true | 条件开关：ypbin.mail.enabled=true 时装配 MailAutoConfiguration。<br>可选值：true<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MailAutoConfiguration.java:45</span> |
| `ypbin.mail.from` | `string` | — | 发件人邮箱，为空时取 #username<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MailConfig.java:62</span> |
| `ypbin.mail.from-name` | `string` | — | 发件人显示名，可空<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MailConfig.java:66</span> |
| `ypbin.mail.host` | `string` | — | SMTP 服务器地址<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MailConfig.java:49</span> |
| `ypbin.mail.password` | `string` | — | 密码/授权码<br>可选值：—<br><strong>注意</strong>：使用环境变量或密钥服务，禁止提交明文。 / 敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：MailConfig.java:58</span> |
| `ypbin.mail.port` | `integer` | 465 | SMTP 端口<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MailConfig.java:52</span> |
| `ypbin.mail.protocol` | `string` | smtp | 协议，默认 smtp<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MailConfig.java:69</span> |
| `ypbin.mail.ssl-enabled` | `boolean` | true | 是否启用 SSL<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MailConfig.java:72</span> |
| `ypbin.mail.starttls-enabled` | `boolean` | false | 是否启用 STARTTLS<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MailConfig.java:75</span> |
| `ypbin.mail.timeout` | `integer` | 10000 | 连接/读取超时（毫秒）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MailConfig.java:81</span> |
| `ypbin.mail.username` | `string` | — | 账号<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MailConfig.java:55</span> |
| `ypbin.mqtt.automatic-reconnect` | `boolean` | true | 是否自动重连<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MqttProperties.java:65</span> |
| `ypbin.mqtt.clean-session` | `boolean` | true | 是否清除会话（false 时 broker 保留会话与离线消息，配合 QoS≥1 实现可靠投递）<br>可选值：—<br><strong>注意</strong>：可靠投递需结合 clean-session=false、QoS 1/2、持久化目录和 Broker 会话策略。<br><span class="cfg-src">来源：MqttProperties.java:59</span> |
| `ypbin.mqtt.client-id` | `string` | — | 客户端 ID（为空则自动生成）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MqttProperties.java:41</span> |
| `ypbin.mqtt.connection-timeout` | `integer` | 10 | 连接超时（秒）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MqttProperties.java:50</span> |
| `ypbin.mqtt.default-qos` | `integer` | 1 | 默认发布 QoS（0/1/2）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MqttProperties.java:62</span> |
| `ypbin.mqtt.enabled` | `boolean` | false | 是否启用 MQTT，默认关闭（需显式开启）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MqttProperties.java:35</span> |
| `ypbin.mqtt.keep-alive-interval` | `integer` | 60 | 心跳间隔（秒）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MqttProperties.java:56</span> |
| `ypbin.mqtt.max-inflight` | `integer` | 10 | 最大在途（未确认）消息数，QoS1/2 高吞吐时调大。注意不可设为 0（会阻塞所有 QoS≥1 发布）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MqttProperties.java:71</span> |
| `ypbin.mqtt.max-reconnect-delay` | `integer` | 30000 | 自动重连的最大间隔（毫秒），指数退避的上限<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MqttProperties.java:68</span> |
| `ypbin.mqtt.password` | `string` | — | 密码<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：MqttProperties.java:47</span> |
| `ypbin.mqtt.persistence-dir` | `string` | — | 消息持久化目录。配置后用文件持久化（进程重启后 QoS1/2 未确认消息不丢）， 为空则用内存持久化（重启丢失）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MqttProperties.java:77</span> |
| `ypbin.mqtt.time-to-wait` | `integer` | 30 | 连接/断开等待超时（秒），默认 30；Paho 默认 -1 会无限阻塞<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MqttProperties.java:53</span> |
| `ypbin.mqtt.url` | `string` | — | Broker 地址，如 tcp&#58;//127.0.0.1:1883<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MqttProperties.java:38</span> |
| `ypbin.mqtt.username` | `string` | — | 用户名<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MqttProperties.java:44</span> |
| `ypbin.sms.enabled` | `boolean` | true | 条件开关：ypbin.sms.enabled=true 时装配 SmsAutoConfiguration。<br>可选值：true<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SmsAutoConfiguration.java:39</span> |
| `ypbin.sse.enabled` | `boolean` | false | 是否启用 SSE 实时推送。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SseProperties.java:35</span> |
| `ypbin.sse.event-store.capacity-per-audience` | `integer` | 100 | 每个扇出目标（audience）保留的最近事件条数，超出即淘汰最旧一条。它同时决定『一次断线最多能补回多少条』与内存上限，调大前先估算 在线目标数 × 条数 × 单条载荷。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.sse.event-store.enabled` | `boolean` | true | 是否启用断线补推事件缓冲：开启后定向推送的事件会带上单调递增的事件 ID 并留在内存，客户端带 Last-Event-ID 重连时按 id 顺序补发积压事件。关闭即不做补推（断线期间的事件丢弃），实时推送行为不变。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.sse.fanout-channel` | `string` | ypbin:sse:fanout | 跨实例扇出的 Redis Pub/Sub 频道名。多个应用共用同一 Redis 实例时必须改成本应用专属频道名（建议含应用标识），否则会互相收到并不属于自己的扇出帧。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SseProperties.java:77</span> |
| `ypbin.sse.fanout-enabled` | `boolean` | true | 是否启用 Redis Pub/Sub 跨实例扇出（仅在类路径与容器都存在 StringRedisTemplate 时生效）。关闭即退化为纯单实例投递：连接注册表在内存，其它实例收不到本实例的推送。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SseProperties.java:69</span> |
| `ypbin.sse.heartbeat-interval-seconds` | `long` | 30 | 心跳间隔（秒），默认 30。定期向连接发送 : ping 注释帧，保活中间代理并尽早暴露死连接 （发送失败即回收）。0 表示关闭心跳。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SseProperties.java:62</span> |
| `ypbin.sse.path` | `string` | /ypbin/sse/subscribe | 内置订阅端点路径。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SseProperties.java:41</span> |
| `ypbin.sse.register-endpoint` | `boolean` | true | 是否注册内置订阅端点（生产建议关闭并自建带鉴权的端点）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SseProperties.java:38</span> |
| `ypbin.sse.ticket-path` | `string` | /ypbin/sse/ticket | 一次性订阅票据签发端点路径（Header 令牌鉴权场景：先换票再用 ticket 订阅）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SseProperties.java:44</span> |
| `ypbin.sse.ticket-ttl-seconds` | `long` | 30 | 一次性订阅票据有效期（秒），换票后应尽快用于订阅<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SseProperties.java:47</span> |
| `ypbin.sse.timeout` | `long` | 0 | SSE 连接总超时（毫秒），默认 0 表示不设总超时，由心跳负责保活与死连接检测；配有限值作为安全网，到期由容器回收连接（客户端自动重连）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SseProperties.java:56</span> |
| `ypbin.websocket.allowed-origin-patterns` | `string` |  | 允许跨域的来源模式（逗号分隔，支持 https&#58;//&#42;.example.com 这类通配）。<br>可选值：—<br><strong>注意</strong>：默认 &#42; 适合开发，生产环境应收敛为可信域名。<br><span class="cfg-src">来源：WebSocketProperties.java:50</span> |
| `ypbin.websocket.application-prefix` | `string` | /app | 客户端订阅目的地前缀<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：WebSocketProperties.java:38</span> |
| `ypbin.websocket.broker-prefix` | `string` | /topic | 广播消息目的地前缀<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：WebSocketProperties.java:41</span> |
| `ypbin.websocket.enabled` | `boolean` | false | 是否启用 WebSocket，默认关闭（需显式开启）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：WebSocketProperties.java:32</span> |
| `ypbin.websocket.endpoint` | `string` | /ws | STOMP 端点路径<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：WebSocketProperties.java:35</span> |
| `ypbin.websocket.heartbeat-client` | `long` | 10000 | 期望客户端心跳间隔（毫秒），0 表示不要求<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：WebSocketProperties.java:56</span> |
| `ypbin.websocket.heartbeat-server` | `long` | 10000 | 服务端心跳发送间隔（毫秒），0 表示不发送。用于保活与探测半开连接<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：WebSocketProperties.java:53</span> |
| `sms.is-print` | `boolean` | false | sms4j 是否仅打印短信而不真实发送；starter 默认关闭打印模式。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SmsDefaultsEnvironmentPostProcessor.java:47</span> |
| `sms.blends.<config-id>.*` | `object` | — | sms4j 厂商配置：supplier、access-key-id、access-key-secret、signature、template-id 等。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:1757</span> |

</div>


## ypbin-starter-security


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.security.annotation-check` | `boolean` | true | 是否启用方法级注解鉴权（@SaCheckPermission / @SaCheckRole / @SaCheckLogin 等 Sa-Token 注解），默认开启。<br>可选值：—<br><strong>注意</strong>：关闭注解鉴权会让 @SaCheckPermission/@SaCheckRole/@SaCheckLogin 变成装饰性的（微服务下游尤其危险：任何已登录用户都能调用带权限码的写端点）；仅在宿主自行实现方法级鉴权时才应关闭。<br><span class="cfg-src">来源：SecurityProperties.java:59</span> |
| `ypbin.security.client-enabled` | `boolean` | true | 是否启用客户端校验，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SecurityProperties.java:71</span> |
| `ypbin.security.clients` | `list<LoginClient>` | — | 配置文件客户端列表；业务方提供 LoginClientProvider 后可由数据库接管<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SecurityProperties.java:77</span> |
| `ypbin.security.clients[].active-timeout` | `long` | — | Token 活跃超时（秒），为空时使用 Sa-Token 全局配置<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoginClient.java:58</span> |
| `ypbin.security.clients[].auth-types` | `set<String>` | new LinkedHashSet&lt;&gt;() | 支持的认证方式，如 ACCOUNT、PHONE、EMAIL、SOCIAL<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoginClient.java:52</span> |
| `ypbin.security.clients[].client-id` | `string` | — | 客户端 ID，如 web-admin、app、miniapp<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoginClient.java:43</span> |
| `ypbin.security.clients[].client-secret` | `string` | — | 客户端密钥，浏览器端可为空，服务端/开放平台场景可启用<br>可选值：—<br><strong>注意</strong>：不要提交明文密钥；使用环境变量或密钥管理服务。 / 敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：LoginClient.java:46</span> |
| `ypbin.security.clients[].client-type` | `string` | "WEB" | 客户端类型，如 WEB、APP、MINI、API<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoginClient.java:49</span> |
| `ypbin.security.clients[].concurrent` | `boolean` | — | 是否允许同一账号多端同时登录，空则使用 Sa-Token 全局配置<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoginClient.java:61</span> |
| `ypbin.security.clients[].enabled` | `boolean` | true | 是否启用<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoginClient.java:85</span> |
| `ypbin.security.clients[].lasting-cookie` | `boolean` | — | 是否持久 Cookie，空则使用 Sa-Token 全局配置<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoginClient.java:79</span> |
| `ypbin.security.clients[].max-login-count` | `integer` | — | 同一账号最大登录数量，空则使用 Sa-Token 全局配置<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoginClient.java:67</span> |
| `ypbin.security.clients[].overflow-logout-mode` | `saLogoutMode` | — | 超出最大登录数量时的下线方式，空则使用 Sa-Token 全局配置<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoginClient.java:76</span> |
| `ypbin.security.clients[].replaced-login-exit-mode` | `saReplacedLoginExitMode` | — | 并发关闭时新旧设备谁放弃会话，空则使用 Sa-Token 全局配置<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoginClient.java:73</span> |
| `ypbin.security.clients[].replaced-range` | `saReplacedRange` | — | 顶人下线范围，空则使用 Sa-Token 全局配置<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoginClient.java:70</span> |
| `ypbin.security.clients[].share` | `boolean` | — | 多端登录时是否共享同一 token，空则使用 Sa-Token 全局配置<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoginClient.java:64</span> |
| `ypbin.security.clients[].timeout` | `long` | — | Token 有效期（秒），为空时使用 Sa-Token 全局配置<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoginClient.java:55</span> |
| `ypbin.security.clients[].write-header` | `boolean` | — | 是否登录后写入响应头，空则使用 Sa-Token 全局配置<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LoginClient.java:82</span> |
| `ypbin.security.default-client-id` | `string` | web-admin | 默认客户端 ID，登录请求未传 clientId 时使用<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SecurityProperties.java:74</span> |
| `ypbin.security.enabled` | `boolean` | true | 是否启用安全模块。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SecurityProperties.java:38</span> |
| `ypbin.security.exclude-api-doc` | `boolean` | true | 检测到 SpringDoc 时是否自动放行 Swagger/文档相关路径。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SecurityProperties.java:68</span> |
| `ypbin.security.excludes` | `list<String>` | — | 放行路径（无需登录即可访问），支持 Ant 风格<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SecurityProperties.java:65</span> |
| `ypbin.security.identity.enabled` | `boolean` | false | 是否启用身份头模式（网关签发身份头、下游以身份头为登录态），默认关闭<br>可选值：—<br><strong>注意</strong>：仅当服务位于可信网关之后、且网关负责清洗外部 X-User-Id/X-Roles 等头并签发内部身份头时才可开启；服务可被外部直接访问时开启等于信任伪造身份。 / 开启后本服务不再依赖 Sa-Token 会话：token 活跃度冻结与自动续期不生效（token 生命周期由网关侧承担），@SaCheckSafe 等依赖会话的校验一律拒绝。<br><span class="cfg-src">来源：IdentityProperties.java:38</span> |
| `ypbin.security.identity.trusted-source-header` | `string` | X-Gateway-Signed | 身份头来源标记头名（由可信网关在清洗外部身份头后签发）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：IdentityProperties.java:46</span> |
| `ypbin.security.identity.trusted-source-token` | `string` |  | 身份头来源标记期望值。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：IdentityProperties.java:54</span> |
| `ypbin.security.includes` | `list<String>` | /&#42;&#42; | 拦截路径，默认拦截全部<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SecurityProperties.java:62</span> |
| `ypbin.security.interceptor` | `boolean` | true | 是否执行全局「登录态」校验（StpUtil.checkLogin）。与 annotation-check 相互独立：本项只管登录态，方法级注解鉴权由 annotation-check 控制。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SecurityProperties.java:47</span> |
| `ypbin.security.internal-token.envelope-path-patterns` | `list<String>` | — | ENVELOPE 语义的生效路径（Ant 风格），默认 /internal/&#42;&#42;；显式置空即不注册该语义。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：InternalTokenProperties.java:85</span> |
| `ypbin.security.internal-token.guard-enabled` | `boolean` | false | 是否启用内部调用凭证守卫，默认关闭（显式开启，避免破坏未配置宿主）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：InternalTokenProperties.java:69</span> |
| `ypbin.security.internal-token.header-name` | `string` | X-Internal-Token | 凭证请求头名，默认 #DEFAULT&#95;HEADER&#95;NAME（改动需与携带侧同步）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：InternalTokenProperties.java:80</span> |
| `ypbin.security.internal-token.raw401-path-patterns` | `list<String>` | — | RAW&#95;401 语义的生效路径（Servlet 风格，如 /internal/mqtt/&#42;），默认空即不注册该语义。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：InternalTokenProperties.java:92</span> |
| `ypbin.security.internal-token.token` | `string` |  | 内部调用凭证（密钥，各服务共享同一值，部署时经环境变量注入，不落库）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：InternalTokenProperties.java:77</span> |
| `ypbin.security.management.base-path` | `string` | /actuator | 管理端点基路径，需与 management.endpoints.web.base-path 一致（Spring Boot 默认 /actuator）。守卫只对该路径下的端点做权限校验。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ManagementEndpointProperties.java:52</span> |
| `ypbin.security.management.guard-enabled` | `boolean` | false | 是否启用管理端点权限守卫，默认关闭（显式开启，避免破坏未配置宿主）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ManagementEndpointProperties.java:46</span> |
| `ypbin.security.management.public-paths` | `list<String>` | /health / /info | 放行的公开端点（相对 #basePath 的路径，支持 Ant 风格），默认放行 health/info——这两个端点是有意公开的（可用性探针），不得误伤。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ManagementEndpointProperties.java:58</span> |
| `ypbin.security.management.required-permission` | `string` |  | 访问其余管理端点所需的权限码（宿主权限体系中的码，经 PermissionProvider 校验）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ManagementEndpointProperties.java:65</span> |
| `ypbin.security.password` | `passwordPolicy` | — | 密码安全策略；业务方提供 PasswordPolicyProvider 后可由配置中心/数据库接管<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：SecurityProperties.java:80</span> |
| `ypbin.security.password.allow-contain-username` | `boolean` | false | 是否允许密码包含用户名（含反序）<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：PasswordPolicy.java:58</span> |
| `ypbin.security.password.error-lock-count` | `int` | 5 | 登录错误锁定阈值，0 表示不锁定<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：PasswordPolicy.java:61</span> |
| `ypbin.security.password.expiration-days` | `int` | 0 | 密码有效期（天），0 表示永不过期<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：PasswordPolicy.java:67</span> |
| `ypbin.security.password.expiration-warning-days` | `int` | 0 | 密码到期提醒天数，0 表示不提醒<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：PasswordPolicy.java:70</span> |
| `ypbin.security.password.history-count` | `int` | 0 | 历史密码不可重复次数，0 表示不校验历史密码<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：PasswordPolicy.java:73</span> |
| `ypbin.security.password.lock-minutes` | `int` | 15 | 账号锁定时长（分钟）<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：PasswordPolicy.java:64</span> |
| `ypbin.security.password.max-length` | `int` | 32 | 最大长度<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：PasswordPolicy.java:40</span> |
| `ypbin.security.password.min-length` | `int` | 8 | 最小长度<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：PasswordPolicy.java:37</span> |
| `ypbin.security.password.require-digit` | `boolean` | true | 是否必须包含数字<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：PasswordPolicy.java:43</span> |
| `ypbin.security.password.require-letter` | `boolean` | true | 是否必须包含字母<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：PasswordPolicy.java:46</span> |
| `ypbin.security.password.require-lowercase` | `boolean` | false | 是否必须包含小写字母<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：PasswordPolicy.java:52</span> |
| `ypbin.security.password.require-symbol` | `boolean` | false | 是否必须包含特殊字符<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：PasswordPolicy.java:55</span> |
| `ypbin.security.password.require-uppercase` | `boolean` | false | 是否必须包含大写字母<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：PasswordPolicy.java:49</span> |
| `ypbin.security.platform.enabled` | `boolean` | true | 条件开关：ypbin.security.platform.enabled=true 时装配 PlatformAccessAutoConfiguration。<br>可选值：true<br><strong>注意</strong>：—<br><span class="cfg-src">来源：PlatformAccessAutoConfiguration.java:41</span> |
| `sa-token.timeout` | `long` | 2592000 | Sa-Token 固定有效期秒数。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:467</span> |
| `sa-token.active-timeout` | `long` | 1800 | Sa-Token 活跃超时秒数。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:467</span> |
| `sa-token.auto-renew` | `boolean` | true | 是否自动续签活跃 Token。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:467</span> |

</div>


## ypbin-starter-sensitive-words


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.sensitive-words.enabled` | `boolean` | true | 是否启用敏感词过滤，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SensitiveWordProperties.java:34</span> |
| `ypbin.sensitive-words.replacement` | `character` | &#42; | 替换字符<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SensitiveWordProperties.java:40</span> |
| `ypbin.sensitive-words.words` | `list<String>` | — | 静态敏感词库（当未提供 SensitiveWordProvider 时使用）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SensitiveWordProperties.java:37</span> |

</div>


## ypbin-starter-sign


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.sign.algorithm` | `signAlgorithm` | hmac-sha256 | 签名算法，默认 HMAC-SHA256<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:42</span> |
| `ypbin.sign.apps` | `list<SignProperties$AppInfo>` | — | 应用列表<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:95</span> |
| `ypbin.sign.enabled` | `boolean` | false | 是否启用签名校验<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:36</span> |
| `ypbin.sign.mode` | `signProperties$Mode` | annotation | 校验模式：ANNOTATION（仅 @ApiSign 接口）或 GLOBAL（全局拦截，按 skip-path 排除）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:39</span> |
| `ypbin.sign.replay-protect` | `boolean` | true | 是否启用 nonce 防重放<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:48</span> |
| `ypbin.sign.sign-mode` | `signProperties$SignMode` | required | 签名校验模式：REQUIRED（默认，必须带齐四件套）或 OPTIONAL（灰度期，四件套全无则放行）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:69</span> |
| `ypbin.sign.skip-param-names` | `list<String>` | — | 排除参与签名的参数名<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:101</span> |
| `ypbin.sign.skip-path` | `list<String>` | — | GLOBAL 模式下排除的路径（Ant 风格）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:98</span> |
| `ypbin.sign.timeout` | `long` | 60 | 签名有效期（秒）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:45</span> |
| `ypbin.sign.trust-forwarded-header` | `boolean` | false | 是否信任 X-Forwarded-For 头作为来源地址（IP 白名单用）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:83</span> |
| `ypbin.sign.trusted-proxies` | `list<String>` | — | 可信代理网段（IP 或 CIDR），与 ypbin.security.blocklist.trusted-proxies 同一口径。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:92</span> |
| `ypbin.sign.apps[].access-key` | `string` | — | Access Key（访问密钥，公开标识）<br>可选值：—<br><strong>注意</strong>：敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：SignProperties.java:216</span> |
| `ypbin.sign.apps[].secret-key` | `string` | — | Secret Key（私有密钥，参与签名，不下发）<br>可选值：—<br><strong>注意</strong>：必须保密，建议加密存储并支持轮换。 / 敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：SignProperties.java:218</span> |
| `ypbin.sign.apps[].app-name` | `string` | — | 应用名称<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:220</span> |
| `ypbin.sign.apps[].expire-time` | `localDateTime` | — | 失效时间，为空表示永不过期<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:222</span> |
| `ypbin.sign.apps[].enabled` | `boolean` | true | 是否启用<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:224</span> |
| `ypbin.sign.apps[].tenant-id` | `long` | — | 所属租户 ID（可选；为空表示不做租户校验）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:226</span> |
| `ypbin.sign.apps[].scopes` | `list<String>` | new ArrayList&lt;&gt;() | 作用域集合（可选；为空表示不限制）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:228</span> |
| `ypbin.sign.apps[].rate-limit-qps` | `integer` | — | 应用级 QPS 配额（空或 &lt;=0 表示不限）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:230</span> |
| `ypbin.sign.apps[].daily-quota` | `integer` | — | 应用级日调用配额（空或 &lt;=0 表示不限）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:232</span> |
| `ypbin.sign.apps[].ip-whitelist` | `string` | — | 来源 IP 白名单（CIDR 逗号分隔；空表示不限来源）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SignProperties.java:234</span> |

</div>


## ypbin-starter-social


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.social.enabled` | `boolean` | true | 是否启用第三方登录（JustAuth）自动配置。<br>可选值：—<br><strong>注意</strong>：— |

</div>


## ypbin-starter-storage


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.storage.auto-local-enabled` | `boolean` | true | 未配置任何本地/OSS 源时是否自动启用一个本地源；默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:47</span> |
| `ypbin.storage.default-platform` | `string` | — | 默认存储平台标识<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:44</span> |
| `ypbin.storage.enabled` | `boolean` | true | 是否启用存储模块，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:41</span> |
| `ypbin.storage.local` | `list<StorageProperties$LocalConfig>` | — | 本地存储源列表<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:53</span> |
| `ypbin.storage.max-file-size` | `long` | 104857600 | 单次上传默认最大字节数，默认 100MB；-1 表示不限制<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:50</span> |
| `ypbin.storage.oss` | `list<StorageProperties$OssConfig>` | — | S3 兼容对象存储源列表<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:56</span> |
| `ypbin.storage.local[].platform` | `string` | — | 平台标识（唯一键）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:116</span> |
| `ypbin.storage.local[].enabled` | `boolean` | true | 是否启用<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:119</span> |
| `ypbin.storage.local[].base-path` | `string` | — | 存储根目录<br>可选值：—<br><strong>注意</strong>：目录需限制操作系统权限，避免暴露敏感文件。<br><span class="cfg-src">来源：StorageProperties.java:122</span> |
| `ypbin.storage.local[].domain` | `string` | "" | 访问域名前缀（拼接生成 URL）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:125</span> |
| `ypbin.storage.local[].allowed-extensions` | `list<String>` | new ArrayList&lt;&gt;() | 允许上传的扩展名白名单（小写、不含点，如 {@code png}）。 &lt;p&gt;非空时&lt;b&gt;只放行&lt;/b&gt;列出的扩展名（白名单优先于黑名单，无扩展名的文件同样被拒绝）； 为空时退回黑名单模式，内置拒绝可执行/脚本后缀。&lt;/p&gt; /<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:133</span> |
| `ypbin.storage.local[].blocked-extensions` | `list<String>` | new ArrayList&lt;&gt;() | 额外拒绝的扩展名黑名单（小写、不含点）。 &lt;p&gt;语义是&lt;b&gt;追加&lt;/b&gt;到内置拒绝集合（{@code jsp}/{@code php}/{@code sh}/{@code exe} 等）， 不能借此放行内置项；确需上传此类文件时用 {@link #allowedExtensions} 显式白名单。&lt;/p&gt; /<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:141</span> |
| `ypbin.storage.local[].tmp-dir` | `string` | "" | 上传临时文件目录；为空表示与目标文件同目录（同一文件系统，移入为原子操作）。 &lt;p&gt;指向独立挂载点（如内存盘）时临时目录与存储根目录可能不在同一文件系统， 此时策略会自动回退为「复制到目标目录 + 原子改名」并输出 WARN，不会留下残缺文件。&lt;/p&gt; /<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:149</span> |
| `ypbin.storage.oss[].platform` | `string` | — | 平台标识（唯一键）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:220</span> |
| `ypbin.storage.oss[].enabled` | `boolean` | true | 是否启用<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:223</span> |
| `ypbin.storage.oss[].endpoint` | `string` | — | 服务端点<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:226</span> |
| `ypbin.storage.oss[].region` | `string` | "us-east-1" | 区域<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:229</span> |
| `ypbin.storage.oss[].access-key` | `string` | — | 访问密钥 ID<br>可选值：—<br><strong>注意</strong>：通过环境变量或密钥管理服务注入。 / 敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：StorageProperties.java:232</span> |
| `ypbin.storage.oss[].secret-key` | `string` | — | 访问密钥<br>可选值：—<br><strong>注意</strong>：禁止写入仓库或日志。 / 敏感配置不得提交到版本库或打印到日志，生产环境应使用环境变量或密钥管理服务。<br><span class="cfg-src">来源：StorageProperties.java:235</span> |
| `ypbin.storage.oss[].bucket` | `string` | — | 桶名<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:238</span> |
| `ypbin.storage.oss[].path-style-access` | `boolean` | true | 是否使用 path-style 访问（MinIO 等需开启）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:241</span> |
| `ypbin.storage.oss[].domain` | `string` | "" | 访问域名前缀（自定义 CDN 域名，为空则由客户端生成）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:244</span> |
| `ypbin.storage.oss[].api-call-timeout-seconds` | `int` | 30 | 单次 API 调用总超时（秒），含重试；默认 30<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:247</span> |
| `ypbin.storage.oss[].api-call-attempt-timeout-seconds` | `int` | 10 | 单次尝试超时（秒，含建连与一次往返）；默认 10<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：StorageProperties.java:250</span> |
| `spring.servlet.multipart.max-file-size` | `dataSize` | — | Servlet 单文件上传上限；应与 ypbin.storage.max-file-size 协同。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:902</span> |
| `spring.servlet.multipart.max-request-size` | `dataSize` | — | Servlet 单请求 multipart 总大小上限。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：MODULES.md:902</span> |

</div>


## ypbin-starter-tools


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.lock.enabled` | `boolean` | true | 是否启用租约锁（长任务分布式互斥）。关闭后退回「每个副本都执行」，仅单实例部署可关。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LeaseLockProperties.java:43</span> |
| `ypbin.lock.fail-open` | `boolean` | true | 锁存储不可用时是否继续执行任务。true（默认）=fail-open，多副本可能重复执行；false=fail-closed，存储异常直接上抛。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LeaseLockProperties.java:60</span> |
| `ypbin.lock.key-prefix` | `string` | ypbin:lease-lock: | 租约锁键前缀（所有任务锁键都带它，便于在 Redis 里识别与控制）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LeaseLockProperties.java:46</span> |
| `ypbin.lock.metric-prefix` | `string` | ypbin.lock | 租约锁指标名前缀（skipped/unavailable/renew.failed 三个计数器挂在其下）；库不把宿主应用域名写死进指标名。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LeaseLockProperties.java:68</span> |
| `ypbin.lock.renew-interval` | `duration` | 20s | 续期间隔（必须小于 ttl，否则锁会在第一次续期之前过期，多副本下并发执行）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LeaseLockProperties.java:52</span> |
| `ypbin.lock.ttl` | `duration` | 60s | 租约时长（持锁实例崩溃后，最坏这么久别的实例才能接管）。必须大于 renew-interval。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：LeaseLockProperties.java:49</span> |
| `ypbin.tools.idempotent.distributed` | `boolean` | true | 幂等存储是否优先使用 Redis 分布式实现（存在 StringRedisTemplate 时生效），否则使用内存兜底。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.tools.idempotent.enabled` | `boolean` | true | 是否启用幂等切面 @Idempotent。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.tools.lock.enabled` | `boolean` | true | 是否启用分布式锁切面 @DistributedLock。存在 Redis 时用分布式锁，否则退化为单机内存锁。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.tools.rate-limit.distributed` | `boolean` | true | 限流存储是否优先使用 Redis 分布式实现（存在 StringRedisTemplate 时生效），否则使用内存兜底。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.tools.rate-limit.enabled` | `boolean` | true | 是否启用限流切面 @RateLimit。<br>可选值：—<br><strong>注意</strong>：— |
| `ypbin.tools.rate-limit.trust-forwarded` | `boolean` | false | byIp 限流是否信任转发头（X-Forwarded-For/X-Real-IP 等）解析客户端 IP。默认 false：只取真实对端地址（request.getRemoteAddr()），防伪造转发头绕过限流；确经可信反向代理清洗转发头时置 true。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RateLimitProperties.java:35</span> |
| `ypbin.tools.trusted-proxies` | `list<String>` | — | 可信代理（精确 IP 或 CIDR）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ToolsProperties.java:42</span> |

</div>


## ypbin-starter-tracking


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.tracking.anonymize-ip` | `boolean` | true | 是否对客户端 IP 做截断脱敏（IPv4 保留 /24、IPv6 保留 /64），默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TrackingProperties.java:78</span> |
| `ypbin.tracking.app-id` | `string` |  | 应用标识；请求体未提供 appId 时使用，仍为空则该维度不写<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TrackingProperties.java:75</span> |
| `ypbin.tracking.batch-size` | `integer` | 200 | 单批落库条数<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TrackingProperties.java:52</span> |
| `ypbin.tracking.enabled` | `boolean` | false | 是否启用埋点能力（装配 TrackEventSink 等内核 Bean），默认关闭<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TrackingProperties.java:35</span> |
| `ypbin.tracking.flush-interval-ms` | `long` | 1000 | 定时刷新间隔（毫秒）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TrackingProperties.java:55</span> |
| `ypbin.tracking.ingest-enabled` | `boolean` | false | 是否启用采集端点，默认关闭。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TrackingProperties.java:43</span> |
| `ypbin.tracking.max-events-per-request` | `integer` | 50 | 单个请求允许携带的最大事件数，超出部分拒绝并计数<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TrackingProperties.java:61</span> |
| `ypbin.tracking.max-payload-bytes` | `integer` | 8192 | 单个事件属性的最大字节数（UTF-8），超出即拒绝该事件<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TrackingProperties.java:64</span> |
| `ypbin.tracking.max-request-bytes` | `integer` | 262144 | 单个请求体最大字节数，超出即整体拒绝。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TrackingProperties.java:72</span> |
| `ypbin.tracking.path` | `string` | /tracking/ingest | 采集端点路径（网关前带服务短名，如 /system/tracking/ingest）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TrackingProperties.java:46</span> |
| `ypbin.tracking.queue-capacity` | `integer` | 10000 | 有界队列容量，满即丢弃新事件并计数（严禁无界队列）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TrackingProperties.java:49</span> |
| `ypbin.tracking.sink-retry-backoff-ms` | `long` | 100 | 落点写入失败后、重试前的退避毫秒数；重试一次仍失败即整批丢弃并计数（不无限重试）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TrackingProperties.java:58</span> |
| `ypbin.tracking.trust-forwarded` | `boolean` | false | 记录客户端 IP 时是否信任反向代理注入的转发头（X-Forwarded-For / X-Real-IP），默认不信任。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：TrackingProperties.java:86</span> |

</div>


## ypbin-starter-web


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.web.api-version.default-version` | `string` | 1.0 | 缺省版本：请求未携带版本时使用；为空表示无缺省版本（仅匹配未声明版本的映射）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiVersionProperties.java:56</span> |
| `ypbin.web.api-version.enabled` | `boolean` | false | 是否启用 API 版本管理，默认关闭<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiVersionProperties.java:38</span> |
| `ypbin.web.api-version.header-name` | `string` | X-Api-Version | HEADER 方式下的请求头名<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiVersionProperties.java:44</span> |
| `ypbin.web.api-version.path-segment-index` | `integer` | 1 | PATH&#95;SEGMENT 方式下的路径段下标（从 1 开始，1 表示首段）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiVersionProperties.java:50</span> |
| `ypbin.web.api-version.query-param` | `string` | version | QUERY&#95;PARAM 方式下的查询参数名<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiVersionProperties.java:47</span> |
| `ypbin.web.api-version.resolver` | `apiVersionProperties$Resolver` | header | 版本解析方式：HEADER（默认）/ QUERY&#95;PARAM / PATH&#95;SEGMENT<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiVersionProperties.java:41</span> |
| `ypbin.web.api-version.supported-versions` | `list<String>` | — | 显式支持的版本清单，为空表示自动探测（由已注册映射的 version 声明推导）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiVersionProperties.java:59</span> |
| `ypbin.web.api-version.version-required` | `boolean` | false | 是否要求请求必须携带版本；false 时缺省使用 #defaultVersion<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：ApiVersionProperties.java:53</span> |
| `ypbin.web.base-enum.enabled` | `boolean` | true | 条件开关：ypbin.web.base-enum.enabled=true 时装配 WebAutoConfiguration。<br>可选值：true<br><strong>注意</strong>：—<br><span class="cfg-src">来源：WebAutoConfiguration.java:104</span> |
| `ypbin.web.cors.allow-credentials` | `boolean` | false | 是否允许携带凭证（Cookie / Authorization）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：CorsProperties.java:62</span> |
| `ypbin.web.cors.allowed-headers` | `list<String>` | &#42; | 允许的请求头<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：CorsProperties.java:50</span> |
| `ypbin.web.cors.allowed-methods` | `list<String>` | &#42; | 允许的请求方法<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：CorsProperties.java:47</span> |
| `ypbin.web.cors.allowed-origin-patterns` | `list<String>` | — | 允许的来源模式（支持 https&#58;//&#42;.example.com 形式）。<br>可选值：—<br><strong>注意</strong>：生产环境避免通配跨域来源；启用凭证时必须使用受控来源。<br><span class="cfg-src">来源：CorsProperties.java:44</span> |
| `ypbin.web.cors.enabled` | `boolean` | false | 是否启用跨域，默认关闭<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：CorsProperties.java:36</span> |
| `ypbin.web.cors.exposed-headers` | `list<String>` | — | 暴露给浏览器的响应头<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：CorsProperties.java:53</span> |
| `ypbin.web.cors.max-age` | `long` | 3600 | 预检请求缓存时间（秒）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：CorsProperties.java:65</span> |
| `ypbin.web.repeatable-read.enabled` | `boolean` | false | 是否启用可重复读请求过滤器，默认关闭（签名等需要重复读 body 的能力依赖它，需显式开启）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RepeatableReadProperties.java:33</span> |
| `ypbin.web.repeatable-read.max-body-bytes` | `long` | — | 单请求可缓存请求体的最大字节数，默认 10MB；超限请求体拒绝缓存并中止读取（防止超大请求体占满内存）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RepeatableReadProperties.java:36</span> |
| `ypbin.web.request-id.enabled` | `boolean` | true | 是否启用请求 ID 与 MDC 关联，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RequestIdMdcProperties.java:32</span> |
| `ypbin.web.request-id.header-name` | `string` | X-Request-Id | 请求头名称，默认 X-Request-Id<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RequestIdMdcProperties.java:35</span> |
| `ypbin.web.request-id.mdc-key` | `string` | requestId | 写入 MDC 的键名，默认 requestId<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：RequestIdMdcProperties.java:38</span> |
| `ypbin.web.security-headers.enabled` | `boolean` | true | 是否启用安全响应头过滤器，默认开启<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SecurityHeadersProperties.java:70</span> |
| `ypbin.web.security-headers.headers` | `map<String,String>` | <code class="cfg-value">X-Content-Type-Options=nosniff / X-Frame-Options=SAMEORIGIN / Referrer-Policy=strict-origin-when-cross-origin</code> | 头名 → 头值；值为空字符串表示不注入该头<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：SecurityHeadersProperties.java:73</span> |
| `ypbin.web.xss.enabled` | `boolean` | false | 是否启用 XSS 过滤，默认关闭（需显式开启）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：XssProperties.java:34</span> |
| `ypbin.web.xss.excludes` | `list<String>` | — | 放行路径（这些路径不做 XSS 清洗），支持 Ant 风格<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：XssProperties.java:37</span> |
| `spring.mvc.throw-exception-if-no-handler-found` | `boolean` | true | 未匹配处理器时抛出异常，以便统一输出 JSON 404。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：WebDefaultsEnvironmentPostProcessor.java:48</span> |
| `spring.web.resources.add-mappings` | `boolean` | false | 是否启用默认静态资源映射；starter 默认关闭以确保未知路径进入统一 404。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：WebDefaultsEnvironmentPostProcessor.java:50</span> |
| `spring.threads.virtual.enabled` | `boolean` | true | JDK 21 虚拟线程开关；starter 以最低优先级默认开启，让 Tomcat 请求处理使用虚拟线程。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：WebDefaultsEnvironmentPostProcessor.java:55</span> |

</div>


## ypbin-starter-xxljob


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.xxl-job.access-token` | `string` |  | 执行器通讯 Token。<br>可选值：—<br><strong>注意</strong>：3.5.0 起为执行器（AppName）维度且不可为空，须与调度中心 admin 中该 appname 的 access&#95;token 一致。 / admin 与执行器必须同版本成对升级到 3.5.0，否则注册/调度在运行期失败。<br><span class="cfg-src">来源：XxlJobProperties.java:59</span> |
| `ypbin.xxl-job.address` | `string` | — | 执行器注册地址（为空时自动注册本机 IP）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：XxlJobProperties.java:65</span> |
| `ypbin.xxl-job.admin-addresses` | `string` | — | 调度中心地址（多个逗号分隔），如 http&#58;//localhost:8080/xxl-job-admin<br>可选值：—<br><strong>注意</strong>：缺失时启动即抛错暴露，禁止静默降级<br><span class="cfg-src">来源：XxlJobProperties.java:50</span> |
| `ypbin.xxl-job.appname` | `string` | — | 执行器名称（AppName），admin 端按此注册与路由<br>可选值：—<br><strong>注意</strong>：缺失时启动即抛错暴露，禁止静默降级<br><span class="cfg-src">来源：XxlJobProperties.java:62</span> |
| `ypbin.xxl-job.enabled` | `boolean` | false | 是否启用 XXL-JOB 执行器<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：XxlJobProperties.java:47</span> |
| `ypbin.xxl-job.glue-enabled` | `boolean` | false | 是否启用 GLUE（非 BEAN）模式任务（3.5.0 新增，执行器维度；&#42;&#42;默认关闭&#42;&#42;）。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：XxlJobProperties.java:92</span> |
| `ypbin.xxl-job.ip` | `string` | — | 执行器 IP（为空自动获取）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：XxlJobProperties.java:68</span> |
| `ypbin.xxl-job.log-path` | `string` | — | 执行器日志保存路径。<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：XxlJobProperties.java:79</span> |
| `ypbin.xxl-job.log-retention-days` | `integer` | 30 | 执行器日志保存天数（默认 30）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：XxlJobProperties.java:82</span> |
| `ypbin.xxl-job.port` | `integer` | 9999 | 执行器端口（执行器与 admin 通讯用，默认 9999）<br>可选值：—<br><strong>注意</strong>：—<br><span class="cfg-src">来源：XxlJobProperties.java:71</span> |

</div>


## ypbin-starter-extension-datapermission


<div class="table-scroll">

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `ypbin.data-permission.enabled` | `boolean` | — | 条件开关：ypbin.data-permission.enabled=true 时装配 DataPermissionAutoConfiguration。<br>可选值：true<br><strong>注意</strong>：—<br><span class="cfg-src">来源：DataPermissionAutoConfiguration.java:55</span> |

</div>

