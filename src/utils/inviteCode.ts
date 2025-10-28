/**
 * 简单的邀请码管理工具
 */

const INVITE_CODE_KEY = 'invite_code';

/**
 * 检查 URL 中是否有 code 参数并存储到 sessionStorage
 * 在任何页面调用即可自动处理
 */
export const checkAndStoreInviteCode = () => {
  if (typeof window === 'undefined') return;
  
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');
  
  if (code) {
    sessionStorage.setItem(INVITE_CODE_KEY, code);
  }
};

/**
 * 获取 sessionStorage 中的邀请码
 */
export const getInviteCode = (): string | null => {
  if (typeof window === 'undefined') return null;
  return sessionStorage.getItem(INVITE_CODE_KEY);
};

/**
 * 清除邀请码（登录成功后调用）
 */
export const clearInviteCode = () => {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem(INVITE_CODE_KEY);
}; 