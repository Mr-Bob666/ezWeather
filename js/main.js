import { WeatherApiService } from './api/weatherApi.js';
import { CITY_LIST, THEMES } from './api/constants.js';
import { Toast } from './utils/toast.js';
import { Storage } from './utils/localStorage.js';

// 导入组件
import CitySelector from './components/CitySelector.js';
import ThemeSwitcher from './components/ThemeSwitcher.js';
import WeatherDisplay from './components/WeatherDisplay.js';
import WeatherDetails from './components/WeatherDetails.js';
import MessageBoard from './components/MessageBoard.js';

// 注册全局组件
Vue.component('city-selector', CitySelector);
Vue.component('theme-switcher', ThemeSwitcher);
Vue.component('weather-display', WeatherDisplay);
Vue.component('weather-details', WeatherDetails);
Vue.component('message-board', MessageBoard);

// 初始化Vue应用
new Vue({
    el: '#app',
    data() {
        return {
            selectedCityId: '101010100',
            selectedCity: CITY_LIST[0],
            weatherData: null,
            currentTheme: THEMES.DEFAULT,
            loading: false,
            error: null
        };
    },
    computed: {
        cityList() {
            return CITY_LIST;
        }
    },
    methods: {
        // 处理城市切换
        async handleCityChange(cityId) {
            this.selectedCityId = cityId;
            this.selectedCity = CITY_LIST.find(city => city.id === cityId);
            Storage.save('lastSelectedCity', cityId);
            await this.fetchWeather();
        },

        // 处理主题切换
        handleThemeChange(theme) {
            this.currentTheme = theme;
        },

        // 获取天气数据
        async fetchWeather() {
            this.loading = true;
            this.error = null;

            const result = await WeatherApiService.fetchWeatherData(this.selectedCityId);

            this.loading = false;

            if (result.success) {
                this.weatherData = result.data;
            } else {
                this.error = result.error;
                Toast.show(result.error, 'error');
            }
        },

        // 错误处理
        handleError(error) {
            this.error = error;
            Toast.show(error, 'error');
        }
    },
    mounted() {
        // 初始化
        Toast.init();

        // 加载保存的主题
        const savedTheme = Storage.load('selectedTheme', THEMES.DEFAULT);
        this.currentTheme = savedTheme;

        // 加载上次选择的城市
        const savedCity = Storage.load('lastSelectedCity', '101010100');
        this.selectedCityId = savedCity;
        this.selectedCity = CITY_LIST.find(city => city.id === savedCity) || CITY_LIST[0];

        // 获取天气数据
        this.fetchWeather();
    }
});
