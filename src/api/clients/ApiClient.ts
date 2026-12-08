import { APIRequestContext, APIResponse } from '@playwright/test';
import { Logger, maskSensitiveData } from '../../utils/Logger';

export interface ApiClientOptions {
  baseURL: string;
  timeout?: number;
  headers?: Record<string, string>;
}

export interface ApiRequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
  data?: unknown;
  timeout?: number;
}

export class ApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly options: ApiClientOptions,
    private readonly logger = new Logger('api-client'),
  ) {}

  private async execute(
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
    path: string,
    requestOptions: ApiRequestOptions = {},
  ): Promise<APIResponse> {
    const url = `${this.options.baseURL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
    const headers = { ...this.options.headers, ...requestOptions.headers };
    const maskedHeaders = maskSensitiveData(headers);

    this.logger.info('API request', {
      method,
      url,
      headers: maskedHeaders,
      params: requestOptions.params,
      data: maskSensitiveData(requestOptions.data),
    });

    const timeout = requestOptions.timeout ?? this.options.timeout;
    const fetchOptions: Parameters<APIRequestContext['fetch']>[1] = {
      method,
      headers,
    };
    if (requestOptions.params) fetchOptions.params = requestOptions.params;
    if (requestOptions.data !== undefined) fetchOptions.data = requestOptions.data;
    if (timeout !== undefined) fetchOptions.timeout = timeout;
    const response = await this.request.fetch(url, fetchOptions);

    this.logger.info('API response', {
      method,
      url,
      status: response.status(),
      statusText: response.statusText(),
      headers: maskSensitiveData(response.headers()),
    });
    return response;
  }

  get(path: string, options: ApiRequestOptions = {}): Promise<APIResponse> {
    return this.execute('GET', path, options);
  }

  post(path: string, data?: unknown, options: ApiRequestOptions = {}): Promise<APIResponse> {
    return this.execute('POST', path, { ...options, data });
  }

  put(path: string, data?: unknown, options: ApiRequestOptions = {}): Promise<APIResponse> {
    return this.execute('PUT', path, { ...options, data });
  }

  patch(path: string, data?: unknown, options: ApiRequestOptions = {}): Promise<APIResponse> {
    return this.execute('PATCH', path, { ...options, data });
  }

  delete(path: string, options: ApiRequestOptions = {}): Promise<APIResponse> {
    return this.execute('DELETE', path, options);
  }
}
