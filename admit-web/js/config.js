/* ค่าที่ทีมปรับได้โดยไม่ต้องแก้โค้ดส่วนอื่น */
const CONFIG = {
  // ลิงก์ค่านายหน้า: เมื่อสมัคร affiliate แล้ว ให้วางรูปแบบลิงก์ที่แพลตฟอร์มออกให้
  // โดยใส่ {url} ในตำแหน่งของลิงก์ปลายทาง  ถ้าเว้นว่างไว้ ปุ่มจะเปิดลิงก์ปกติที่ไม่มีค่านายหน้า
  affiliate: { shopee: '', lazada: '' },

  itemsPerPage: 6,
  maxQuantity: 99,
  budgetPresets: [30000, 50000, 100000, 200000],

  // สินค้าที่แสดงในหน้าแรก (id จาก js/data/products.js)
  homeProducts: ['kivik', 'aomori', 'mchair', 'lamp'],

  landingSeconds: 3
};
