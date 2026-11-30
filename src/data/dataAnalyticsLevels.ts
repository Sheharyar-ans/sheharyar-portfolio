import { AnalyticsTool, DataTableSchema } from '../utils/dataQueryEngine';

export interface DataAnalyticsLevel {
  id: string;
  tool: AnalyticsTool;
  difficulty: 'easy' | 'medium' | 'hard';
  title: string;
  scenario: string;
  task: string;
  syntaxGuide: string;
  starterCode: string;
  hint: string;
  table: DataTableSchema;
  expectedValue?: string | number;
  expectedRows?: Array<Record<string, string | number>>;
  chartColumn?: string;
}

const ORDERS_TABLE: DataTableSchema = {
  tableName: 'orders',
  columns: ['order_id', 'region', 'category', 'revenue', 'status'],
  rows: [
    { order_id: 'ORD-101', region: 'UK', category: 'WordPress', revenue: 4200, status: 'paid' },
    { order_id: 'ORD-102', region: 'USA', category: 'AI Voice', revenue: 6500, status: 'paid' },
    { order_id: 'ORD-103', region: 'UK', category: 'Power BI', revenue: 2800, status: 'paid' },
    { order_id: 'ORD-104', region: 'UAE', category: 'AI Voice', revenue: 7900, status: 'paid' },
    { order_id: 'ORD-105', region: 'USA', category: 'WordPress', revenue: 1500, status: 'refunded' },
    { order_id: 'ORD-106', region: 'UK', category: 'AI Voice', revenue: 5100, status: 'paid' }
  ]
};

const SAAS_CHURN_TABLE: DataTableSchema = {
  tableName: 'subscriptions',
  columns: ['account', 'plan', 'mrr', 'logins_30d', 'churned'],
  rows: [
    { account: 'Apex Dental', plan: 'Pro', mrr: 499, logins_30d: 28, churned: 'No' },
    { account: 'Metro HVAC', plan: 'Enterprise', mrr: 1200, logins_30d: 2, churned: 'Yes' },
    { account: 'Crest Legal', plan: 'Pro', mrr: 499, logins_30d: 3, churned: 'Yes' },
    { account: 'BuildRight UK', plan: 'Enterprise', mrr: 1200, logins_30d: 41, churned: 'No' },
    { account: 'Peak Plumbing', plan: 'Starter', mrr: 199, logins_30d: 1, churned: 'Yes' },
    { account: 'Nova MedSpa', plan: 'Enterprise', mrr: 1200, logins_30d: 35, churned: 'No' }
  ]
};

