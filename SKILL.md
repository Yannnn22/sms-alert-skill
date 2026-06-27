---
name: sms-alert-skill
description: 向监护人发送短信预警的 OpenClaw 技能。用于在检测到潜在风险时，向指定手机号发送预警短信。
metadata:
  {
    "openclaw": {
      "requires": {
        "env": ["SMS_ACCESS_KEY_ID", "SMS_ACCESS_KEY_SECRET", "SMS_SIGN_NAME"]
      },
      "primaryEnv": "SMS_ACCESS_KEY_ID"
    }
  }
---

# SMS 预警技能

## 功能描述

该技能允许 OpenClaw 向指定的监护人手机号发送诈骗预警短信，帮助及时提醒用户潜在的安全风险。

## 环境配置

在使用该技能前，需要设置以下环境变量：

```bash
export SMS_ACCESS_KEY_ID="你的阿里云AccessKey ID"
export SMS_ACCESS_KEY_SECRET="你的阿里云AccessKey Secret"
export SMS_SIGN_NAME="你的短信签名"
```

或者在工作区根目录创建 `.env` 文件，添加上述配置。

## 使用方法

### 基本用法

技能提供了 `send-sms-alert` 动作，用于发送预警短信：

```bash
openclaw message send --action send-sms-alert --params '{"phoneNumber": "13800138000", "message": "检测到您的账户有异常登录行为", "riskLevel": "高危"}'
```

### 参数说明

| 参数 | 类型 | 必填 | 描述 | 默认值 |
|------|------|------|------|--------|
| phoneNumber | string | 是 | 监护人手机号 | - |
| message | string | 是 | 预警内容 | - |
| riskLevel | string | 否 | 风险等级 | 高危 |

## API 调用说明

该技能使用阿里云短信服务 API，通过阿里云 SDK 调用短信发送接口。

## 注意事项

1. 请确保已正确配置阿里云 AccessKey ID 和 Secret
2. 请确保短信签名已在阿里云后台审核通过
3. 部分短信服务商可能需要在后台配置短信模板，确保模板代码与 `templateCode` 一致

## 错误处理

技能会捕获并处理以下错误：
- 环境变量未配置
- API 调用失败
- 网络错误

错误信息会以 JSON 格式返回，包含 `success: false` 和详细的错误消息。

## 示例

### 发送预警短信

```javascript
// 调用示例
const result = await run('send-sms-alert', {
  phoneNumber: '13800138000',
  message: '检测到您的账户有异常登录行为',
  riskLevel: '高危'
});

console.log(result);
// 成功响应示例
// { success: true, message: '预警短信发送成功', data: { requestId: '123456' } }

// 失败响应示例
// { success: false, message: '短信服务未正确配置', data: null }
```