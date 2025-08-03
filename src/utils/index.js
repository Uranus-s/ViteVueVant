/*
 * @Descripttion: 工具类 使用导入即可集中管理 import utils from '@/utils';  utils.xxx[方法名]
 */
import * as dict from '@/utils/dict';
import * as json from '@/utils/json';

// 暴漏 utils对象  统一管理工具类 方法
const utils = {
    ...dict,
    ...json,
};

export default utils;