export const DATA_ANALYTICS_LEVELS: DataAnalyticsLevel[] = [
  // =====================================================
  // SQL LEVELS
  // =====================================================
  {
    id: 'sql-easy',
    tool: 'sql',
    difficulty: 'easy',
    title: 'SQL 01: Filter Paid UK Orders',
    scenario: 'Finance needs an immediate audit of all paid orders from the UK region.',
    task: "Write a SQL query returning order_id and revenue from 'orders' where region = 'UK' AND status = 'paid', ordered by revenue DESC.",
    syntaxGuide: "SELECT col1, col2 FROM orders WHERE ... AND ... ORDER BY col DESC",
    starterCode: `-- Query the 'orders' table below:\nSELECT `,
    hint: "SELECT order_id, revenue FROM orders WHERE region = 'UK' AND status = 'paid' ORDER BY revenue DESC",
    table: ORDERS_TABLE,
    expectedRows: [
      { order_id: 'ORD-106', revenue: 5100 },
      { order_id: 'ORD-101', revenue: 4200 },
      { order_id: 'ORD-103', revenue: 2800 }
    ],
    chartColumn: 'revenue'
  },
  {
    id: 'sql-medium',
    tool: 'sql',
    difficulty: 'medium',
    title: 'SQL 02: Revenue by Service Category',
    scenario: 'The CEO wants to see which service category generates the most paid revenue.',
    task: "Group paid orders by category and return category plus SUM(revenue) AS total_revenue, ordered by total_revenue DESC.",
    syntaxGuide: "SELECT category, SUM(revenue) AS total_revenue FROM orders WHERE status = 'paid' GROUP BY category ORDER BY total_revenue DESC",
    starterCode: `-- Aggregate paid revenue by category:\nSELECT `,
    hint: "SELECT category, SUM(revenue) AS total_revenue FROM orders WHERE status = 'paid' GROUP BY category ORDER BY total_revenue DESC",
    table: ORDERS_TABLE,
    expectedRows: [
      { category: 'AI Voice', total_revenue: 19500 },
      { category: 'WordPress', total_revenue: 4200 },
      { category: 'Power BI', total_revenue: 2800 }
    ],
    chartColumn: 'total_revenue'
  },
  {
    id: 'sql-hard',
    tool: 'sql',
    difficulty: 'hard',
    title: 'SQL 03: Churn MRR Loss Diagnosis',
    scenario: 'SaaS churn spiked this month! Calculate total lost MRR and count of churned accounts per plan.',
    task: "From 'subscriptions', filter churned = 'Yes', group by plan, and select plan, COUNT(*) AS churn_count, SUM(mrr) AS lost_mrr ordered by lost_mrr DESC.",
    syntaxGuide: "SELECT plan, COUNT(*) AS churn_count, SUM(mrr) AS lost_mrr FROM subscriptions WHERE ... GROUP BY ... ORDER BY ...",
    starterCode: `-- Diagnose lost MRR by plan:\nSELECT `,
    hint: "SELECT plan, COUNT(*) AS churn_count, SUM(mrr) AS lost_mrr FROM subscriptions WHERE churned = 'Yes' GROUP BY plan ORDER BY lost_mrr DESC",
    table: SAAS_CHURN_TABLE,
    expectedRows: [
      { plan: 'Enterprise', churn_count: 1, lost_mrr: 1200 },
      { plan: 'Pro', churn_count: 1, lost_mrr: 499 },
      { plan: 'Starter', churn_count: 1, lost_mrr: 199 }
    ],
    chartColumn: 'lost_mrr'
  },

  // =====================================================
  // EXCEL LEVELS
  // =====================================================
  {
    id: 'excel-easy',
    tool: 'excel',
    difficulty: 'easy',
    title: 'Excel 01: Total Paid Revenue (SUMIF)',
    scenario: 'Your spreadsheet has a refunded order in Row 6! Sum only the revenue cells where status (Column E) is "paid".',
    task: 'Write an Excel =SUMIF(...) formula summing Column D (D2:D7) where Column E (E2:E7) equals "paid".',
    syntaxGuide: 'Formula: =SUMIF(criteria_range, criteria, sum_range) | Columns: A=order_id, B=region, C=category, D=revenue, E=status',
    starterCode: '=',
    hint: '=SUMIF(E2:E7, "paid", D2:D7)',
    table: ORDERS_TABLE,
    expectedValue: 26500
  },
  {
    id: 'excel-medium',
    tool: 'excel',
    difficulty: 'medium',
    title: 'Excel 02: Multi-Condition Revenue (SUMIFS)',
    scenario: 'UK Ops needs exact paid revenue for "AI Voice" in the UK region only.',
    task: 'Use =SUMIFS(...) to sum revenue (D2:D7) where region (B2:B7) = "UK" AND category (C2:C7) = "AI Voice" AND status (E2:E7) = "paid".',
    syntaxGuide: 'Formula: =SUMIFS(sum_range, range1, crit1, range2, crit2, ...)',
    starterCode: '=',
    hint: '=SUMIFS(D2:D7, B2:B7, "UK", C2:C7, "AI Voice", E2:E7, "paid")',
    table: ORDERS_TABLE,
    expectedValue: 5100
  },
  {
    id: 'excel-hard',
    tool: 'excel',
    difficulty: 'hard',
    title: 'Excel 03: Churn Risk Lookup (XLOOKUP)',
    scenario: 'An executive asks for the 30-day login count of "Metro HVAC" from the churn sheet.',
    task: 'Write an =XLOOKUP(...) formula to find "Metro HVAC" in A2:A7 and return its logins_30d from D2:D7.',
    syntaxGuide: 'Formula: =XLOOKUP(lookup_value, lookup_array, return_array)',
    starterCode: '=',
    hint: '=XLOOKUP("Metro HVAC", A2:A7, D2:D7)',
    table: SAAS_CHURN_TABLE,
    expectedValue: 2
  },

  // =====================================================
  // POWER BI DAX LEVELS
  // =====================================================
  {
    id: 'dax-easy',
    tool: 'dax',
    difficulty: 'easy',
    title: 'Power BI DAX 01: Paid UK Revenue Measure',
    scenario: 'Build a KPI card measure in Power BI showing total paid revenue for the UK market.',
    task: 'Write a DAX CALCULATE expression summing orders[revenue] filtered by orders[region] = "UK" and orders[status] = "paid".',
    syntaxGuide: 'DAX: CALCULATE(SUM(orders[revenue]), orders[region] = "UK", orders[status] = "paid")',
    starterCode: 'CALCULATE(',
    hint: 'CALCULATE(SUM(orders[revenue]), orders[region] = "UK", orders[status] = "paid")',
    table: ORDERS_TABLE,
    expectedValue: 12100
  },
  {
    id: 'dax-medium',
    tool: 'dax',
    difficulty: 'medium',
    title: 'Power BI DAX 02: Churned Account Count',
    scenario: 'Your retention dashboard needs a dynamic count of churned Enterprise & Pro accounts.',
    task: 'Use COUNTROWS(FILTER(subscriptions, subscriptions[churned] = "Yes")) to count all churned accounts.',
    syntaxGuide: 'DAX: COUNTROWS(FILTER(table, condition))',
    starterCode: 'COUNTROWS(',
    hint: 'COUNTROWS(FILTER(subscriptions, subscriptions[churned] = "Yes"))',
    table: SAAS_CHURN_TABLE,
    expectedValue: 3
  },
  {
    id: 'dax-hard',
    tool: 'dax',
    difficulty: 'hard',
    title: 'Power BI DAX 03: Churn Rate Ratio (DIVIDE)',
    scenario: 'Calculate the exact Churn Rate (churned MRR divided by total MRR) for the CFO Power BI report.',
    task: 'Use DIVIDE(CALCULATE(SUM(subscriptions[mrr]), subscriptions[churned] = "Yes"), SUM(subscriptions[mrr])).',
    syntaxGuide: 'DAX: DIVIDE(numerator, denominator)',
    starterCode: 'DIVIDE(',
    hint: 'DIVIDE(CALCULATE(SUM(subscriptions[mrr]), subscriptions[churned] = "Yes"), SUM(subscriptions[mrr]))',
    table: SAAS_CHURN_TABLE,
    expectedValue: 0.3956
  }
];
