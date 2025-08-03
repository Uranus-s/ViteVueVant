/*
 * @Descripttion: api 集中管理 调用使用 import API from '@/api'  API.xxx[该模块名标识].xxx[接口名] 方式统一调用 保证代码风格统一
 */

import * as testAPI from './test';

const API = {
  test: { ...testAPI },
  // 其他模块...
};

export default API;
