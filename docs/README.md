# 知源 · 技术文档

[使用方法](../README.md) · [部署指南](部署指南.md) · [从零复刻技术路线](从零复刻技术路线.md) · [检索评测](../evaluation/README.md)

## 模块与职责

| 模块 | 文件 | 主要职责 |
|---|---|---|
| HTTP 入口 | [main.py](../app/main.py) | 上传、模型选项、问答与会话接口 |
| 编排 | [chat_service.py](../app/chat_service.py)、[routing.py](../app/routing.py) | 统一普通/流式阶段执行、证据约束与路由 |
| 权限 | [auth.py](../app/auth.py)、[auth_routes.py](../app/auth_routes.py)、[admin.py](../app/admin.py) | 登录、CSRF、成员与会话归属、管理命令 |
| 存储 | [db.py](../app/db.py)、[migrate.py](../app/migrate.py) | PostgreSQL 模型、事务、记忆快照、schema版本 |
| 文件链路 | [file_pipeline.py](../app/file_pipeline.py)、[parser.py](../app/parser.py)、[chunker.py](../app/chunker.py) | 校验、原件、文本/OCR和位置切块 |
| 模型链路 | [embeddings.py](../app/embeddings.py)、[llm.py](../app/llm.py)、[model_profiles.py](../app/model_profiles.py) | 向量/精排、供应商调用、逐请求参数 |
| 持久任务 | [jobs.py](../app/jobs.py)、[queue_lease.py](../app/queue_lease.py)、[worker.py](../app/worker.py) | 抢占、租约、续期、幂等提交与重试 |
| 会话附件 | [attachments.py](../app/attachments.py)、[attachment_routes.py](../app/attachment_routes.py)、[attachment_context.py](../app/attachment_context.py) | 私有资源、原生视觉/OCR、摘要与片段检索 |
| 可观察与引用 | [operations.py](../app/operations.py)、[sse.py](../app/sse.py)、[sources.py](../app/sources.py) | 健康检查、维护、流事件、引用编号 |
| 界面 | [frontend/src](../frontend/src) | 聊天、附件卡片、资料、权限和引用抽屉 |
| 评测与验证 | [tests](../tests)、[integration_tests](../integration_tests)、[evaluation](../evaluation) | 单元、真实数据库事务、固定检索实验 |

文档入库由 `app/worker.py` 领取任务，问答由 `app/chat_service.py` 统一编排。

## 专题

- [多模态聊天与会话附件](多模态聊天与会话附件.md)
- [编排与会话工作流](编排与会话工作流.md)
- [部署与任务恢复](部署与任务恢复.md)
- [检索实验与固定语料](../evaluation/README.md)
