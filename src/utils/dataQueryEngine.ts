/**
 * Lightweight, zero-dependency in-browser evaluator for:
 * 1. SQL (SELECT, FROM, WHERE, GROUP BY, ORDER BY, LIMIT, SUM/COUNT/AVG/MIN/MAX)
 * 2. Excel Formulas (=SUM, =AVERAGE, =COUNT, =MAX, =MIN, =SUMIF, =SUMIFS, =COUNTIF, =COUNTIFS, =AVERAGEIF, =VLOOKUP, =XLOOKUP, =IF)
 * 3. Power BI DAX (CALCULATE, SUM, AVERAGE, COUNTROWS, FILTER, DIVIDE)
 */

export type AnalyticsTool = 'sql' | 'excel' | 'dax';

export interface DataTableSchema {
  tableName: string;
  columns: string[];
  rows: Array<Record<string, string | number>>;
}

function parseValue(raw: string): string | number {
  const trimmed = raw.trim();
  if ((trimmed.startsWith("'") && trimmed.endsWith("'")) || (trimmed.startsWith('"') && trimmed.endsWith('"'))) {
    return trimmed.slice(1, -1);
  }
  const num = Number(trimmed);
  if (!Number.isNaN(num) && trimmed !== '') return num;
  return trimmed;
}

function evalCondition(row: Record<string, string | number>, condStr: string): boolean {
  const orParts = condStr.split(/\s+OR\s+/i);
  return orParts.some((orPart) => {
    const andParts = orPart.split(/\s+AND\s+/i);
    return andParts.every((clause) => {
      const m = clause.trim().match(/^([a-zA-Z_]\w*(?:\[[a-zA-Z0-9_ ]+\])?)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
      if (!m) return false;
      let [, colRaw, op, valRaw] = m;
      // Handle Table[Col] or plain Col
      const bracketMatch = colRaw.match(/\[([^\]]+)\]/);
      const col = bracketMatch ? bracketMatch[1] : colRaw;
      const actualKey = Object.keys(row).find((k) => k.toLowerCase() === col.toLowerCase());
      if (!actualKey) return false;
      const left = row[actualKey];
      const right = parseValue(valRaw);

      if (op === '=' || op === '==') return String(left).toLowerCase() === String(right).toLowerCase() || Number(left) === Number(right);
      if (op === '!=' || op === '<>') return String(left).toLowerCase() !== String(right).toLowerCase();
      const lNum = Number(left);
      const rNum = Number(right);
      if (op === '>') return lNum > rNum;
      if (op === '<') return lNum < rNum;
      if (op === '>=') return lNum >= rNum;
      if (op === '<=') return lNum <= rNum;
      return false;
    });
  });
}

function computeAgg(rows: Array<Record<string, string | number>>, expr: string): number {
  const upper = expr.trim().toUpperCase();
  if (upper.startsWith('COUNT(*)')) return rows.length;
  const m = expr.trim().match(/^(SUM|AVG|COUNT|MIN|MAX)\s*\(\s*([a-zA-Z_]\w*)\s*\)$/i);
  if (!m) return 0;
  const [, fnRaw, col] = m;
  const fn = fnRaw.toUpperCase();
  if (fn === 'COUNT') {
    return rows.filter((r) => r[col] !== undefined && r[col] !== null && r[col] !== '').length;
  }
  const nums = rows.map((r) => Number(r[col])).filter((n) => !Number.isNaN(n));
  if (nums.length === 0) return 0;
  if (fn === 'SUM') return Math.round(nums.reduce((a, b) => a + b, 0) * 100) / 100;
  if (fn === 'AVG') return Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100;
  if (fn === 'MIN') return Math.min(...nums);
  if (fn === 'MAX') return Math.max(...nums);
  return 0;
}

/**
 * Evaluates a SQL query against a DataTableSchema.
 */
