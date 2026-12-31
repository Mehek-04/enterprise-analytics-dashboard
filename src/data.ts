export type OrderStatus = 'Completed' | 'Processing' | 'Refunded';
export const metrics = [
  { label: 'Total revenue', value: '$284,592', change: '+12.8%', note: 'vs. previous period' },
  { label: 'Orders', value: '8,549', change: '+8.2%', note: 'vs. previous period' },
  { label: 'Customers', value: '5,284', change: '+5.4%', note: 'vs. previous period' },
  { label: 'Conversion rate', value: '3.62%', change: '+0.6%', note: 'vs. previous period' },
];
export const revenue = [
  { month: 'Jan', revenue: 18000, target: 16000 }, { month: 'Feb', revenue: 22000, target: 19000 },
  { month: 'Mar', revenue: 19500, target: 20000 }, { month: 'Apr', revenue: 27000, target: 23000 },
  { month: 'May', revenue: 31000, target: 26000 }, { month: 'Jun', revenue: 28500, target: 28000 },
  { month: 'Jul', revenue: 35000, target: 30000 }, { month: 'Aug', revenue: 38000, target: 32000 },
  { month: 'Sep', revenue: 33500, target: 34000 }, { month: 'Oct', revenue: 42000, target: 36000 },
  { month: 'Nov', revenue: 46000, target: 39000 }, { month: 'Dec', revenue: 51000, target: 42000 },
];
export const channels = [{ name: 'Organic search', share: 42, color: '#4e7965' }, { name: 'Direct', share: 28, color: '#c18b62' }, { name: 'Social', share: 18, color: '#8294b5' }, { name: 'Referral', share: 12, color: '#c6b77b' }];
export const orders: { id: string; customer: string; date: string; amount: string; status: OrderStatus }[] = [
  { id: 'ORD-8042', customer: 'Olivia Rhye', date: 'Dec 18, 2026', amount: '$1,240.00', status: 'Completed' },
  { id: 'ORD-8041', customer: 'Phoenix Baker', date: 'Dec 18, 2026', amount: '$860.00', status: 'Processing' },
  { id: 'ORD-8040', customer: 'Lana Steiner', date: 'Dec 17, 2026', amount: '$2,100.00', status: 'Completed' },
  { id: 'ORD-8039', customer: 'Demi Wilkinson', date: 'Dec 17, 2026', amount: '$540.00', status: 'Refunded' },
  { id: 'ORD-8038', customer: 'Candice Wu', date: 'Dec 16, 2026', amount: '$1,780.00', status: 'Completed' },
];
