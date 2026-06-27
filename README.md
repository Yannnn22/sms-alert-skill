# SMS Alert Skill

基于阿里云短信服务的 OpenClaw 预警通知技能，用于向指定手机号发送诈骗预警短信。

## 功能

- 向监护人手机号发送诈骗/风险预警短信
- 支持自定义风险等级（默认：高危）
- 完整的错误处理和日志记录
- 作为 OpenClaw 技能集成，可通过 action 调用

## 环境变量

| 变量名 | 必填 | 说明 |
|--------|------|------|
| `SMS_ACCESS_KEY_ID` | 是 | 阿里云 AccessKey ID |
| `SMS_ACCESS_KEY_SECRET` | 是 | 阿里云 AccessKey Secret |
| `SMS_SIGN_NAME` | 是 | 短信签名（需在阿里云后台审核通过） |
| `SMS_TEMPLATE_CODE` | 否 | 短信模板 Code（默认：SMS_123456789） |

在项目根目录创建 `.env` 文件配置上述变量（参见 `.env.example`）。

## 使用

### 作为 OpenClaw 技能

```bash
openclaw message send --action send-sms-alert --params '{
  "phoneNumber": "13800138000",
  "message": "检测到您的账户有异常登录行为",
  "riskLevel": "高危"
}'
```

### 参数

| 参数 | 类型 | 必填 | 默认值 | 描述 |
|------|------|------|--------|------|
| phoneNumber | string | 是 | — | 监护人手机号 |
| message | string | 是 | — | 预警内容 |
| riskLevel | string | 否 | "高危" | 风险等级 |

## 开发

```bash
# 安装依赖
npm install

# 构建
npm run build

# 开发模式（watch）
npm run dev
```

## 技术栈

- **TypeScript** — 类型安全
- **@alicloud/dysmsapi20170525** — 阿里云短信 SDK
- **dotenv** — 环境变量管理

## 许可证

MIT
