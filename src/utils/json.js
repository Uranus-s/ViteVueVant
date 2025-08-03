/**
 * 将对象安全地转成 JSON 字符串
 * @param {any} obj 任意对象
 * @returns {string} JSON 字符串，失败时返回空字符串
 */
export const stringify = (obj) => {
    try {
        return JSON.stringify(obj);
    } catch (error) {
        console.error('JSON.stringify 出错：', error);
        return '';
    }
}

/**
 * 将 JSON 字符串安全地解析为对象
 * @param {string} str JSON 字符串
 * @returns {object|null} 解析后的对象，失败返回 null
 */
export const parse = (str) => {
    try {
        return JSON.parse(str);
    } catch (error) {
        console.warn('JSON.parse 出错：', error, '原始数据：', str);
        return null;
    }
}

/**
  * 判断一个值是否是合法的 JSON 字符串
  * @param {string} str
  * @returns {boolean}
  */
export const isJSON = (str) => {
    if (typeof str !== 'string') return false;
    try {
        const parsed = JSON.parse(str);
        return typeof parsed === 'object' && parsed !== null;
    } catch {
        return false;
    }
}