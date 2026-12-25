# 知源 · 多模态知识库问答

把操作手册、制度文件和扫描资料整理成可检索的知识库。提问时可以逐条打开回答中的编号引用，回到原文核对依据。适合团队查阅内部资料，也适合个人对照多份文档做研究。

[在线入口](http://123.57.92.56:8000/rag/) · [部署指南](docs/部署指南.md) · [架构与源码](docs/README.md) · [检索评测](evaluation/README.md)

## 用一份手册验证回答

1. 登录后创建知识库，上传一份包含明确操作步骤的 PDF、DOCX、TXT 或 Markdown 文档，等待入库完成。
2. 选择该知识库，关闭联网搜索，提问「办理退换货需要哪些材料？请分别标出依据」。
3. 打开回答中的引用，核对文档名、原文片段和可用的页码。接着追问「线上订单和门店订单分别如何办理？」并对比两组引用。
4. 若只需临时讨论一张截图，可作为会话附件加入。需要团队复用时，再将资料复制到知识库。

公开入口需要账号，使用 HTTP。涉及真实凭据或内部文档时，请在本机或受信任的 HTTPS 环境中操作。

## 从上传到回答

| 环节 | 实现 |
|---|---|
| 解析与入库 | [文件管线](app/file_pipeline.py) 提取文本层，按需执行 OCR，保留来源位置。[后台任务](app/worker.py) 负责处理文档和附件，支持任务续租与自动重试。 |
| 检索与排序 | 按成员权限确定可读知识库。BGE-M3 生成向量，PostgreSQL 与 pgvector 召回候选片段，再由交叉编码器精排。 |
| 回答与引用 | [问答服务](app/chat_service.py) 组织检索证据、会话上下文和可选网络来源，通过 SSE 流式返回内容与编号引用。 |
| 界面与协作 | [Vue 客户端](frontend/README.md) 提供引用抽屉、附件管理、流式会话恢复和草稿保护。库成员分为所有者、编辑者与读者。 |

OCR 和向量化在部署环境内运行。调用外部模型或联网搜索时，问题、相关上下文或检索片段可能发往服务商。敏感资料入库前应确认数据使用范围。

## 本地运行

准备 Python 3.12、Node.js 22、Docker Compose 和模型 API Key。以下命令适用于 Linux 或 macOS 的全新工作目录。已有配置请保留。

**准备依赖和数据库**

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
cp .env.example .env
docker compose up -d postgres
```

在 `.env` 设置 `LLM_BASE_URL`、`LLM_MODEL` 和 `LLM_API_KEY`。如需联网搜索，再配置 `TAVILY_API_KEY`。默认开发数据库监听 5435 端口。

**准备模型并启动 API**

首次下载需要网络和足够的本地磁盘空间。数据库就绪后运行迁移，按提示为初始管理员设置密码。

```sh
export HF_HOME="$PWD/.hf-cache"
HF_HUB_OFFLINE=0 python -c "from huggingface_hub import snapshot_download; snapshot_download('BAAI/bge-m3'); snapshot_download('BAAI/bge-reranker-base')"
python -m app.migrate
python -m app.admin bootstrap admin
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

**启动后台任务与前端**

在第二个终端从仓库根目录执行 `.venv/bin/python -m app.worker`。保持 Worker 运行，它将从队列中领取文档并完成解析、向量化和入库。

在第三个终端启动前端，然后打开 [本地知识库](http://127.0.0.1:5173/)。

```sh
cd frontend
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

## 开发与维护

在已激活虚拟环境的仓库根目录运行 `python -m pytest tests -q`。前端测试和构建分别使用 `npm --prefix frontend test`、`npm --prefix frontend run build`。备份时请同时保存数据库和上传目录。进一步了解[会话附件与视觉模型](docs/多模态聊天与会话附件.md)。
