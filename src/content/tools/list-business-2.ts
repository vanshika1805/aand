import type { Tool } from './types';

/** D-082: menus, price lists and operations calculators (group: business-operations). */

const UPDATED = '2026-11-18';

const restaurantCta = {
  title: 'Take orders from *the table itself*',
  text: 'We build QR ordering with a kitchen display, table billing and UPI payments for restaurants and cafés.',
  label: 'See QR ordering system',
  href: '/solutions/qr-ordering-kitchen-display',
};

export const businessTools2: Tool[] = [
  {
    slug: 'menu-card-maker',
    group: 'business-operations',
    name: 'Menu Card Maker',
    title: 'Menu card *maker*',
    seoTitle: 'Menu Card Maker — Free Restaurant Menu + QR Code',
    description: 'Design a restaurant menu card free: sections, half and full prices, veg and non-veg marks, three designs and a WhatsApp order QR code. Print or save as PDF.',
    keyword: 'menu card maker',
    keywords: ['menu card maker', 'restaurant menu design', 'menu card design', 'menu template', 'QR code menu', 'cafe menu maker'],
    intro: 'Lay out your menu by section, add prices and veg or non-veg marks, pick a design, and add a QR code so guests can order on WhatsApp.',
    question: 'What makes a good restaurant menu?',
    answer:
      'Keep it short and easy to scan: group dishes into a few sections, put your best-sellers first in each, add a one-line description, and keep prices clean without currency clutter. Mark veg and non-veg dishes clearly, say whether taxes are included, and add a QR code for ordering or reviews.',
    steps: [
      'Enter the restaurant name, the line under it and contact details.',
      'Add sections and dishes with descriptions and prices.',
      'Choose a design, one or two columns and an optional QR code link.',
      'Print on A4 or save as PDF to share on WhatsApp and Instagram.',
    ],
    faqs: [
      {
        q: 'How do I make a QR code menu?',
        a: 'Save this menu as a PDF, upload it to Google Drive or your website and set it to “anyone with the link”, then make a QR code for that link. Or put a WhatsApp order link in the QR box here so guests can message you from the table.',
      },
      {
        q: 'Should menu prices include GST?',
        a: 'Either show prices including GST or state clearly that taxes are extra. Most standalone restaurants in India charge 5% GST on food.',
      },
      {
        q: 'What paper should I print a menu on?',
        a: 'A4 card of 250–300 gsm, laminated for daily use. Print a test page first to check the colours.',
      },
    ],
    related: ['food-cost-calculator', 'price-list-maker', 'upi-qr-code-generator', 'google-review-link-generator'],
    cta: restaurantCta,
    market: 'Global',
    updated: UPDATED,
    component: 'price-list',
    props: { kind: 'menu' },
    clientOnly: true,
    reserve: 'min-h-[52rem]',
  },
  {
    slug: 'price-list-maker',
    group: 'business-operations',
    name: 'Price List Maker',
    title: 'Price list *maker*',
    seoTitle: 'Price List Maker — Free Price List Format & PDF',
    description: 'Make a printable price list free: product sections, sizes or units, your price with the MRP crossed out, offer tags and a WhatsApp order QR code. A4 PDF.',
    keyword: 'price list format',
    keywords: ['price list format', 'price list maker', 'price list template', 'product price list', 'rate list format', 'wholesale price list'],
    intro: 'Turn your products and rates into a neat, branded price list — print it for the counter or share it as a PDF on WhatsApp.',
    question: 'What should a price list include?',
    answer:
      'A price list should show your business name and contact details, the date it is valid from, products grouped into sections, each item’s size or unit and price, and whether prices include tax. Showing the MRP next to your price makes the saving obvious, and a QR code lets customers order straight away.',
    steps: [
      'Enter your business name and the date the prices apply from.',
      'Add sections and products with sizes, prices and MRP.',
      'Pick a design and add an order QR code if you want one.',
      'Print or save as PDF to share.',
    ],
    faqs: [
      {
        q: 'Can I show the MRP next to my price?',
        a: 'Yes. Turn on the second price to print the MRP crossed out next to your selling price. In India, packaged goods cannot be sold above their printed MRP.',
      },
      {
        q: 'How do I share the price list on WhatsApp?',
        a: 'Save it as a PDF from the print dialog and send the file, or add your products to a WhatsApp Business catalogue.',
      },
      {
        q: 'Should prices include GST?',
        a: 'Say so in the footer — “prices include GST” or “GST extra” — so there are no surprises at billing.',
      },
    ],
    related: ['menu-card-maker', 'barcode-generator', 'discount-calculator', 'quotation-maker'],
    cta: {
      title: 'Run the counter on *one system*',
      text: 'We build POS and inventory software with barcode scanning, UPI payments, GST bills and stock that updates as you sell.',
      label: 'See retail POS software',
      href: '/solutions/retail-pos-software',
    },
    market: 'IN',
    updated: UPDATED,
    component: 'price-list',
    props: { kind: 'price-list' },
    clientOnly: true,
    reserve: 'min-h-[52rem]',
  },
  {
    slug: 'food-cost-calculator',
    group: 'business-operations',
    name: 'Food Cost Calculator',
    title: 'Food cost *calculator*',
    seoTitle: 'Food Cost Calculator — Recipe Cost & Menu Price',
    description: 'Free food cost calculator: cost a recipe from purchase prices with yield, and get the cost per portion and the menu price for your target food cost percentage.',
    keyword: 'food cost calculator',
    keywords: ['food cost calculator', 'recipe cost calculator', 'food cost percentage', 'menu price calculator', 'plate cost calculator', 'restaurant costing'],
    intro: 'Find out what a dish really costs — ingredient by ingredient, including trimming waste — and the price to charge for the margin you want.',
    question: 'How do you calculate food cost percentage?',
    answer:
      'Food cost percentage is the cost of a portion divided by its menu price, times 100. A pizza that costs $3.64 to make and sells for $14 has a 26% food cost. To price a dish, divide the portion cost by your target: $3.64 ÷ 0.30 = $12.13. Most restaurants aim for 28–35%.',
    steps: [
      'Enter the dish and how many portions the recipe makes.',
      'Add each ingredient: what you pay, for how much, and how much the recipe uses.',
      'Set the yield for ingredients you peel or trim.',
      'Read the cost per portion and the menu price for your target food cost.',
    ],
    formula: {
      title: 'The formulas',
      lines: [
        'Ingredient cost = price paid ÷ pack size × quantity used ÷ yield',
        'Cost per portion = recipe cost ÷ portions + packaging',
        'Food cost % = cost per portion ÷ menu price × 100',
        'Menu price = cost per portion ÷ target food cost %',
      ],
      example: ['Fresh basil at $3 an ounce; the recipe uses 0.5 oz at 90% yield', '3 ÷ 1 × 0.5 ÷ 0.9 = $1.67', 'Portion cost $3.64 at a 30% target → $12.13'],
    },
    faqs: [
      {
        q: 'What is yield percentage?',
        a: 'The share of an ingredient you can actually use after peeling, trimming or cooking loss. Onions are often around 90%, so you buy more than the recipe weight.',
      },
      {
        q: 'What is a good food cost percentage?',
        a: 'Most restaurants aim for 28–35%. Quick-service food and drinks often run lower; premium meat and seafood higher.',
      },
      {
        q: 'Should I include gas and oil?',
        a: 'Yes — add a line for spices, oil and gas per batch, or include it in packaging per portion, so the cost is complete.',
      },
    ],
    related: ['menu-card-maker', 'profit-margin-calculator', 'gst-calculator', 'reorder-point-calculator'],
    cta: restaurantCta,
    market: 'Global',
    updated: '2026-11-19',
    component: 'food-cost',
    reserve: 'min-h-[44rem]',
  },
  {
    slug: 'reorder-point-calculator',
    group: 'business-operations',
    name: 'Reorder Point & EOQ Calculator',
    title: 'Reorder point & EOQ *calculator*',
    seoTitle: 'Reorder Point & EOQ Calculator — Safety Stock',
    description: 'Free reorder point calculator with economic order quantity (EOQ) and safety stock — know when to reorder and how much to order, with a stock-level chart.',
    keyword: 'reorder point calculator',
    keywords: ['reorder point calculator', 'EOQ calculator', 'safety stock calculator', 'economic order quantity', 'reorder level formula', 'inventory calculator'],
    intro: 'Stop running out — and stop over-ordering. Enter daily usage, lead time and costs to get the reorder point, safety stock and the best order size.',
    question: 'How do you calculate the reorder point?',
    answer:
      'Reorder point = average daily usage × lead time in days + safety stock. If you sell 40 units a day, the supplier takes 7 days and you keep 270 units of safety stock, reorder when stock falls to 550 units. The economic order quantity, √(2 × yearly demand × order cost ÷ holding cost), tells you how much to order.',
    steps: [
      'Enter average daily usage and selling days a year.',
      'Enter the cost per order, the unit cost and the holding cost.',
      'Enter the supplier’s lead time and choose a safety stock method.',
      'Read the reorder point, order quantity and yearly stock cost.',
    ],
    formula: {
      title: 'The formulas',
      lines: [
        'Reorder point = daily usage × lead time + safety stock',
        'Safety stock (worst case) = max daily usage × max lead time − average daily usage × average lead time',
        'Safety stock (service level) = Z × std. deviation of daily usage × √lead time',
        'EOQ = √(2 × yearly demand × cost per order ÷ holding cost per unit per year)',
      ],
      example: ['14,400 units a year, $75 per order, holding cost $2.40 a unit', 'EOQ = √(2 × 14,400 × 75 ÷ 2.40) ≈ 949 units', 'About 15 orders a year'],
    },
    faqs: [
      {
        q: 'What is safety stock?',
        a: 'Extra stock kept to cover sudden demand and late deliveries. Without it, any delay means running out before the order arrives.',
      },
      {
        q: 'What holding cost should I use?',
        a: '15–30% of the unit cost a year is typical: storage, money tied up, insurance, damage and expiry.',
      },
      {
        q: 'Which safety stock method should I use?',
        a: 'Use worst case if you know your highest daily sales and longest delay. Use service level if you track how much daily sales vary; 95% is a common target.',
      },
    ],
    related: ['barcode-generator', 'profit-margin-calculator', 'purchase-order-generator', 'food-cost-calculator'],
    cta: {
      title: 'Tracking stock *by hand?*',
      text: 'We build inventory and purchase software with reorder alerts, barcode scanning and live stock across locations.',
      label: 'See inventory software',
      href: '/solutions/inventory-purchase-erp',
    },
    market: 'Global',
    updated: '2026-11-19',
    component: 'reorder',
    reserve: 'min-h-[44rem]',
  },
  {
    slug: 'fuel-cost-calculator',
    group: 'business-operations',
    name: 'Fuel Cost Calculator',
    title: 'Fuel cost *calculator*',
    seoTitle: 'Fuel Cost Calculator — Gas, Petrol & EV Trip Cost',
    description: 'Free fuel cost calculator for gas (petrol), diesel, CNG and electric cars: trip cost, cost per mile or km, round trips, cost per person and the monthly commute.',
    keyword: 'fuel cost calculator',
    keywords: ['fuel cost calculator', 'gas cost calculator', 'trip cost calculator', 'petrol cost calculator', 'mpg calculator', 'EV charging cost calculator', 'CNG cost calculator'],
    intro: 'Work out what a road trip or your daily commute costs in gas, diesel, CNG or electricity — in miles or kilometres — and how much each person owes.',
    question: 'How do you calculate the fuel cost of a trip?',
    answer:
      'Divide the distance by your fuel economy to get the fuel used, then multiply by the fuel price. A 600-mile round trip at 28 mpg uses 21.4 gallons; at $3.50 a gallon that is $75. In metric, a 1,040 km trip at 16 km per litre uses 65 litres. For an electric car, multiply the kWh used by the price per kWh.',
    steps: [
      'Choose gas (petrol) or diesel, CNG or electric.',
      'Enter the distance, your fuel economy and the fuel price — in miles or kilometres.',
      'Tick round trip and add tolls and the number of people sharing.',
      'Read the trip cost, cost per mile or km and each person’s share.',
    ],
    formula: {
      title: 'The formulas',
      lines: ['Fuel used = distance ÷ fuel economy (mpg or km per litre)', 'Trip cost = fuel used × price per gallon or litre + tolls', 'EV cost = kWh used × price per kWh'],
      example: ['A 300-mile trip, there and back: 600 miles', '600 ÷ 28 mpg = 21.4 gallons', '21.4 × $3.50 = $75'],
    },
    faqs: [
      {
        q: 'How do I find my real mpg?',
        a: 'Fill the tank, reset the trip meter, drive normally, then fill up again. Miles driven ÷ gallons added is your real mpg — or kilometres ÷ litres for km per litre.',
      },
      {
        q: 'Does it work in kilometres and litres?',
        a: 'Yes — choose kilometres with km per litre or litres per 100 km, or miles with US or UK mpg, and the price per litre or per gallon. It starts in your country’s units.',
      },
      {
        q: 'Is electric cheaper per mile?',
        a: 'Usually. At 30 kWh per 100 miles and 17¢ a kWh at home, an electric car costs about 5¢ a mile, against about 12.5¢ for a 28 mpg car with gas at $3.50 a gallon. Public fast chargers cost more per kWh than charging at home.',
      },
    ],
    related: ['hourly-to-salary-calculator', 'profit-margin-calculator', 'reorder-point-calculator', 'delivery-challan-generator'],
    cta: {
      title: 'Running a fleet *on guesswork?*',
      text: 'We build fleet and transport software with trip sheets, fuel logs, GPS tracking and driver apps.',
      label: 'See fleet software',
      href: '/solutions/fleet-transport-management',
    },
    market: 'Global',
    updated: '2026-11-19',
    component: 'fuel-cost',
    reserve: 'min-h-[36rem]',
  },
];
