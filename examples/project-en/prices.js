// Price per class, used by the sign-up page, receipts and the monthly report
export const prices = { basic: 1200, glaze: 1850, family: 2990 };

export const receiptLine = (key) => `${key}: ${prices[key]} TWD`;
export const monthlyRevenue = (orders) => orders.reduce((sum, key) => sum + prices[key], 0);
