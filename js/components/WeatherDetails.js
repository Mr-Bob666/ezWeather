export default {
    name: 'WeatherDetails',
    template: `
        <div class="weather-details-container" v-if="weatherData">
            <div class="details-title">
                <i class="fas fa-chart-line"></i> 详细气象数据
            </div>
            
            <!-- 表格显示 -->
            <table id="now">
                <tbody>
                <tr>
                    <td>{{ weatherData.now.feelsLike }}°C</td>
                    <td>{{ weatherData.now.humidity }}%</td>
                    <td>{{ weatherData.now.precip }}mm</td>
                    <td>{{ weatherData.now.pressure }}hPa</td>
                </tr>
                <tr>
                    <td>体感温度</td>
                    <td>相对湿度</td>
                    <td>降水量</td>
                    <td>气压</td>
                </tr>
                <tr>
                    <td>{{ weatherData.now.vis }}km</td>
                    <td>{{ weatherData.now.windDir }}</td>
                    <td>{{ weatherData.now.windScale }}级</td>
                    <td>{{ weatherData.now.windSpeed }}km/h</td>
                </tr>
                <tr>
                    <td>能见度</td>
                    <td>风向</td>
                    <td>风力</td>
                    <td>风速</td>
                </tr>
                </tbody>
            </table>
            
            <!-- 卡片显示（响应式备用） -->
            <div class="weather-metrics">
                <div class="metric-card">
                    <div class="metric-value">{{ weatherData.now.feelsLike }}°C</div>
                    <div class="metric-label">体感温度</div>
                </div>
                <div class="metric-card">
                    <div class="metric-value">{{ weatherData.now.humidity }}%</div>
                    <div class="metric-label">相对湿度</div>
                </div>
                <div class="metric-card">
                    <div class="metric-value">{{ weatherData.now.precip }}mm</div>
                    <div class="metric-label">降水量</div>
                </div>
                <div class="metric-card">
                    <div class="metric-value">{{ weatherData.now.pressure }}hPa</div>
                    <div class="metric-label">气压</div>
                </div>
                <div class="metric-card">
                    <div class="metric-value">{{ weatherData.now.vis }}km</div>
                    <div class="metric-label">能见度</div>
                </div>
                <div class="metric-card">
                    <div class="metric-value">{{ weatherData.now.windDir }}</div>
                    <div class="metric-label">风向</div>
                </div>
                <div class="metric-card">
                    <div class="metric-value">{{ weatherData.now.windScale }}级</div>
                    <div class="metric-label">风力</div>
                </div>
                <div class="metric-card">
                    <div class="metric-value">{{ weatherData.now.windSpeed }}km/h</div>
                    <div class="metric-label">风速</div>
                </div>
            </div>
        </div>
    `,
    props: {
        weatherData: {
            type: Object,
            required: true
        }
    }
};
