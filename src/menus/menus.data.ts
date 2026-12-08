export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: string;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับไข่ดาว', shop: 'ร้านป้าศรีตามสั่ง', category: 'rice', price: 45, spicyLevel: 3 },
  { id: 2, name: 'ก๋วยเตี๋ยวเรือหมูน้ำตก', shop: 'ร้านก๋วยเตี๋ยวเรือรสเด็ด', category: 'noodle', price: 40, spicyLevel: 2 },
  { id: 3, name: 'ชาไทยเย็น', shop: 'ร้านน้ำหวานป้าต้อย', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 4, name: 'บัวลอยไข่หวาน', shop: 'ร้านขนมหวานแม่นงค์', category: 'dessert', price: 30, spicyLevel: 0 },
  { id: 5, name: 'ข้าวผัดต้มยำทะเล', shop: 'ร้านป้าศรีตามสั่ง', category: 'rice', price: 60, spicyLevel: 4 },
  { id: 6, name: 'บะหมี่หมูแดงหมูกรอบ', shop: 'ร้านบะหมี่ฮ่องกง', category: 'noodle', price: 50, spicyLevel: 0 },
  { id: 7, name: 'ชามะนาว', shop: 'ร้านน้ำหวานป้าต้อย', category: 'drink', price: 20, spicyLevel: 0 },
  { id: 8, name: 'ข้าวแกงเขียวหวานไก่', shop: 'ร้านข้าวแกงปักษ์ใต้', category: 'rice', price: 40, spicyLevel: 3 },
  { id: 9, name: 'ผัดซีอิ๊วหมู', shop: 'ร้านป้าศรีตามสั่ง', category: 'noodle', price: 45, spicyLevel: 0 },
  { id: 10, name: 'ข้าวเหนียวมะม่วง', shop: 'ร้านขนมหวานแม่นงค์', category: 'dessert', price: 55, spicyLevel: 0 },
];