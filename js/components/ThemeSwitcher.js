import { THEMES } from '../api/constants.js';

export default {
    name: 'ThemeSwitcher',
    template: `
        <div class="skin-section">
            <span class="skin-label"><i class="fas fa-palette"></i> 主题换肤：</span>
            <button class="skin-btn" @click="changeTheme('')">默认</button>
            <button class="skin-btn" @click="changeTheme(THEMES.BLUE)">蓝色</button>
            <button class="skin-btn" @click="changeTheme(THEMES.GRAY)">灰色</button>
            <button class="skin-btn" @click="changeTheme(THEMES.BROWN)">复古</button>
        </div>
    `,
    data() {
        return {
            THEMES: THEMES
        };
    },
    methods: {
        changeTheme(theme) {
            this.$emit('theme-change', theme);
            localStorage.setItem('selectedTheme', theme);
        }
    },
    mounted() {
        // 加载保存的主题
        const savedTheme = localStorage.getItem('selectedTheme');
        if (savedTheme) {
            this.$emit('theme-change', savedTheme);
        }
    }
};
