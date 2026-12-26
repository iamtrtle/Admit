/* วัสดุทั้งหมด  groups = กลุ่มที่แสดง, search = คำที่ใช้ค้นหาสินค้าที่ทำจากวัสดุนี้ (เว้นว่างถ้ายังไม่มีสินค้า) */
const MATERIAL_GROUPS = { up: 'Upholstery', wood: 'Wood', floor: 'Flooring', top: 'Tabletops' };

const MATERIALS = [
  {
    id: 'polyester', groups: ['up'], name: 'Polyester fabric', level: 'Mid price', indoor: true, outdoor: false,
    img: 'assets/img/materials/polyester.webp', photo: 'Real photo: KIVIK · IKEA', search: 'Polyester',
    pros: ['Durable, resists wrinkles', 'Cool to sit on, many colours'],
    cons: ['Collects dust and pet hair', 'Not proof against pet claws'],
    care: ['Vacuum every week', 'Wipe stains at once with a damp cloth'],
    example: 'KIVIK · IKEA ฿12,990'
  },
  {
    id: 'pu', groups: ['up'], name: 'PU faux leather', level: 'Mid to high price', indoor: true, outdoor: false,
    img: 'assets/img/materials/pu.webp', photo: 'Real photo: MILLBERGET · IKEA', search: 'PU faux leather',
    pros: ['Soft feel, close to real leather', 'Easy to wipe clean'],
    cons: ['Warm after long sitting', 'Surface can peel after some years'],
    care: ['Wipe with a well-wrung damp cloth', 'Avoid sunlight and alcohol'],
    example: 'MILLBERGET chair · IKEA ฿2,990'
  },
  {
    id: 'pvc', groups: ['up'], name: 'PVC faux leather', level: 'Budget price', indoor: true, outdoor: false,
    img: 'assets/img/materials/pvc.webp', photo: 'Real photo: Ovana · Index', search: 'PVC',
    pros: ['Cheaper than fabric and PU', 'Waterproof, easy to wipe'],
    cons: ['Stiffer and warmer than PU', 'Turns brittle in long sunlight'],
    care: ['Use a soft brush and mild soapy water', 'Keep in a well-ventilated spot'],
    example: 'Ovana · Index ฿8,990'
  },
  {
    id: 'rattan', groups: ['up'], name: 'Synthetic rattan', level: 'Mid price', indoor: true, outdoor: true,
    img: 'assets/img/materials/rattan.webp', photo: 'Real photo: VITTSKÄR · IKEA', search: '',
    pros: ['Withstands sun and rain', 'Light and easy to move'],
    cons: ['Needs cushions for comfort', 'Weave collects dust'],
    care: ['Wash with mild soapy water', 'Bring fabric cushions in when it rains'],
    example: 'VITTSKÄR chair · IKEA ฿4,950'
  },
  {
    id: 'acacia', groups: ['wood','top'], name: 'Acacia', level: 'Mid price', indoor: true, outdoor: true,
    img: 'assets/img/materials/acacia.webp', photo: 'Real close-up of acacia furniture', search: 'Acacia',
    pros: ['Dense and strong', 'Handles outdoor use when sealed'],
    cons: ['Heavier than pine', 'Colour greys without sealer'],
    care: ['Apply wood sealer from time to time', 'Wipe dry after rain'],
    example: 'HOL storage table · IKEA ฿2,290'
  },
  {
    id: 'pine', groups: ['wood'], name: 'Pine', level: 'Budget price', indoor: true, outdoor: false,
    img: 'assets/img/materials/pine.webp', photo: 'Real photo: TARVA · IKEA', search: 'Pine',
    pros: ['Light and affordable', 'Easy to paint or stain'],
    cons: ['Soft, dents and scratches easily', 'Yellows over time'],
    care: ['Wipe with a dry or slightly damp cloth', 'Keep away from standing water'],
    example: 'TARVA bed frame · IKEA ฿3,290'
  },
  {
    id: 'rubberwood', groups: ['wood'], name: 'Rubberwood', level: 'Mid price', indoor: true, outdoor: false,
    img: 'assets/img/materials/rubberwood.webp', photo: 'Real photo: Aomori · Index', search: 'Rubberwood',
    pros: ['Hard with an even grain', 'Made from retired rubber trees'],
    cons: ['Can swell or mould when damp', 'Not for outdoor use'],
    care: ['Wipe with a well-wrung cloth', 'Keep the room ventilated'],
    example: 'Chile bed · Index ฿9,990'
  },
  {
    id: 'oak', groups: ['wood','top'], name: 'Oak veneer', level: 'Mid price', indoor: true, outdoor: false,
    img: 'assets/img/materials/oak.webp', photo: 'Material scan: Poly Haven', search: 'Oak veneer',
    pros: ['Looks like solid oak for less', 'Less likely to warp than solid wood'],
    cons: ['Thin top layer, hard to sand', 'Edges can lift when wet'],
    care: ['Use coasters and wipe spills quickly', 'Avoid harsh cleaners'],
    example: 'Muguet dining table · Index ฿12,900'
  },
  {
    id: 'laminate', groups: ['floor'], name: 'Laminate', level: 'Budget price', indoor: true, outdoor: false,
    img: 'assets/img/materials/laminate.webp', photo: 'Material scan: Poly Haven', search: '',
    pros: ['Wood look at a low price', 'Resists scratches, quick to install'],
    cons: ['Swells if water gets in', 'Can sound hollow underfoot'],
    care: ['Vacuum or use a nearly dry mop', 'Do not flood with water'],
    example: 'Good for bedrooms and living rooms'
  },
  {
    id: 'parquet', groups: ['floor'], name: 'Hardwood parquet', level: 'High price', indoor: true, outdoor: false,
    img: 'assets/img/materials/parquet.webp', photo: 'Material scan: Poly Haven', search: '',
    pros: ['Warm feel, long life', 'Can be sanded and refinished'],
    cons: ['Expensive to buy and install', 'Sensitive to water and termites'],
    care: ['Sweep often, nearly dry mop', 'Recoat when the finish wears'],
    example: 'Good for living rooms and bedrooms'
  },
  {
    id: 'tile', groups: ['floor'], name: 'Ceramic tile', level: 'Budget to mid price', indoor: true, outdoor: true,
    img: 'assets/img/materials/tile.webp', photo: 'Material scan: Poly Haven', search: '',
    pros: ['Waterproof and heat-proof', 'Cool underfoot, easy to clean'],
    cons: ['Slippery when wet if glossy', 'Grout lines collect dirt'],
    care: ['Mop with mild cleaner', 'Scrub the grout regularly'],
    example: 'Good for kitchens and bathrooms'
  },
  {
    id: 'stone', groups: ['floor'], name: 'Natural stone tile', level: 'High price', indoor: true, outdoor: true,
    img: 'assets/img/materials/stone.webp', photo: 'Material scan: Poly Haven', search: '',
    pros: ['Every piece looks different', 'Cool and very durable'],
    cons: ['Heavy and costly', 'Stains from acids if not sealed'],
    care: ['Use pH-neutral cleaner', 'Reseal as the supplier advises'],
    example: 'Good for entrances and living rooms'
  },
  {
    id: 'glass', groups: ['top'], name: 'Glass top', level: 'Mid price', indoor: true, outdoor: false,
    img: 'assets/img/materials/glass.webp', photo: 'Real photo: Aomori · Index', search: 'glass top',
    pros: ['Waterproof, wipes clean', 'Makes a small room feel lighter'],
    cons: ['Shows fingerprints and dust', 'Can chip or break on impact'],
    care: ['Wipe with glass cleaner', 'Avoid sudden heat and knocks'],
    example: 'Aomori coffee table · Index ฿9,990'
  },
  {
    id: 'particle', groups: ['top'], name: 'Particleboard', level: 'Budget price', indoor: true, outdoor: false,
    img: 'assets/img/materials/particle.webp', photo: 'Real photo: BESTÅ · IKEA', search: 'Particleboard',
    pros: ['Lowest price', 'Flat, even and light to move'],
    cons: ['Swells when wet', 'Screws loosen if moved often'],
    care: ['Wipe spills at once', 'Keep off damp floors'],
    example: 'BESTÅ TV bench · IKEA ฿3,300'
  },
  {
    id: 'aluminium', groups: ['top'], name: 'Powder-coated aluminium', level: 'Mid price', indoor: true, outdoor: true,
    img: 'assets/img/materials/aluminium.webp', photo: 'Real close-up of a coated frame', search: '',
    pros: ['Does not rust, light to move', 'Handles sun and rain'],
    cons: ['Feels hot in direct sun', 'Deep scratches show the metal'],
    care: ['Wash with mild soapy water', 'Do not use steel wool'],
    example: 'Good for balconies and wet areas'
  },
];

/* คำในช่อง material ของสินค้า -> id ของวัสดุ (ตัวแรกที่ตรงจะถูกใช้) */
const MATERIAL_WORDS = [
  ['Polyester fabric', 'polyester'], ['PU faux', 'pu'], ['PVC', 'pvc'], ['Acacia', 'acacia'],
  ['Pine', 'pine'], ['Rubberwood', 'rubberwood'], ['Oak veneer', 'oak'], ['Particleboard', 'particle']
];
