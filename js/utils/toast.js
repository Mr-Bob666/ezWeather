// 提示工具
export const Toast = {
    stylesAdded: false,

    init() {
        if (!this.stylesAdded) {
            this.addStyles();
            this.stylesAdded = true;
        }
    },

    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            .toast {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 12px 20px;
                color: white;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 1000;
                animation: slideIn 0.3s ease;
                max-width: 300px;
                word-break: break-word;
            }
            .toast-success {
                background-color: #2ecc71;
            }
            .toast-error {
                background-color: #e74c3c;
            }
            .toast-warning {
                background-color: #f39c12;
            }
            .toast-info {
                background-color: #3498db;
            }
        `;
        document.head.appendChild(style);
    },

    show(message, type = 'info') {
        this.init();

        const types = {
            success: 'toast-success',
            error: 'toast-error',
            warning: 'toast-warning',
            info: 'toast-info'
        };

        // 移除旧的提示
        const oldToasts = document.querySelectorAll('.toast');
        oldToasts.forEach(toast => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        });

        // 创建新提示
        const toast = document.createElement('div');
        toast.className = `toast ${types[type] || types.info}`;
        toast.textContent = message;

        document.body.appendChild(toast);

        // 3秒后自动移除
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }
};
