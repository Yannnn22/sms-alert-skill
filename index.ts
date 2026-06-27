import * as Dysmsapi from '@alicloud/dysmsapi20170525';
import * as OpenApi from '@alicloud/openapi-client';
import dotenv from 'dotenv';

dotenv.config();

export default async function run(action: string, params: any) {
    if (action !== 'send-sms-alert') {
        return {
            success: false,
            message: `Unsupported action: ${action}`,
            data: null
        };
    }

    const { phoneNumber, message, riskLevel } = params;

    const accessKeyId = process.env.SMS_ACCESS_KEY_ID;
    const accessKeySecret = process.env.SMS_ACCESS_KEY_SECRET;
    const signName = process.env.SMS_SIGN_NAME;
    const templateCode = process.env.SMS_TEMPLATE_CODE || 'SMS_123456789';

    if (!accessKeyId || !accessKeySecret || !signName) {
        console.log('[SMS-ALERT] 缺少必要的配置');
        return {
            success: false,
            message: '缺少必要的配置：SMS_ACCESS_KEY_ID, SMS_ACCESS_KEY_SECRET, SMS_SIGN_NAME',
            data: null
        };
    }

    console.log(`[SMS-ALERT] 发送短信到: ${phoneNumber}`);
    console.log(`[SMS-ALERT] 内容: ${message}`);
    console.log(`[SMS-ALERT] 风险等级: ${riskLevel}`);

    try {
        const config = new OpenApi.Config({
            accessKeyId: accessKeyId,
            accessKeySecret: accessKeySecret,
            endpoint: 'dysmsapi.aliyuncs.com'
        });

        const client = new Dysmsapi.default(config);

        const sendSmsRequest = new Dysmsapi.SendSmsRequest({
            phoneNumbers: phoneNumber,
            signName: signName,
            templateCode: templateCode,
            templateParam: JSON.stringify({
                riskLevel: riskLevel || '高危',
                message: message
            })
        });

        const response = await client.sendSms(sendSmsRequest);

        console.log('[SMS-ALERT] 短信发送成功:', response.body);

        const body = response.body;
        if (!body) {
            return {
                success: false,
                message: '短信发送失败：响应体为空',
                data: {
                    phoneNumber,
                    message,
                    riskLevel,
                    status: "发送失败",
                    timestamp: new Date().toISOString()
                }
            };
        }

        return {
            success: true,
            message: `已成功发送预警短信到手机号 ${phoneNumber}`,
            data: {
                phoneNumber,
                message,
                riskLevel,
                status: "发送成功",
                requestId: body.requestId,
                bizId: body.bizId,
                code: body.code,
                timestamp: new Date().toISOString()
            }
        };
   } catch (error) {
       console.error('[SMS-ALERT] 短信发送失败:', error);
       const errorMessage = error instanceof Error ? error.message : '未知错误';
       
       return {
            success: false,
            message: `预警短信发送失败: ${errorMessage}`,
           data: {
               phoneNumber,
               message,
               riskLevel,
                status: "发送失败",
               error: errorMessage,
               timestamp: new Date().toISOString()
           }
       };
   }
}
