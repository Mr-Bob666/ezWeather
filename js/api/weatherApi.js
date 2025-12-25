import { WEATHER_API, ERROR_MAP } from './constants.js';

export class WeatherApiService {
    static async fetchWeatherData(locationId) {
        const url = `https://${WEATHER_API.HOST}${WEATHER_API.PATH}`;

        return new Promise((resolve, reject) => {
            $.ajax({
                url: url,
                type: "GET",
                headers: {
                    "X-QW-Api-Key": WEATHER_API.KEY,
                    "Accept-Encoding": "gzip"
                },
                data: { location: locationId },
                dataType: "json",
                timeout: 8000,
                success: (res) => {
                    resolve(this.handleResponse(res));
                },
                error: (xhr, status, error) => {
                    resolve(this.handleError(xhr, status, error));
                }
            });
        });
    }

    static handleResponse(res) {
        if (res.code === "200") {
            return {
                success: true,
                data: res
            };
        } else {
            return {
                success: false,
                error: ERROR_MAP[res.code] || `未知错误（${res.code}）`
            };
        }
    }

    static handleError(xhr, status, error) {
        if (status === "timeout") {
            return { success: false, error: "请求超时，请检查网络连接" };
        } else if (xhr.status === 404) {
            return { success: false, error: "API Host配置错误，请核对专属Host" };
        } else {
            return { success: false, error: "网络错误，无法连接服务器" };
        }
    }
}
