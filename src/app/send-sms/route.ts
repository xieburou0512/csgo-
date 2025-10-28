import { NextRequest, NextResponse } from "next/server";

// 简单的内存存储，生产环境建议使用Redis
const requestTracker = new Map<string, { count: number; lastRequest: number }>();
const suspiciousIPs = new Set<string>(); // 可疑IP黑名单

// 配置项
const CONFIG = {
  MAX_REQUESTS_PER_MINUTE: 1, // 每分钟最多1次请求（更严格）
  MAX_REQUESTS_PER_HOUR: 5,   // 每小时最多5次请求（更严格）
  MAX_REQUESTS_PER_DAY: 10,   // 每天最多10次请求（新增）
  COOLDOWN_MINUTES: 1,        // 冷却时间2分钟（更严格）
  BACKEND_API_URL: process.env.BACKEND_API_URL, // 通过nginx代理的后端API地址
  // 🔧 如果需要修改API路径，请更改以下路径：
  SMS_API_PATH: "/api/authentication/code/phone", // nginx会代理/api/*到cs.enjoyst.com
  
  // 🔒 安全配置
  ALLOWED_ORIGINS: [
    "http://localhost:3000",
    "http://192.168.31.19",
    "http://testcsgo.ainodex.com",
    "https://jt2.eskins.xn--fiqs8s"
  ],
  REQUIRE_REFERER: true,      // 要求有Referer头
  BLOCK_SUSPICIOUS_USER_AGENTS: true, // 阻止可疑User-Agent
};

interface SMSRequest {
  phone: string;
}

// 验证手机号格式
function isValidPhone(phone: string): boolean {
  const phoneRegex = /^1[3-9]\d{9}$/;
  return phoneRegex.test(phone);
}

// 获取客户端IP地址
function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIP = request.headers.get("x-real-ip");
  
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  if (realIP) {
    return realIP.trim();
  }
  return "unknown";
}

// 🔒 安全检查：验证请求来源
function validateRequestOrigin(request: NextRequest): { allowed: boolean; reason?: string } {
  // 检查Referer头
  if (CONFIG.REQUIRE_REFERER) {
    const referer = request.headers.get("referer");
    if (!referer) {
      return { allowed: false, reason: "缺少Referer头，疑似非浏览器请求" };
    }
    
    const isValidOrigin = CONFIG.ALLOWED_ORIGINS.some(origin => 
      referer.startsWith(origin)
    );
    
    if (!isValidOrigin) {
      return { allowed: false, reason: `非法来源: ${referer}` };
    }
  }
  
  // 检查User-Agent
  if (CONFIG.BLOCK_SUSPICIOUS_USER_AGENTS) {
    const userAgent = request.headers.get("user-agent") || "";
    
    // 可疑的User-Agent模式
    const suspiciousPatterns = [
      /postman/i,
      /insomnia/i,
      /curl/i,
      /wget/i,
      /python/i,
      /requests/i,
      /http/i,
      /bot/i,
      /crawler/i,
      /scraper/i
    ];
    
    const isSuspicious = suspiciousPatterns.some(pattern => 
      pattern.test(userAgent)
    );
    
    if (isSuspicious) {
      return { allowed: false, reason: `可疑User-Agent: ${userAgent}` };
    }
    
    // 检查是否为空或过短的User-Agent
    if (userAgent.length < 20) {
      return { allowed: false, reason: "User-Agent过短，疑似伪造" };
    }
  }
  
  return { allowed: true };
}

// 🔒 增强的频率限制检查
function checkRateLimit(identifier: string, clientIP: string): { allowed: boolean; message?: string } {
  const now = Date.now();
  
  // 检查IP是否在黑名单中
  if (suspiciousIPs.has(clientIP)) {
    return { allowed: false, message: "IP已被列入黑名单" };
  }
  
  const record = requestTracker.get(identifier);
  
  if (!record) {
    requestTracker.set(identifier, { count: 1, lastRequest: now });
    return { allowed: true };
  }
  
  const timeDiff = now - record.lastRequest;
  const minutesDiff = timeDiff / (1000 * 60);
  const hoursDiff = timeDiff / (1000 * 60 * 60);
  const daysDiff = timeDiff / (1000 * 60 * 60 * 24);
  
  // 检查冷却时间
  if (minutesDiff < CONFIG.COOLDOWN_MINUTES) {
    return { 
      allowed: false, 
      message: `请等待 ${Math.ceil(CONFIG.COOLDOWN_MINUTES - minutesDiff)} 分钟后再试` 
    };
  }
  
  // 重置计数器（每天）
  if (daysDiff >= 1) {
    requestTracker.set(identifier, { count: 1, lastRequest: now });
    return { allowed: true };
  }
  
  // 检查每日限制
  if (record.count >= CONFIG.MAX_REQUESTS_PER_DAY) {
    // 超过每日限制，加入可疑IP列表
    suspiciousIPs.add(clientIP);
    return { 
      allowed: false, 
      message: "每日请求次数已达上限" 
    };
  }
  
  // 检查每小时限制
  if (hoursDiff < 1 && record.count >= CONFIG.MAX_REQUESTS_PER_HOUR) {
    return { 
      allowed: false, 
      message: "每小时请求次数已达上限，请稍后再试" 
    };
  }
  
  // 更新记录
  record.count += 1;
  record.lastRequest = now;
  requestTracker.set(identifier, record);
  
  return { allowed: true };
}

