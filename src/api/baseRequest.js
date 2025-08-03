/*
 * @Descripttion: 基础请求方式 get、post、put、del、postReq（content-type封装）、binaryReq（响应体arraybuffer）、blobReq（响应体blob）
 */
import request from '@/utils/request';

// 封装 GET 请求方法
export function get(url, params, config) {
    return request({
        url,
        method: 'get',
        params,
        ...config
    });
}

// 封装 POST 请求方法 默认json格式
export function post(url, data, config) {
    return request({
        url,
        method: 'post',
        data,
        ...config
    });
}

// 封装 PUT 请求方法
export function put(url, data, config) {
    return request({
        url,
        method: 'put',
        data,
        ...config
    });
}

// 封装 DELETE 请求方法
export function del(url, params, config) {
    return request({
        url,
        method: 'delete',
        params,
        ...config
    });
}

// 封装 POST 请求方法，根据 Content-Type 处理数据
export function postReq(url, data, contentType = 'json', config = {}) {
    let processedData = data;
    const headers = { ...config.headers };

    switch (contentType) {
        case 'json': {
            headers['Content-Type'] = 'application/json';
            processedData = JSON.stringify(data);
            break;
        }
        case 'form': {
            headers['Content-Type'] = 'application/x-www-form-urlencoded';
            processedData = new URLSearchParams(data).toString();
            break;
        }
        case 'multipart': {
            headers['Content-Type'] = 'multipart/form-data';
            const formData = new FormData();
            for (const key in data) {
                if (data[key] !== null && data[key] !== undefined && data[key] !== '') {
                    formData.append(key, data[key]);
                }
            }
            processedData = formData;
            break;
        }
        default:
            throw new Error('Unsupported Content-Type');
    }

    return request({
        url,
        method: 'post',
        data: processedData,
        headers,
        ...config
    });
}

// 封装返回二进制响应体的请求方法
export function binaryReq(url, method = 'get', data, config) {
    return request({
        url,
        method,
        data,
        responseType: 'arraybuffer',
        ...config
    });
}

// 封装返回 Blob 响应体的请求方法
export function blobReq(url, method = 'get', data, config) {
    return request({
        url,
        method,
        data,
        responseType: 'blob',
        ...config
    });
}
