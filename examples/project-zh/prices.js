// 每堂課的價格（元），報名頁、收據和月報表都用這份
export const prices = { basic: 1200, glaze: 1850, family: 2990 };

export const receiptLine = (key) => `${key}: ${prices[key]} 元`;
export const monthlyRevenue = (orders) => orders.reduce((sum, key) => sum + prices[key], 0);