// 🔒 记录可疑活动
function logSuspiciousActivity(clientIP: string, reason: string, phone?: string) {
  const timestamp = new Date().toISOString();
  // 生产环境中，这里应该发送到监控系统或安全日志
}

export async function POST(request: NextRequest) {
  const clientIP = getClientIP(request);
  
  try {
    // 🔒 第一层安全检查：验证请求来源
    const originCheck = validateRequestOrigin(request);
    if (!originCheck.allowed) {
      logSuspiciousActivity(clientIP, originCheck.reason!);
      return NextResponse.json(
        { code: 403, message: "访问被拒绝" },
        { status: 403 }
      );
    }
    
    // 解析请求体
    const body: SMSRequest = await request.json();
    const { phone } = body;
    
    // 验证手机号
    if (!phone || !isValidPhone(phone)) {
      logSuspiciousActivity(clientIP, "无效手机号", phone);
      return NextResponse.json(
        { code: 400, message: "请输入有效的手机号码" },
        { status: 200 }
      );
    }
    
    // 获取客户端标识符（IP + 手机号）
    const identifier = `${clientIP}:${phone}`;
    
    // 🔒 第二层安全检查：频率限制
    const rateLimit = checkRateLimit(identifier, clientIP);
    if (!rateLimit.allowed) {
      logSuspiciousActivity(clientIP, `频率限制: ${rateLimit.message}`, phone);
      return NextResponse.json(
        { code: 429, message: rateLimit.message },
        { status: 200 }
      );
    }
    
    // 获取认证token（如果存在）
    const authToken = request.headers.get("authorization");
    
    // 构建后端API URL（通过nginx代理）
    const backendUrl = `${CONFIG.BACKEND_API_URL}${CONFIG.SMS_API_PATH}`;
    // 模拟nginx的请求头设置
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      "X-Real-IP": clientIP,
      "X-Forwarded-For": clientIP,
      "X-Forwarded-Proto": "http",
      "User-Agent": "PostmanRuntime-ApipostRuntime/1.1.0",
      "Accept-Encoding": "",
      "X-NginX-Proxy": "true",
    };
    
    if (authToken) {
      headers["Authorization"] = authToken;
    }
    
    // 调用后端API（通过nginx代理）
    const backendResponse = await fetch(backendUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({ phone }),
    });
    // 检查响应是否成功
    if (!backendResponse.ok) {
      const errorText = await backendResponse.text();
      
      if (backendResponse.status === 404) {
        return NextResponse.json(
          { 
            code: 404, 
            message: `API端点不存在: ${CONFIG.SMS_API_PATH}`,
            details: "nginx代理到后端服务器后返回404"
          },
          { status: 404 }
        );
      }
      
      return NextResponse.json(
        { 
          code: backendResponse.status, 
          message: `nginx代理错误: ${backendResponse.status} ${backendResponse.statusText}`,
          details: errorText 
        },
        { status: backendResponse.status }
      );
    }
    
    const responseData = await backendResponse.json();
    
    // 返回后端响应
    return NextResponse.json(responseData, { 
      status: backendResponse.status 
    });
    
  } catch (error: any) {
    logSuspiciousActivity(clientIP, `系统错误: ${error.message}`);
    
    let errorMessage = "服务器内部错误";
    if (error.message) {
      if (error.message.includes("ECONNREFUSED")) {
        errorMessage = "无法连接到nginx服务器，请检查nginx是否正在运行";
      } else if (error.message.includes("fetch")) {
        errorMessage = "无法连接到后端服务器，请检查网络连接";
      } else if (error.message.includes("timeout")) {
        errorMessage = "请求超时，请稍后重试";
      } else if (error.message.includes("JSON")) {
        errorMessage = "请求格式错误";
      }
    }
    
    return NextResponse.json(
      { 
        code: 500, 
        message: errorMessage
      },
      { status: 500 }
    );
  }
}

// 添加GET方法用于健康检查（但不显示敏感信息）
export async function GET() {
  return NextResponse.json({ 
    message: "SMS API is running",
    security: {
      rateLimitEnabled: true,
      originValidationEnabled: CONFIG.REQUIRE_REFERER,
      userAgentValidationEnabled: CONFIG.BLOCK_SUSPICIOUS_USER_AGENTS,
      maxRequestsPerDay: CONFIG.MAX_REQUESTS_PER_DAY
    },
    timestamp: new Date().toISOString()
  });
} 