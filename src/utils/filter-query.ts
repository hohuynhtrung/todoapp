import type { Label } from "@/types/label";
import type { Project } from "@/types/project";
import type { Task } from "@/types/task";
import { addDays } from "./date";

export type FilterContext = {
  today: string;
  projects: Project[];
  labels: Label[];
};
type Predicate = (task: Task) => boolean;
export type CompiledFilter =
  | { ok: true; test: Predicate }
  | { ok: false; error: string };

export const FILTER_EXAMPLES = [
  "today & p1",
  "(today | overdue) & !p4",
  "@work & no date",
  "#Inbox & 7 days",
  "search: báo cáo",
];

class QueryError extends Error {}

type Op = "(" | ")" | "&" | "|" | "!";
type Token = { type: "op"; value: Op } | { type: "term"; value: string };

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let buffer = "";
  const flush = () => {
    const value = buffer.trim();
    if (value) tokens.push({ type: "term", value });
    buffer = "";
  };
  for (const ch of input) {
    if (ch === "(" || ch === ")" || ch === "&" || ch === "|" || ch === "!") {
      flush();
      tokens.push({ type: "op", value: ch });
    } else if (ch === ",") {
      throw new QueryError("Commas (sections) aren’t supported yet");
    } else {
      buffer += ch;
    }
  }
  flush();
  return tokens;
}

function termPredicate(raw: string, ctx: FilterContext): Predicate {
  const term = raw.trim();
  const s = term.toLowerCase();
  const { today } = ctx;

  if (s === "all" || s === "view all") return () => true;
  if (s === "today") return (t) => t.dueDate === today;
  if (s === "tomorrow") {
    const tomorrow = addDays(today, 1);
    return (t) => t.dueDate === tomorrow;
  }
  if (s === "overdue" || s === "od")
    return (t) => t.dueDate !== null && t.dueDate < today;
  if (s === "no date" || s === "no due date") return (t) => t.dueDate === null;
  if (s === "no time") return (t) => t.dueTime === null;
  if (s === "has time") return (t) => t.dueTime !== null;

  const days = s.match(/^(?:next\s+)?(\d{1,3})\s+days?$/);
  if (days) {
    const end = addDays(today, Number(days[1]));
    return (t) => t.dueDate !== null && t.dueDate >= today && t.dueDate < end;
  }

  const priority = s.match(/^p([1-4])$/);
  if (priority) {
    const n = Number(priority[1]);
    return (t) => t.priority === n;
  }
  if (s === "no priority") return (t) => t.priority === 4;
  if (s === "no labels") return (t) => t.labelIds.length === 0;
  if (s === "subtask" || s === "sub-task") return (t) => t.parentId !== null;
  if (s === "recurring") return (t) => t.recurrence !== null;

  if (s.startsWith("@")) {
    const name = s.slice(1).trim();
    const label = ctx.labels.find((l) => l.name.toLowerCase() === name);
    if (!label)
      throw new QueryError(`Unknown label “@${term.slice(1).trim()}”`);
    return (t) => t.labelIds.includes(label.id);
  }

  if (s.startsWith("#")) {
    const name = s.slice(1).trim();
    if (name === "inbox") return (t) => t.projectId === null;
    const project = ctx.projects.find((p) => p.name.toLowerCase() === name);
    if (!project)
      throw new QueryError(`Unknown project “#${term.slice(1).trim()}”`);
    return (t) => t.projectId === project.id;
  }

  if (s.startsWith("search:")) {
    const text = s.slice(7).trim();
    if (!text) throw new QueryError("“search:” needs some text");
    return (t) =>
      t.title.toLowerCase().includes(text) ||
      t.description.toLowerCase().includes(text);
  }

  throw new QueryError(`Unknown term “${term}”`);
}

export function compileFilter(
  query: string,
  ctx: FilterContext,
): CompiledFilter {
  try {
    const tokens = tokenize(query);
    if (tokens.length === 0) throw new QueryError("Enter a query");

    let pos = 0;
    const peek = () => tokens[pos];
    const isOp = (value: Op) => {
      const t = peek();
      return t !== undefined && t.type === "op" && t.value === value;
    };

    const parseOr = (): Predicate => {
      let left = parseAnd();
      while (isOp("|")) {
        pos++;
        const prev = left;
        const right = parseAnd();
        left = (t) => prev(t) || right(t);
      }
      return left;
    };

    const parseAnd = (): Predicate => {
      let left = parseNot();
      while (isOp("&")) {
        pos++;
        const prev = left;
        const right = parseNot();
        left = (t) => prev(t) && right(t);
      }
      return left;
    };

    const parseNot = (): Predicate => {
      if (isOp("!")) {
        pos++;
        const inner = parseNot();
        return (t) => !inner(t);
      }
      return parsePrimary();
    };

    const parsePrimary = (): Predicate => {
      const token = peek();
      if (!token) throw new QueryError("The query ends unexpectedly");
      if (token.type === "term") {
        pos++;
        return termPredicate(token.value, ctx);
      }
      if (token.value === "(") {
        pos++;
        const inner = parseOr();
        if (!isOp(")")) throw new QueryError("Missing closing parenthesis");
        pos++;
        return inner;
      }
      throw new QueryError(`Unexpected “${token.value}”`);
    };

    const test = parseOr();
    if (pos < tokens.length) {
      const extra = tokens[pos];
      throw new QueryError(`Unexpected “${extra.value}”`);
    }
    return { ok: true, test };
  } catch (err) {
    if (err instanceof QueryError) return { ok: false, error: err.message };
    throw err;
  }
}

export function sortFilterResults(tasks: Task[]) {
  return [...tasks].sort((a, b) => {
    if (a.dueDate !== b.dueDate) {
      if (a.dueDate === null) return 1;
      if (b.dueDate === null) return -1;
      return a.dueDate.localeCompare(b.dueDate);
    }
    return (
      (a.dueTime ?? "99:99").localeCompare(b.dueTime ?? "99:99") ||
      a.priority - b.priority
    );
  });
}
