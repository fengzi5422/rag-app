# 知源前端

Vue 3 + Vite + Element Plus。提供登录、知识库/资料管理、权限、流式问答、模型模式、会话附件和引用抽屉。

```bash
npm ci
npm run dev -- --host localhost --port 5173 --strictPort
```

开发时 API 默认为 `http://当前浏览器hostname:8000`，Cookie 与 CSRF 由 API 客户端管理。启动前端前，请完成数据库迁移，启动 API 和负责文档入库的 Worker。

## 生产构建

在 Linux Shell 中运行以下命令。

```bash
VITE_API_BASE_URL=https://rag.example.com/api npm run build
```

使用 PowerShell 时，先执行 `$env:VITE_API_BASE_URL='https://rag.example.com/api'`，再运行 `npm run build`。构建时会把 API 地址写入静态资源。切换地址后重新构建并发布 `dist/` 目录。

`src/api/` 封装接口，`src/composables/useChatStream.js` 处理 SSE，`src/views/Chat.vue` 编排交互，`src/components/AttachmentComposer.vue` 管理附件选择和轮询。运行 `npm test` 可通过 Vitest 检查前端交互。

详见[总 README](../README.md)、[部署指南](../docs/部署指南.md)和[Nginx 配置](../deploy/nginx.conf.example)。
