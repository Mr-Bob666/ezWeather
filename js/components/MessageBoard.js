import { Storage } from '../utils/localStorage.js';
import { Toast } from '../utils/toast.js';

export default {
    name: 'MessageBoard',
    template: `
        <div id="messageBoard">
            <h3><i class="fas fa-comments"></i> 天气留言板</h3>
            <div class="input-container">
                <textarea
                    id="messageInput"
                    v-model="messageContent"
                    placeholder="分享你的天气感受或出行建议..."
                    maxlength="200"
                    @keyup.enter="submitMessage"
                ></textarea>
                <div class="char-counter">
                    {{ messageContent.length }}/200
                </div>
            </div>
            <button class="submit-btn" @click="submitMessage" :disabled="!canSubmit">
                <i class="fas fa-paper-plane"></i> 提交留言
            </button>

            <div class="message-list">
                <div v-if="messageList.length === 0" class="empty-message">
                    <i class="far fa-comment-dots"></i>
                    <p>暂无留言，快来分享你的天气感受吧～</p>
                </div>
                <div v-for="(msg, index) in messageList" :key="index" class="message-item">
                    <button class="delete-btn" @click="deleteMessage(index)">
                        <i class="fas fa-trash"></i> 删除
                    </button>
                    <div class="message-time">
                        <i class="far fa-clock"></i> {{ formatTime(msg.time) }}
                    </div>
                    <div class="message-content">{{ msg.content }}</div>
                </div>
            </div>
        </div>
    `,
    data() {
        return {
            messageContent: '',
            messageList: [],
            storageKey: 'weatherMessages'
        };
    },
    computed: {
        canSubmit() {
            return this.messageContent.trim().length > 0 &&
                this.messageContent.length <= 200;
        }
    },
    methods: {
        submitMessage() {
            if (!this.canSubmit) return;

            const content = this.messageContent.trim();
            const time = new Date();
            const message = {
                content: content,
                time: time.toISOString(),
                id: Date.now()
            };

            this.messageList.unshift(message);
            this.messageContent = '';

            // 保存到本地存储
            Storage.save(this.storageKey, this.messageList);

            // 显示提示
            Toast.show('留言发布成功', 'success');
        },

        deleteMessage(index) {
            if (confirm("确定删除这条留言吗？")) {
                this.messageList.splice(index, 1);

                // 更新本地存储
                Storage.save(this.storageKey, this.messageList);

                Toast.show('留言已删除', 'info');
            }
        },

        formatTime(timeString) {
            const date = new Date(timeString);
            return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;
        },

        loadMessages() {
            const saved = Storage.load(this.storageKey);
            if (saved && Array.isArray(saved)) {
                this.messageList = saved;
            }
        }
    },
    mounted() {
        this.loadMessages();
    },
    watch: {
        messageList: {
            handler(newList) {
                Storage.save(this.storageKey, newList);
            },
            deep: true
        }
    }
};
