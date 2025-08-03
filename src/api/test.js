/*
 * @Descripttion: 测试api
 */
import { get } from '@/api/baseRequest';

export function getAgentList(params) {
  return get('/agent/list', params);
}

export function getAgentLis2t(params) {
  return get('/agent/list', params, { showLoading: false, showToast: false });
}
