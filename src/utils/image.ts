/**
 * 图片URL转换工具
 * 将本地图片路径转换为线上图片URL
 */

const CDN_BASE_URL = 'https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/assets';

/**
 * 获取线上图片URL
 * @param imagePath 图片路径，例如：'header/icon2.png' 或 '/header/icon2.png'
 * @returns 完整的线上图片URL
 */
export function getImageUrl(imagePath: string): string {
  // 移除开头的斜杠
  const cleanPath = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;
  const url = `${CDN_BASE_URL}/${cleanPath}`;
  
  return url;
}

/**
 * 快捷方法：直接传入完整的assets路径
 * @param assetsPath 例如：'@/assets/header/icon2.png' 或 'assets/header/icon2.png'
 * @returns 完整的线上图片URL
 */
export function getAssetUrl(assetsPath: string): string {
  // 移除 @/assets/ 或 assets/ 前缀
  const cleanPath = assetsPath
    .replace(/^@\/assets\//, '')
    .replace(/^assets\//, '');
  return getImageUrl(cleanPath);
}

/**
 * 测试图片是否可以访问
 * @param imagePath 图片路径
 * @returns Promise<boolean>
 */
export async function testImageUrl(imagePath: string): Promise<boolean> {
  const url = getImageUrl(imagePath);
  
  try {
    const response = await fetch(url, { method: 'HEAD' });
    const isAccessible = response.ok;
    return isAccessible;
  } catch (error) {
    return false;
  }
}

/**
 * 批量测试图片URL
 * @param imagePaths 图片路径数组
 */
export async function batchTestImages(imagePaths: string[]): Promise<void> {
  for (const path of imagePaths) {
    await testImageUrl(path);
  }
}

// 默认导出
export default getImageUrl;