export function evaluateSqlQuery(
  query: string,
  table: DataTableSchema
): { columns: string[]; rows: Array<Record<string, string | number>> } {
  const clean = query
    .replace(/--.*$/gm, '')
    .replace(/\s+/g, ' ')
    .replace(/;\s*$/, '')
    .trim();

  const sqlMatch = clean.match(
    /^SELECT\s+(.+?)\s+FROM\s+([a-zA-Z_]\w*)(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+([a-zA-Z_,\s]+?))?(?:\s+ORDER\s+BY\s+(.+?))?(?:\s+LIMIT\s+(\d+))?$/i
  );
  if (!sqlMatch) {
    throw new Error('SQL Syntax Error: Expected SELECT <columns> FROM <table> [WHERE ...] [GROUP BY ...] [ORDER BY ...]');
  }

  const [, selectPart, fromTable, whereClause, groupByClause, orderByClause, limitClause] = sqlMatch;
  if (fromTable.toLowerCase() !== table.tableName.toLowerCase()) {
    throw new Error(`Unknown table '${fromTable}'. Available table: '${table.tableName}'.`);
  }

  let workingRows = [...table.rows];
  if (whereClause) {
    workingRows = workingRows.filter((r) => evalCondition(r, whereClause));
  }

  const selectItems = selectPart.split(',').map((s) => s.trim());
  const isAggregateSelect = selectItems.some((s) => /^(SUM|AVG|COUNT|MIN|MAX)\s*\(/i.test(s));

  let resultRows: Array<Record<string, string | number>> = [];
  let resultCols: string[] = [];

  if (groupByClause) {
    const groupColRaw = groupByClause.trim().split(',')[0].trim();
    const groupCol = table.columns.find((c) => c.toLowerCase() === groupColRaw.toLowerCase()) || groupColRaw;
    const groups = new Map<string, Array<Record<string, string | number>>>();
    for (const r of workingRows) {
      const key = String(r[groupCol] ?? '');
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(r);
    }

    for (const [, grpRows] of groups.entries()) {
      const outRow: Record<string, string | number> = {};
      for (const item of selectItems) {
        const aliasMatch = item.match(/^(.+?)\s+AS\s+([a-zA-Z_]\w*)$/i);
        const expr = aliasMatch ? aliasMatch[1].trim() : item;
        const colName = aliasMatch ? aliasMatch[2].trim() : expr;
        if (!resultCols.includes(colName)) resultCols.push(colName);

        if (/^(SUM|AVG|COUNT|MIN|MAX)\s*\(/i.test(expr)) {
          outRow[colName] = computeAgg(grpRows, expr);
        } else {
          const matchedCol = table.columns.find((c) => c.toLowerCase() === expr.toLowerCase()) || expr;
          outRow[colName] = grpRows[0][matchedCol];
        }
      }
      resultRows.push(outRow);
    }
  } else if (isAggregateSelect) {
    const outRow: Record<string, string | number> = {};
    for (const item of selectItems) {
      const aliasMatch = item.match(/^(.+?)\s+AS\s+([a-zA-Z_]\w*)$/i);
      const expr = aliasMatch ? aliasMatch[1].trim() : item;
      const colName = aliasMatch ? aliasMatch[2].trim() : expr;
      resultCols.push(colName);
      outRow[colName] = computeAgg(workingRows, expr);
    }
    resultRows = [outRow];
  } else {
    if (selectItems.length === 1 && selectItems[0] === '*') {
      resultCols = [...table.columns];
      resultRows = workingRows.map((r) => ({ ...r }));
    } else {
      resultCols = selectItems.map((item) => {
        const aliasMatch = item.match(/^(.+?)\s+AS\s+([a-zA-Z_]\w*)$/i);
        return aliasMatch ? aliasMatch[2].trim() : item;
      });
      resultRows = workingRows.map((r) => {
        const obj: Record<string, string | number> = {};
        selectItems.forEach((item, idx) => {
          const aliasMatch = item.match(/^(.+?)\s+AS\s+([a-zA-Z_]\w*)$/i);
          const expr = aliasMatch ? aliasMatch[1].trim() : item;
          const matchedCol = table.columns.find((c) => c.toLowerCase() === expr.toLowerCase()) || expr;
          obj[resultCols[idx]] = r[matchedCol];
        });
        return obj;
      });
    }
  }

  if (orderByClause) {
    const ordMatch = orderByClause.trim().match(/^([a-zA-Z_]\w*)(?:\s+(ASC|DESC))?$/i);
    if (ordMatch) {
      const [, ordCol, dir] = ordMatch;
      const isDesc = dir?.toUpperCase() === 'DESC';
      resultRows.sort((a, b) => {
        const av = a[ordCol];
        const bv = b[ordCol];
        if (typeof av === 'number' && typeof bv === 'number') return isDesc ? bv - av : av - bv;
        return isDesc ? String(bv).localeCompare(String(av)) : String(av).localeCompare(String(bv));
      });
    }
  }

  if (limitClause) {
    resultRows = resultRows.slice(0, Number(limitClause));
  }

  return { columns: resultCols, rows: resultRows };
}

/**
 * Helper: convert Excel cell/range (e.g. "B2:B7" or "C2") to array of values from table.
 * Row 1 = headers, Row 2..N+1 = data rows. Column A = index 0, B = 1, etc.
 */
function resolveExcelRange(rangeRef: string, table: DataTableSchema): Array<string | number> {
  const m = rangeRef.trim().toUpperCase().match(/^([A-Z]+)(\d+)(?::([A-Z]+)(\d+))?$/);
  if (!m) throw new Error(`Invalid cell/range reference '${rangeRef}'`);
  const [, c1, r1Str, c2, r2Str] = m;
  const colIdx1 = c1.charCodeAt(0) - 65;
  const colIdx2 = c2 ? c2.charCodeAt(0) - 65 : colIdx1;
  const rowIdx1 = Number(r1Str) - 2; // row 2 -> data[0]
  const rowIdx2 = r2Str ? Number(r2Str) - 2 : rowIdx1;

  const vals: Array<string | number> = [];
  for (let r = rowIdx1; r <= rowIdx2; r++) {
    if (r < 0 || r >= table.rows.length) continue;
    for (let c = colIdx1; c <= colIdx2; c++) {
      const colName = table.columns[c];
      if (colName !== undefined) vals.push(table.rows[r][colName]);
    }
  }
  return vals;
}

function matchExcelCriteria(val: string | number, criteriaRaw: string): boolean {
  const crit = String(parseValue(criteriaRaw));
  const opMatch = crit.match(/^(>=|<=|!=|<>|>|<|=)(.+)$/);
  if (opMatch) {
    const [, op, targetRaw] = opMatch;
    const tNum = Number(targetRaw);
    const vNum = Number(val);
    if (op === '>') return vNum > tNum;
    if (op === '<') return vNum < tNum;
    if (op === '>=') return vNum >= tNum;
    if (op === '<=') return vNum <= tNum;
    if (op === '=' ) return String(val).toLowerCase() === targetRaw.toLowerCase();
    return String(val).toLowerCase() !== targetRaw.toLowerCase();
  }
  return String(val).toLowerCase() === crit.toLowerCase();
}

function splitFormulaArgs(argStr: string): string[] {
  const args: string[] = [];
  let depth = 0;
  let inQuotes = false;
  let quoteChar = '';
  let current = '';
  for (const ch of argStr) {
    if ((ch === '"' || ch === "'") && !inQuotes) {
      inQuotes = true;
      quoteChar = ch;
    } else if (ch === quoteChar && inQuotes) {
      inQuotes = false;
    } else if (!inQuotes) {
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (ch === ',' && depth === 0) {
        args.push(current.trim());
        current = '';
        continue;
      }
    }
    current += ch;
  }
  if (current.trim()) args.push(current.trim());
  return args;
}

/**
 * Evaluates an Excel formula (e.g. =SUMIFS(C2:C7, B2:B7, "Electronics")) against a DataTableSchema.
 */
export function evaluateExcelFormula(formula: string, table: DataTableSchema): string | number {
  const trimmed = formula.trim();
  if (!trimmed.startsWith('=')) {
    throw new Error('Excel formulas must start with "=" (e.g. =SUM(C2:C7)).');
  }
  const expr = trimmed.slice(1).trim();
  const fnMatch = expr.match(/^([A-Z]+)\s*\(([\s\S]*)\)$/i);
  if (!fnMatch) {
    throw new Error('Invalid Excel formula syntax. Example: =SUMIFS(C2:C7, A2:A7, "North")');
  }

  const fn = fnMatch[1].toUpperCase();
  const args = splitFormulaArgs(fnMatch[2]);

  if (fn === 'SUM' || fn === 'AVERAGE' || fn === 'MAX' || fn === 'MIN' || fn === 'COUNT') {
    const vals = resolveExcelRange(args[0], table).map(Number).filter((n) => !Number.isNaN(n));
    if (fn === 'COUNT') return vals.length;
    if (vals.length === 0) return 0;
    if (fn === 'SUM') return Math.round(vals.reduce((a, b) => a + b, 0) * 100) / 100;
    if (fn === 'AVERAGE') return Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 100) / 100;
    if (fn === 'MAX') return Math.max(...vals);
    if (fn === 'MIN') return Math.min(...vals);
  }

  if (fn === 'COUNTIF' && args.length >= 2) {
    const vals = resolveExcelRange(args[0], table);
    return vals.filter((v) => matchExcelCriteria(v, args[1])).length;
  }

  if (fn === 'COUNTIFS' && args.length >= 2) {
    const firstVals = resolveExcelRange(args[0], table);
    let count = 0;
    for (let i = 0; i < firstVals.length; i++) {
      let ok = true;
      for (let p = 0; p < args.length; p += 2) {
        const rVals = resolveExcelRange(args[p], table);
        if (!matchExcelCriteria(rVals[i], args[p + 1])) {
          ok = false;
          break;
        }
      }
      if (ok) count++;
    }
    return count;
  }

  if ((fn === 'SUMIF' || fn === 'AVERAGEIF') && args.length >= 3) {
    const critVals = resolveExcelRange(args[0], table);
    const sumVals = resolveExcelRange(args[2], table);
    const matched: number[] = [];
    for (let i = 0; i < critVals.length; i++) {
      if (matchExcelCriteria(critVals[i], args[1])) {
        const n = Number(sumVals[i]);
        if (!Number.isNaN(n)) matched.push(n);
      }
    }
    if (matched.length === 0) return 0;
    const total = matched.reduce((a, b) => a + b, 0);
    return fn === 'SUMIF'
      ? Math.round(total * 100) / 100
      : Math.round((total / matched.length) * 100) / 100;
  }

  if (fn === 'SUMIFS' && args.length >= 3) {
    const sumVals = resolveExcelRange(args[0], table);
    let total = 0;
    for (let i = 0; i < sumVals.length; i++) {
      let ok = true;
      for (let p = 1; p < args.length; p += 2) {
        const critVals = resolveExcelRange(args[p], table);
        if (!matchExcelCriteria(critVals[i], args[p + 1])) {
          ok = false;
          break;
        }
      }
      if (ok) total += Number(sumVals[i]) || 0;
    }
    return Math.round(total * 100) / 100;
  }

  if (fn === 'XLOOKUP' && args.length >= 3) {
    const needle = String(parseValue(args[0])).toLowerCase();
    const lookupArr = resolveExcelRange(args[1], table);
    const returnArr = resolveExcelRange(args[2], table);
    const idx = lookupArr.findIndex((v) => String(v).toLowerCase() === needle);
    if (idx === -1) return args[3] ? parseValue(args[3]) : '#N/A';
    return returnArr[idx];
  }

  if (fn === 'VLOOKUP' && args.length >= 3) {
    const needle = String(parseValue(args[0])).toLowerCase();
    const m = args[1].trim().toUpperCase().match(/^([A-Z]+)(\d+):([A-Z]+)(\d+)$/);
    if (!m) throw new Error('Invalid VLOOKUP table range.');
    const startCol = m[1].charCodeAt(0) - 65;
    const colOffset = Number(args[2]) - 1;
    const rowStart = Number(m[2]) - 2;
    const rowEnd = Number(m[4]) - 2;
    const lookupCol = table.columns[startCol];
    const targetCol = table.columns[startCol + colOffset];
    for (let r = rowStart; r <= rowEnd; r++) {
      if (r >= 0 && r < table.rows.length && String(table.rows[r][lookupCol]).toLowerCase() === needle) {
        return table.rows[r][targetCol];
      }
    }
    return '#N/A';
  }

  throw new Error(`Unsupported Excel function '${fn}'. Supported: SUM, AVERAGE, MAX, MIN, COUNT, SUMIF, SUMIFS, COUNTIF, COUNTIFS, AVERAGEIF, XLOOKUP, VLOOKUP.`);
}

/**
 * Evaluates a Power BI DAX expression (e.g. CALCULATE(SUM(Sales[Revenue]), Sales[Region] = "EMEA"))
 */
export function evaluateDaxFormula(dax: string, table: DataTableSchema): string | number {
  const clean = dax.replace(/\s+/g, ' ').trim();

  // DIVIDE(num, den)
  const divMatch = clean.match(/^DIVIDE\s*\(\s*(.+?)\s*,\s*(.+?)\s*\)$/i);
  if (divMatch) {
    const num = Number(evaluateDaxFormula(divMatch[1], table));
    const den = Number(evaluateDaxFormula(divMatch[2], table));
    return den === 0 ? 0 : Math.round((num / den) * 10000) / 10000;
  }

  // CALCULATE(AGG(Table[Col]), filter1, ...)
  const calcMatch = clean.match(/^CALCULATE\s*\(\s*(.+?)\s*,\s*(.+)\s*\)$/i);
  if (calcMatch) {
    const [, aggExpr, filterPart] = calcMatch;
    const filters = splitFormulaArgs(filterPart);
    let filtered = [...table.rows];
    for (const f of filters) {
      filtered = filtered.filter((r) => evalCondition(r, f));
    }
    return evaluateDaxFormula(aggExpr, { ...table, rows: filtered });
  }

  // COUNTROWS(FILTER(Table, cond)) or COUNTROWS(Table)
  const crFilterMatch = clean.match(/^COUNTROWS\s*\(\s*FILTER\s*\(\s*[a-zA-Z_]\w*\s*,\s*(.+)\s*\)\s*\)$/i);
  if (crFilterMatch) {
    return table.rows.filter((r) => evalCondition(r, crFilterMatch[1])).length;
  }
  if (/^COUNTROWS\s*\(\s*[a-zA-Z_]\w*\s*\)$/i.test(clean)) {
    return table.rows.length;
  }

  // SUM(Table[Col]), AVERAGE(Table[Col]), MAX(Table[Col]), MIN(Table[Col])
  const aggMatch = clean.match(/^(SUM|AVERAGE|MAX|MIN)\s*\(\s*[a-zA-Z_]\w*\[([^\]]+)\]\s*\)$/i);
  if (aggMatch) {
    const [, fnRaw, colRaw] = aggMatch;
    const fn = fnRaw.toUpperCase() === 'AVERAGE' ? 'AVG' : fnRaw.toUpperCase();
    const col = table.columns.find((c) => c.toLowerCase() === colRaw.toLowerCase()) || colRaw;
    return computeAgg(table.rows, `${fn}(${col})`);
  }

  throw new Error('DAX Syntax Error: Use CALCULATE(...), SUM(Table[Col]), AVERAGE(Table[Col]), COUNTROWS(FILTER(...)), or DIVIDE(a, b).');
}
