// 数据格式化工具
export const Formatters = {
    // 格式化温度
    formatTemp(temp) {
        return `${temp}°C`;
    },

    // 格式化湿度
    formatHumidity(humidity) {
        return `${humidity}%`;
    },

    // 格式化时间
    formatTime(dateString) {
        const date = new Date(dateString);
        return date.toLocaleString('zh-CN');
    },

    // 格式化日期（短格式）
    formatShortDate(dateString) {
        const date = new Date(dateString);
        const month = date.getMonth() + 1;
        const day = date.getDate();
        const hour = date.getHours().toString().padStart(2, '0');
        const minute = date.getMinutes().toString().padStart(2, '0');
        return `${month}/${day} ${hour}:${minute}`;
    },

    // 获取天气图标URL（使用OpenWeatherMap高质量图标）
    getWeatherIcon(iconCode, hover = false, effect = false) {
        // 和风天气图标代码到OpenWeatherMap图标的映射
        const iconMap = {
            '100': '01d', '101': '02d', '102': '03d', '103': '04d', '104': '04d',
            '150': '01n', '151': '02n', '152': '03n', '153': '04n', '154': '04n',
            '300': '09d', '301': '09d', '302': '10d', '303': '10d', '304': '10d',
            '305': '09d', '306': '09d', '307': '09d', '308': '10d', '309': '10d',
            '310': '10d', '311': '09d', '312': '09d', '313': '09d', '314': '09d',
            '315': '10d', '316': '10d', '317': '10d', '318': '10d', '350': '09n',
            '351': '09n', '399': '10n', '400': '11d', '401': '11d', '402': '11d',
            '403': '11d', '404': '11d', '405': '11d', '406': '11d', '407': '11d',
            '408': '11d', '409': '11d', '410': '11d', '450': '11n', '451': '11n',
            '500': '50d', '501': '50d', '502': '50d', '503': '50d', '504': '50d',
            '505': '50d', '506': '50d', '507': '50d', '508': '50d', '509': '50d',
            '510': '50d', '511': '50d', '512': '50d', '513': '50d', '514': '50d',
            '515': '50d', '550': '50n', '551': '50n', '600': '13d', '601': '13d',
            '602': '13d', '603': '13d', '604': '13d', '605': '13d', '606': '13d',
            '607': '13d', '608': '13d', '609': '13d', '610': '13d', '611': '13d',
            '612': '13d', '613': '13d', '614': '13d', '615': '13d', '616': '13d',
            '617': '13d', '618': '13d', '650': '13n', '651': '13n', '652': '13n',
            '700': '50d', '701': '50d', '702': '50d', '703': '50d', '704': '50d',
            '705': '50d', '706': '50d', '707': '50d', '708': '50d', '709': '50d',
            '710': '50d', '711': '50d', '712': '50d', '713': '50d', '714': '50d',
            '715': '50d', '716': '50d', '717': '50d', '750': '50n', '751': '50n',
            '800': '01d', '801': '02d', '802': '03d', '803': '04d', '804': '04d',
            '805': '13d', '806': '13d', '807': '13d', '850': '01n', '851': '02n',
            '852': '03n', '853': '04n', '854': '04n', '855': '13n', '856': '13n',
            '857': '13n'
        };

        let code = iconCode.toString();
        const owmIcon = iconMap[code] || '01d';
        
        // OpenWeatherMap高质量图标URL
        return `https://openweathermap.org/img/wn/${owmIcon}@2x.png`;
    },

    // 格式化风速
    formatWindSpeed(speed, unit = 'km/h') {
        return `${speed} ${unit}`;
    },

    // 格式化气压
    formatPressure(pressure, unit = 'hPa') {
        return `${pressure} ${unit}`;
    }
};
