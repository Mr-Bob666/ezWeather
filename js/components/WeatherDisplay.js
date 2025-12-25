import { Formatters } from '../utils/formatters.js';

export default {
    name: 'WeatherDisplay',
    template: `
        <div id="weather" v-if="weatherData">
            <div class="weather-icon-container">
                <img
                    :src="currentIcon"
                    :alt="weatherData.now.text"
                    @mouseover="hoverIcon = true"
                    @mouseout="hoverIcon = false"
                    @click="toggleIconEffect"
                >
            </div>
            <div class="temp-display">{{ weatherData.now.temp }}°C</div>
            <div class="condition-display">{{ weatherData.now.text }}</div>
            <div class="city-display">
                <i class="fas fa-map-marker-alt"></i> {{ selectedCity.name }}
            </div>
            
            <div class="loading" v-if="loading">
                <div class="loading-spinner"></div>
                <p>加载中...</p>
            </div>
        </div>
    `,
    props: {
        weatherData: {
            type: Object,
            default: null
        },
        selectedCity: {
            type: Object,
            required: true
        },
        loading: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            hoverIcon: false,
            iconEffect: false
        };
    },
    computed: {
        currentIcon() {
            if (!this.weatherData) return '';
            return Formatters.getWeatherIcon(this.weatherData.now.icon);
        }
    },
    methods: {
        toggleIconEffect() {
            this.iconEffect = !this.iconEffect;
        }
    },
    watch: {
        weatherData() {
            this.iconEffect = false;
        }
    }
};
