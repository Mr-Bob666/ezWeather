import { CITY_LIST } from '../api/constants.js';

export default {
    name: 'CitySelector',
    template: `
        <div id="location">
            <label for="citySelect"><i class="fas fa-city"></i> 切换城市：</label>
            <select id="citySelect" v-model="selectedCityId" @change="onCityChange">
                <option v-for="city in cityList" :key="city.id" :value="city.id">
                    {{ city.name }}
                </option>
            </select>
        </div>
    `,
    data() {
        return {
            selectedCityId: "101010100",
            cityList: CITY_LIST
        };
    },
    methods: {
        onCityChange() {
            this.$emit('city-change', this.selectedCityId);
        }
    },
    mounted() {
        // 加载上次选择的城市
        const savedCity = localStorage.getItem('lastSelectedCity');
        if (savedCity && this.cityList.some(city => city.id === savedCity)) {
            this.selectedCityId = savedCity;
            this.onCityChange();
        }
    }
};
