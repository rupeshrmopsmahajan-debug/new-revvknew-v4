/* Dummy data for the tools pages. Same shape the API used to return.
   Field ids are used as variable names in formulas, so keep them valid JS identifiers. */

const num = (id, label) => ({ id, label, type: 'input' });
const pick = (id, label, values) => ({ id, label, type: 'select', values });

export const TOOLS = [
  /* ---------- Finance ---------- */
  {
    id: 1,
    slug: 'emi-calculator',
    category: 'finance',
    name: 'EMI Calculator',
    info: 'Work out your monthly loan instalment, total interest and total repayment.',
    fields: [num('loan', 'Loan amount'), num('rate', 'Annual interest rate (%)'), num('years', 'Loan term (years)')],
    logic: [
      {
        id: 'emi',
        formula:
          'loan * (rate / 1200) * Math.pow(1 + rate / 1200, years * 12) / (Math.pow(1 + rate / 1200, years * 12) - 1)',
      },
      { id: 'total', formula: 'emi * years * 12' },
      { id: 'interest', formula: 'total - loan' },
    ],
    result: {
      title: 'Your loan breakdown',
      items: [
        { label: 'Monthly EMI', value: 'emi' },
        { label: 'Total interest', value: 'interest' },
        { label: 'Total repayment', value: 'total' },
      ],
    },
  },
  {
    id: 2,
    slug: 'sip-calculator',
    category: 'finance',
    name: 'SIP Calculator',
    info: 'See what a monthly investment could grow to at an expected annual return.',
    fields: [num('monthly', 'Monthly investment'), num('rate', 'Expected return (% per year)'), num('years', 'Duration (years)')],
    logic: [
      { id: 'value', formula: 'monthly * ((Math.pow(1 + rate / 1200, years * 12) - 1) / (rate / 1200)) * (1 + rate / 1200)' },
      { id: 'invested', formula: 'monthly * years * 12' },
      { id: 'gain', formula: 'value - invested' },
    ],
    result: {
      title: 'Projected growth',
      items: [
        { label: 'Maturity value', value: 'value' },
        { label: 'Amount invested', value: 'invested' },
        { label: 'Estimated gain', value: 'gain' },
      ],
    },
  },
  {
    id: 3,
    slug: 'simple-interest-calculator',
    category: 'finance',
    name: 'Simple Interest Calculator',
    info: 'Calculate interest earned or owed when it is not compounded.',
    fields: [num('principal', 'Principal'), num('rate', 'Rate (% per year)'), num('years', 'Time (years)')],
    logic: [
      { id: 'interest', formula: 'principal * rate * years / 100' },
      { id: 'total', formula: 'principal + interest' },
    ],
    result: {
      title: 'Interest summary',
      items: [
        { label: 'Total amount', value: 'total' },
        { label: 'Interest', value: 'interest' },
      ],
    },
  },
  {
    id: 4,
    slug: 'compound-interest-calculator',
    category: 'finance',
    name: 'Compound Interest Calculator',
    info: 'Find the future value of a lump sum with interest added at regular intervals.',
    fields: [
      num('principal', 'Principal'),
      num('rate', 'Rate (% per year)'),
      num('years', 'Time (years)'),
      pick('freq', 'Compounding', ['Yearly', 'Half-yearly', 'Quarterly', 'Monthly']),
    ],
    logic: [
      { id: 'n', type: 'lookup', field: 'freq', values: { Yearly: 1, 'Half-yearly': 2, Quarterly: 4, Monthly: 12 } },
      { id: 'amount', formula: 'principal * Math.pow(1 + rate / (100 * n), n * years)' },
      { id: 'interest', formula: 'amount - principal' },
    ],
    result: {
      title: 'Future value',
      items: [
        { label: 'Final amount', value: 'amount' },
        { label: 'Interest earned', value: 'interest' },
      ],
    },
  },
  {
    id: 5,
    slug: 'gst-calculator',
    category: 'finance',
    name: 'GST Calculator',
    info: 'Add GST to a price and see the tax amount and the final total.',
    fields: [num('amount', 'Price before GST'), pick('gstRate', 'GST rate (%)', ['5', '12', '18', '28'])],
    logic: [
      { id: 'gst', formula: 'amount * gstRate / 100' },
      { id: 'total', formula: 'amount + gst' },
    ],
    result: {
      title: 'GST summary',
      items: [
        { label: 'Price with GST', value: 'total' },
        { label: 'GST amount', value: 'gst' },
      ],
    },
  },

  /* ---------- Health ---------- */
  {
    id: 6,
    slug: 'bmi-calculator',
    category: 'health',
    name: 'BMI Calculator',
    info: 'Check your body mass index from your weight and height.',
    fields: [num('weight', 'Weight (kg)'), num('height', 'Height (cm)')],
    logic: [
      { id: 'bmi', formula: 'weight / Math.pow(height / 100, 2)' },
      {
        id: 'category',
        type: 'tier',
        compare: 'bmi',
        ranges: [
          { max: 18.5, label: 'Underweight' },
          { max: 24.9, label: 'Healthy weight' },
          { max: 29.9, label: 'Overweight' },
          { max: 9999, label: 'Obese' },
        ],
      },
    ],
    result: {
      title: 'Your BMI',
      items: [
        { label: 'BMI', value: 'bmi' },
        { label: 'Category', value: 'category' },
      ],
    },
  },
  {
    id: 7,
    slug: 'calorie-calculator',
    category: 'health',
    name: 'Daily Calorie Calculator',
    info: 'Estimate the calories your body needs each day based on your activity.',
    fields: [
      pick('gender', 'Gender', ['Male', 'Female']),
      num('age', 'Age (years)'),
      num('weight', 'Weight (kg)'),
      num('height', 'Height (cm)'),
      pick('activity', 'Activity level', ['Sedentary', 'Light', 'Moderate', 'Very active']),
    ],
    logic: [
      { id: 'offset', type: 'lookup', field: 'gender', values: { Male: 5, Female: -161 } },
      { id: 'factor', type: 'lookup', field: 'activity', values: { Sedentary: 1.2, Light: 1.375, Moderate: 1.55, 'Very active': 1.725 } },
      { id: 'bmr', formula: '10 * weight + 6.25 * height - 5 * age + offset' },
      { id: 'tdee', formula: 'bmr * factor' },
    ],
    result: {
      title: 'Daily energy needs',
      items: [
        { label: 'Calories to maintain weight', value: 'tdee' },
        { label: 'Resting calories (BMR)', value: 'bmr' },
      ],
    },
  },
  {
    id: 8,
    slug: 'water-intake-calculator',
    category: 'health',
    name: 'Water Intake Calculator',
    info: 'Get a simple daily water target based on your body weight.',
    fields: [num('weight', 'Weight (kg)')],
    logic: [
      { id: 'litres', formula: 'weight * 0.035' },
      { id: 'glasses', formula: 'litres * 1000 / 250' },
    ],
    result: {
      title: 'Daily water target',
      items: [
        { label: 'Litres per day', value: 'litres' },
        { label: 'Glasses (250 ml)', value: 'glasses' },
      ],
    },
  },

  /* ---------- Math ---------- */
  {
    id: 9,
    slug: 'percentage-calculator',
    category: 'math',
    name: 'Percentage Calculator',
    info: 'Find a percentage of a number, and the number after adding or removing it.',
    fields: [num('value', 'Number'), num('percent', 'Percentage (%)')],
    logic: [
      { id: 'part', formula: 'value * percent / 100' },
      { id: 'plus', formula: 'value + part' },
      { id: 'minus', formula: 'value - part' },
    ],
    result: {
      title: 'Percentage results',
      items: [
        { label: 'Percentage of number', value: 'part' },
        { label: 'Number increased by %', value: 'plus' },
        { label: 'Number decreased by %', value: 'minus' },
      ],
    },
  },
  {
    id: 10,
    slug: 'discount-calculator',
    category: 'math',
    name: 'Discount Calculator',
    info: 'See the sale price and how much you save after a discount.',
    fields: [num('price', 'Original price'), num('discount', 'Discount (%)')],
    logic: [
      { id: 'saved', formula: 'price * discount / 100' },
      { id: 'final', formula: 'price - saved' },
    ],
    result: {
      title: 'Sale price',
      items: [
        { label: 'You pay', value: 'final' },
        { label: 'You save', value: 'saved' },
      ],
    },
  },

  /* ---------- Conversion ---------- */
  {
    id: 11,
    slug: 'temperature-converter',
    category: 'conversion',
    name: 'Temperature Converter',
    info: 'Convert Celsius to Fahrenheit and Kelvin instantly.',
    fields: [num('celsius', 'Temperature (°C)')],
    logic: [
      { id: 'f', formula: 'celsius * 9 / 5 + 32' },
      { id: 'k', formula: 'celsius + 273.15' },
    ],
    result: {
      title: 'Converted values',
      items: [
        { label: 'Fahrenheit (°F)', value: 'f' },
        { label: 'Kelvin (K)', value: 'k' },
      ],
    },
  },
  {
    id: 12,
    slug: 'length-converter',
    category: 'conversion',
    name: 'Length Converter',
    info: 'Convert metres into kilometres, feet, inches and miles.',
    fields: [num('meters', 'Length (metres)')],
    logic: [
      { id: 'km', formula: 'meters / 1000' },
      { id: 'ft', formula: 'meters * 3.28084' },
      { id: 'inch', formula: 'meters * 39.3701' },
      { id: 'mi', formula: 'meters / 1609.344' },
    ],
    result: {
      title: 'Converted lengths',
      items: [
        { label: 'Feet', value: 'ft' },
        { label: 'Kilometres', value: 'km' },
        { label: 'Inches', value: 'inch' },
        { label: 'Miles', value: 'mi' },
      ],
    },
  },

  /* ---------- Date & time ---------- */
  {
    id: 13,
    slug: 'time-duration-calculator',
    category: 'date-time',
    name: 'Time Duration Calculator',
    info: 'Turn days and hours into total hours, minutes and seconds.',
    fields: [num('days', 'Days'), num('hours', 'Hours')],
    logic: [
      { id: 'totalHours', formula: 'days * 24 + hours' },
      { id: 'minutes', formula: 'totalHours * 60' },
      { id: 'seconds', formula: 'minutes * 60' },
    ],
    result: {
      title: 'Total duration',
      items: [
        { label: 'Hours', value: 'totalHours' },
        { label: 'Minutes', value: 'minutes' },
        { label: 'Seconds', value: 'seconds' },
      ],
    },
  },
  {
    id: 14,
    slug: 'age-calculator',
    category: 'date-time',
    name: 'Age Calculator',
    info: 'Find your age in years, months and days from your birth year.',
    fields: [num('birthYear', 'Birth year'), num('currentYear', 'Current year')],
    logic: [
      { id: 'years', formula: 'currentYear - birthYear' },
      { id: 'months', formula: 'years * 12' },
      { id: 'days', formula: 'years * 365' },
    ],
    result: {
      title: 'Your age',
      items: [
        { label: 'Years', value: 'years' },
        { label: 'Months', value: 'months' },
        { label: 'Days (approx.)', value: 'days' },
      ],
    },
  },
];

export const getTool = (slug) => TOOLS.find((t) => t.slug === slug) || null;

export const getToolsByCategory = (category) =>
  !category || category === 'all' ? TOOLS : TOOLS.filter((t) => t.category === category);
