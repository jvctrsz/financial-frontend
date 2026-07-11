export const PERIOD_SUMMARY = {
  available: 1850,
  incomes: 4200,
  expenses: 2350,
};

export const CATEGORY_EXPENSES = [
  { name: "Moradia", amount: 1200, percentage: 51 },
  { name: "Alimentação", amount: 560, percentage: 24 },
  { name: "Transporte", amount: 350, percentage: 15 },
  { name: "Lazer", amount: 240, percentage: 10 },
];

export const BILLING_MONTH_OPTIONS = [
  { value: "2026-07", label: "Julho de 2026" },
  { value: "2026-06", label: "Junho de 2026" },
  { value: "2026-05", label: "Maio de 2026" },
];

export const BILLING_CARDS = [
  {
    id: "nubank",
    name: "Nubank",
    total: 980,
    transactions: [
      { id: "internet", description: "Plano de internet", date: "15 de julho", amount: 99.9 },
      { id: "notebook", description: "Notebook (5/12)", date: "10 de julho", amount: 300 },
      { id: "fuel", description: "Posto de combustível", date: "21 de julho", amount: 150 },
    ],
  },
  {
    id: "inter",
    name: "Inter",
    total: 450,
    transactions: [
      { id: "sofa", description: "Sofá retrátil (8/10)", date: "6 de julho", amount: 180 },
      { id: "pharmacy", description: "Farmácia", date: "19 de julho", amount: 270 },
    ],
  },
];
