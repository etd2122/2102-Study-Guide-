"""Checks code typed under a quiz question (index.html, "Type your code").
Order: 1. format (can Python read it?)  2. does it run?  3. does it do what the question asks?
Loaded in the browser by quizlive.js through Pyodide. Each grader returns items [ok, text]:
ok = True / False / None (None = a tip that doesn't count against you)."""
import ast, contextlib, copy, io, json, re, sys
import numpy as np
import pandas as pd

FN = "<your code>"
pd.set_option("display.width", 90)
pd.set_option("display.max_columns", 12)
pd.set_option("display.max_rows", 40)
TIPS = None
_read_csv = pd.read_csv


def read_csv(path, *a, **k):
    """The professor's tips link works here without internet access."""
    if isinstance(path, str) and "5206tips" in path:
        path = "tips.csv"
    return _read_csv(path, *a, **k)


pd.read_csv = read_csv


def tips():
    global TIPS
    if TIPS is None:
        TIPS = _read_csv("tips.csv")
    return TIPS.copy()


# ---------------------------------------------------------------- 1. format
def mask(code):
    """Blank out strings and comments so checks don't trip over text."""
    pat = r"'''[\s\S]*?'''|\"\"\"[\s\S]*?\"\"\"|'(?:\\.|[^'\\\n])*'|\"(?:\\.|[^\"\\\n])*\"|#[^\n]*"
    return re.sub(pat, lambda m: re.sub(r"[^\n]", "_" if m.group()[0] != "#" else " ", m.group()), code)


def clean(code):
    """Drop pasted chunk fences and console prompts."""
    out = []
    for l in (code or "").replace("\r", "").replace("\u00a0", " ").split("\n"):
        if re.match(r"^\s*```", l):
            l = ""
        out.append(re.sub(r"^(>>>|\.\.\.) ?", "", l))
    return "\n".join(out)


R_HABITS = [
    (r"^\s*[A-Za-z_]\w*\s*<-", "`<-` is R. In Python, assign with a single `=`."),
    (r"\belse\s+if\b", "`else if` is R. Python spells it `elif`."),
    (r"\bfunction\s*\(", "`function(...)` is R. Python starts a function with `def name(...):`."),
    (r"&&|\|\|", "`&&` and `||` are R. For single values, Python uses the words `and` / `or`."),
    (r"\b(TRUE|FALSE)\b", "Python writes `True` and `False` with only the first letter capitalized."),
    (r"\bNULL\b", "`NULL` is R. Python uses `None`."),
    (r"\bin\s+\d+\s*:\s*\d+", "`1:5` is R. In Python use `range(1, 6)`: the stop number is left out."),
    (r"%>%|\|>", "The pipe is R. In Python, chain methods with dots."),
    (r"(?<![\w.])c\(", "`c(...)` is R. A Python list uses square brackets: `[1, 2, 3]`."),
    (r"(?<![\w.])length\(", "`length()` is R. Python uses `len()`."),
    (r"^\s*library\(", "`library()` is R. Python uses `import`."),
    (r"^\s*(for|if|while|else|elif)\b.*\{\s*$", "Python doesn't use `{ }` for blocks: end the line with `:` and indent the lines under it."),
]


def syntax_help(e, line):
    m = e.msg or ""
    s = line.strip()
    word = (re.match(r"[a-z]+", s) or [""])[0]
    if "expected ':'" in m:
        return f"The `{word}` line needs a colon `:` at the end." if word else "A colon `:` is missing at the end of this line."
    if "was never closed" in m:
        return f"The `{m[1]}` on this line is never closed. Count your brackets."
    if m.startswith("unmatched") or "does not match opening" in m:
        return "There's a closing bracket here with no matching opening one. Count your brackets."
    if "unterminated" in m and "string" in m:
        return "A quote is never closed on this line. Text needs a matching quote at both ends."
    if "expected an indented block" in m:
        after = re.search(r"after (.*) on line (\d+)", m)
        return (f"The lines inside the {after[1].replace(' statement', '').replace(chr(39), '`')} on line {after[2]} need to be indented (4 spaces, as in his slides)."
                if after else "This line needs to be indented (4 spaces).")
    if "unindent does not match" in m:
        return "This line's indentation doesn't line up with any line above it. Use the same number of spaces for every line in a block."
    if "unexpected indent" in m:
        return "This line is indented but nothing above it opens a block. Move it to the left."
    if "inconsistent use of tabs" in m:
        return "You mixed tabs and spaces. Delete the indentation here and use spaces only."
    if "forgot a comma" in m:
        return "Something is missing between two values, most likely a comma."
    if "'==' or" in m or "cannot assign to" in m:
        return "A single `=` stores a value. To compare two values, use `==`." if word in ("if", "elif", "while") else "The left side of `=` has to be a name. If you meant to compare, use `==`."
    if "expected 'except'" in m:
        return "A `try:` block needs an `except ...:` block after it, lined up with `try`."
    if "Missing parentheses in call" in m:
        return "`print` needs parentheses: `print(...)`."
    if "outside function" in m:
        return "`return` only works inside a function. Indent it so it sits under your `def` line."
    if "outside loop" in m or "not properly in loop" in m:
        return "`break` and `continue` only work inside a loop. Check that this line is indented under the `for` or `while`."
    if "invalid character" in m:
        return "There's a character here that Python doesn't accept, often a curly quote or long dash from a PDF. Retype it."
    if "invalid decimal literal" in m or "cannot start with digits" in m:
        return "A name can't start with a number, and a number can't have letters stuck to it."
    if word == "else" and re.match(r"else\s+\S", s) and not s.startswith("else:"):
        return "`else` never takes a condition. Use `elif condition:` or just `else:`."
    if word in ("else", "elif", "except"):
        return f"`{word}` has to line up exactly with the `if` or `try` it belongs to."
    return "Python can't read this line. Look for a missing operator, quote, bracket, comma or colon here or on the line above."


def check_format(code):
    """Returns (items, tree or None)."""
    items = []
    lines, masked = code.split("\n"), mask(code).split("\n")
    for i, l in enumerate(masked):
        if re.search("[\u201c\u201d\u2018\u2019]", l):
            items.append([False, f"Line {i+1}: curly quotes. Retype them as straight quotes `\"` or `'`."])
            return items, None
        for pat, msg in R_HABITS:
            if re.search(pat, l):
                items.append([False, f"Line {i+1}: {msg}"])
                break
    try:
        tree = ast.parse(code)
        compile(code, FN, "exec")
    except SyntaxError as e:
        if not items:
            n = min(max(e.lineno or 1, 1), len(lines))
            items.append([False, f"Line {n}: {syntax_help(e, lines[n-1])}"])
            if lines[n-1].strip():
                items[-1].append(lines[n-1].strip()[:120])
        return items, None
    except ValueError:
        return [[False, "Python can't read this text. Retype it by hand."]], None
    if items:
        return items, None
    items.append([True, "Python can read it: colons, brackets, quotes and indentation are all in place."])
    steps = set()
    for n in ast.walk(tree):
        body = getattr(n, "body", None)
        if isinstance(body, list) and hasattr(n, "col_offset") and body and body[0].lineno != n.lineno:
            steps.add(body[0].col_offset - n.col_offset)
    if len(steps) > 1:
        items.append([None, f"Your blocks are indented by different amounts ({' and '.join(map(str, sorted(steps)))} spaces). It runs, but pick one; his slides use 4."])
    return items, tree


# ---------------------------------------------------------------- 2. run
class TooLong(BaseException):
    pass


class Ticks(ast.NodeTransformer):
    """Add a counter to every loop so an infinite loop stops instead of freezing the page."""
    def _loop(self, n):
        self.generic_visit(n)
        n.body.insert(0, ast.Expr(ast.Call(ast.Name("__tick__", ast.Load()), [], [])))
        return n
    visit_For = visit_While = _loop


LIMIT = 1500000


def base(given=None, seen=None):
    count = [0]
    def tick():
        count[0] += 1
        if count[0] > LIMIT:
            raise TooLong()
    def rec_print(*a, **k):
        if seen is not None:
            seen.extend(snap(v) for v in a)
        print(*a, **k)
    ns = {"np": np, "pd": pd, "tips": tips(), "__name__": "__main__", "__tick__": tick, "print": rec_print}
    ns.update(given() if callable(given) else copy.deepcopy(given or {}))
    return ns


def snap(v):
    """Remember a shown value as it was, even if the code changes it later."""
    if isinstance(v, (pd.DataFrame, pd.Series)):
        return v.copy(deep=False)
    return copy.copy(v) if isinstance(v, (list, dict, set)) else v


def explain(e, code, ns):
    """One plain sentence for a runtime error."""
    t, m = type(e).__name__, str(e)
    if t == "NameError":
        n = (re.search(r"name '(\w+)'", m) or [None, "that"])[1]
        close = [k for k in ns if not k.startswith("_") and k.lower() == n.lower() and k != n]
        mods = {"pd": "import pandas as pd", "np": "import numpy as np", "plt": "import matplotlib.pyplot as plt", "patsy": "import patsy", "scipy": "import scipy.stats",
                "sm": "import statsmodels.api as sm", "smf": "import statsmodels.formula.api as smf", "json": "import json", "StringIO": "from io import StringIO"}
        if n in mods:
            return f"`{n}` isn't imported yet. Add `{mods[n]}` at the top."
        return f"`{n}` doesn't exist yet. " + (f"You have `{close[0]}`: capital letters matter." if close else "Create it first, or check the spelling.")
    if t == "TypeError" and "unsupported operand" in m and "'list'" in m:
        return "You're doing math on a whole list. A plain list can't do that: use `sum(x)`, a loop, or `pd.Series(x)` first."
    if t == "TypeError" and "does not support operation" in m:
        return "You can't average text columns. Pick the number column before the summary, like `groupby(\"...\")[\"tip\"].mean()`."
    if t == "TypeError" and "for &" in m:
        return "`&` doesn't join two results. To return or store two things, separate them with a comma."
    if t == "TypeError" and "not iterable" in m:
        return "You can only loop over a list, `range(...)` or similar, not a single number. Did you mean `range(...)`?"
    if t == "TypeError" and "NoneType" in m:
        return "Something is `None`. Usual causes: a function without `return`, or `x = x.append(...)` (append changes the list and gives back None)."
    if t == "TypeError" and "concatenate" in m or t == "TypeError" and "unsupported operand" in m and "'str'" in m:
        return "You're combining text with a number. Convert first with `float(...)` or `str(...)`."
    if t == "TypeError" and "positional argument" in m:
        return "The function got the wrong number of inputs. Compare your call with the names in the `def` line."
    if t == "AttributeError" and "'NoneType'" in m:
        return "Something is `None`, often from `x = x.append(...)`. Write just `x.append(...)`."
    if t == "AttributeError" and "Normal" in m and "scipy" in m:
        return "This browser loaded an older SciPy without `Normal`. Reload the page, or do this one in RStudio."
    if t == "AttributeError" and "DataFrame" in m:
        return "This DataFrame has no column or method with that name. Check the spelling with `.columns`."
    if t == "AttributeError":
        return "That method doesn't exist for this object. Check the spelling, and whether it's a list, a dict or a DataFrame."
    if t == "ValueError" and "ambiguous" in m:
        return "You used a whole column where one True/False is needed. For columns use `&` with each condition in parentheses; in a loop, use one row's value."
    if t == "ValueError" and "could not convert" in m:
        return "That text can't become a number. This is the error to catch with `except ValueError:`."
    if t == "ValueError" and "unpack" in m:
        return "The number of names on the left of `=` doesn't match the number of values on the right."
    if t == "MergeError":
        return "The `validate=` you chose isn't true for these tables. Many ratings point to one movie, so which side is the \"many\"?"
    if t == "ValueError" and "duplicate entries" in m:
        return "`pivot` found two values for the same box. `pivot_table` can combine them with `aggfunc`."
    if t == "ValueError" and "zero-size array" in m:
        return "The regression got 0 rows. `standardize()` in a formula drops every row when the column has a missing value: use data without missing values."
    if t == "PatsyError":
        return "The formula can't find one of those names. Check the spelling and that you passed `data=`."
    if t == "KeyError":
        return "That key or column doesn't exist. Check the spelling and the quotes."
    if t == "IndexError":
        return "That position is past the end. Python counts from 0."
    if t == "UnboundLocalError":
        return "You used a name inside the function before giving it a value there. Set its starting value first."
    if t == "ZeroDivisionError":
        return "You divided by zero."
    return ""


class Run:
    def __init__(self, code, tree, given=None, allow=(), override=None):
        self.code, self.tree, self.given = code, tree, given or {}
        self.seen, self.allowed = [], []      # values shown; errors the question expects
        self.ns, self.stmts, self.error, self.err_line, self.hint = base(given, self.seen), [], "", 0, ""
        self.exc = None
        if override:
            self.ns.update(copy.deepcopy(override))
        run_tree = Ticks().visit(copy.deepcopy(tree))
        ast.fix_missing_locations(run_tree)
        self.size = 0
        np.random.seed(None)
        for st, orig in zip(run_tree.body, tree.body):
            if override and isinstance(orig, ast.Assign) and any(isinstance(t, ast.Name) and t.id in override for t in orig.targets):
                continue
            buf, val = io.StringIO(), None
            try:
                with contextlib.redirect_stdout(buf):
                    if isinstance(st, ast.Expr):
                        val = eval(compile(ast.Expression(st.value), FN, "eval"), self.ns)
                        if val is not None:
                            self.seen.append(snap(val))
                            print(repr(val))
                    else:
                        exec(compile(ast.Module([st], []), FN, "exec"), self.ns)
            except TooLong:
                self.error, self.err_line = "Your loop never stops (it ran over a million times)", orig.lineno
                self.hint = "Something inside the loop has to end it: a `break` that is reached, or a condition that becomes False."
            except (Exception, SystemExit, KeyboardInterrupt) as e:
                ln, tb = orig.lineno, e.__traceback__
                while tb:
                    if tb.tb_frame.f_code.co_filename == FN:
                        ln = tb.tb_lineno
                    tb = tb.tb_next
                msg = f"{type(e).__name__}: {str(e).splitlines()[0] if str(e) else ''}".strip()
                if type(e).__name__ in allow:
                    self.allowed.append(type(e).__name__)
                    print(msg, file=buf)
                else:
                    self.exc, self.error, self.err_line, self.hint = e, msg, ln, explain(e, code, self.ns)
            self.stmts.append((orig, buf.getvalue(), val))
            if self.error:
                break
        self.out = "".join(o for _, o, _ in self.stmts)
        # names made by the student's own code (not inside functions)
        self.names, self.loop_names, self.targets = [], [], set()
        self._walk(tree.body, False)
        self.vars = {n: self.ns[n] for n in dict.fromkeys(self.names) if n in self.ns}
        self.loopvars = {n: self.ns[n] for n in dict.fromkeys(self.loop_names) if n in self.ns and n not in self.targets}

    def _walk(self, body, inloop):
        for st in body:
            if isinstance(st, (ast.FunctionDef, ast.ClassDef)):
                continue
            if isinstance(st, (ast.Assign, ast.AugAssign, ast.AnnAssign)):
                for t in (st.targets if isinstance(st, ast.Assign) else [st.target]):
                    for n in ast.walk(t):
                        if isinstance(n, ast.Name) and n.id not in ("pd", "np"):
                            (self.loop_names if inloop else self.names).append(n.id)
                            if inloop:
                                self.names.append(n.id)
            if inloop and isinstance(st, ast.Expr):
                for n in ast.walk(st):
                    if isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute) and isinstance(n.func.value, ast.Name):
                        self.loop_names.append(n.func.value.id)
            if isinstance(st, ast.For):
                self.targets |= {n.id for n in ast.walk(st.target) if isinstance(n, ast.Name)}
            for f in ("body", "orelse", "finalbody"):
                self._walk(getattr(st, f, None) or [], inloop or isinstance(st, (ast.For, ast.While)))
            for h in getattr(st, "handlers", None) or []:
                self._walk(h.body, inloop)

    def has(self, *kinds):
        return any(isinstance(n, kinds) for n in ast.walk(self.tree))

    def calls(self, name):
        for n in ast.walk(self.tree):
            if isinstance(n, ast.Call):
                f = n.func
                if (isinstance(f, ast.Name) and f.id == name) or (isinstance(f, ast.Attribute) and f.attr == name):
                    return True
        return False

    def builtin(self, name):
        return any(isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == name for n in ast.walk(self.tree))

    def again(self, **override):
        return Run(self.code, self.tree, self.given, override=override)


def nums(text):
    text = re.sub(r"np\.\w+\(([^()]*)\)", r"\1", text)
    return [float(x) for x in re.findall(r"(?<![\w.])-?\d+(?:\.\d+)?(?![\w])", text)]


def isnum(v):
    return isinstance(v, (int, float, np.integer, np.floating)) and not isinstance(v, (bool, np.bool_))


def near(v, t, tol=0.006):
    return isnum(v) and abs(float(v) - t) <= tol


def eqlist(v, t):
    if isinstance(v, (pd.Series, np.ndarray)):
        v = list(v)
    if not isinstance(v, (list, tuple)) or len(v) != len(t):
        return False
    return all(near(a, b, 1e-9) if isnum(b) else a == b for a, b in zip(v, t))


def lists(r):
    return {k: v for k, v in r.vars.items() if isinstance(v, (list, tuple))}


def show(v):
    s = repr(v)
    return s if len(s) < 90 else s[:87] + "..."


LOOP = (ast.For, ast.While)


def need_loop(r, what="The question asks for a `for` loop."):
    return [True, "Uses a loop."] if r.has(*LOOP) else [False, what]


# ---------------------------------------------------------------- 3. one grader per question
def q01(r):
    I = [need_loop(r)]
    got, want = nums(r.out), [1, 4, 9, 16, 25]
    if got == want:
        return I + [[True, "Prints 1, 4, 9, 16, 25."]]
    if not got:
        why = "Nothing was printed. Put `print(...)` inside the loop."
    elif got == [25]:
        why = "Only the last square was printed. Indent `print` so it's inside the loop."
    elif got == [0, 1, 4, 9, 16]:
        why = "You started at 0. `range(5)` gives 0 to 4; you need a start and a stop."
    elif got == want[:4]:
        why = "It stops one too early. `range` leaves out the stop number."
    elif got == [2, 4, 6, 8, 10]:
        why = "That's doubling. Squaring uses `**`."
    elif got == [1, 2, 3, 4, 5]:
        why = "Those are the numbers themselves. Square them with `**`."
    else:
        why = f"It should print 1, 4, 9, 16, 25 but printed {', '.join(f'{x:g}' for x in got[:12])}."
    return I + [[False, why]]


def q02(r):
    I = [need_loop(r, "The question asks for a `for` loop. (A list comprehension is the one-line version; do the loop first.)")]
    want = [i ** 2 for i in range(1, 11)]
    if "squares" not in r.vars:
        return I + [[False, "Name your list `squares`, as the question says."]]
    v = r.vars["squares"]
    if eqlist(v, want):
        return I + [[True, "`squares` holds the squares of 1 to 10."]]
    if not isinstance(v, list):
        why = f"`squares` should be a list but it's {show(v)}. Start with `squares = []` and use `.append()`."
    elif v == [100]:
        why = "Only the last square was kept. Create the empty list before the loop, not inside it."
    elif v == want[:9]:
        why = "It stops at 9. `range` leaves out the stop number."
    elif len(v) and v[0] == 0:
        why = "It starts at 0. Give `range` a start of 1."
    else:
        why = f"`squares` is {show(v)}. It should have the 10 squares from 1 to 100."
    return I + [[False, why]]


def q03(r):
    I = [need_loop(r, "The question asks you to add the tips up with a loop.")]
    if r.builtin("sum"):
        I.append([False, "The question says not to use `sum()`. Add each tip to a running total instead."])
    vals = {k: v for k, v in r.loopvars.items() if isnum(v)}
    if any(near(v, 731.58) for v in vals.values()):
        I.append([True, "Your loop's total is 731.58."])
    elif any(near(v, 3.0) for v in vals.values()):
        I.append([False, "Your total ends at 3.0, which is just the last tip. Set the total to 0 before the loop, and add with `+=`."])
    elif any(near(v, 4827.77) for v in vals.values()):
        I.append([False, "That's the total of the bills. Loop over the `tip` column."])
    elif r.has(*LOOP):
        I.append([False, "The loop's total isn't 731.58" + (f" (you have {', '.join(f'{k} = {v:g}' for k, v in vals.items())})." if vals else ". Keep a running total in a variable.")])
    if r.calls("sum") and not r.builtin("sum"):
        I.append([True, "Checked against `tips.tip.sum()`."])
    else:
        I.append([False, "The question also asks you to check the answer against `tips.tip.sum()`."])
    return I


def q04(r):
    got = [re.sub(r"\s+", " ", l).strip() for l in r.out.strip().split("\n") if l.strip()]
    I = [need_loop(r)]
    if got == ["1 Ava", "2 Bea", "3 Cal"]:
        I.append([True, "Prints `1 Ava`, `2 Bea`, `3 Cal`."])
        if not r.calls("enumerate"):
            I.append([None, "This works. The shorter tool from the lecture is `enumerate()`."])
    elif got == ["0 Ava", "1 Bea", "2 Cal"]:
        I.append([False, "The positions start at 0. `enumerate` has a `start=` option, or add 1."])
    elif got == ["Ava 1", "Bea 2", "Cal 3"]:
        I.append([False, "The order is flipped. The position goes first: `1 Ava`."])
    elif any("(" in l for l in got):
        I.append([False, "You printed pairs like `(1, 'Ava')`. Use two loop variables, then print them separately."])
    elif not got:
        I.append([False, "Nothing was printed. Put `print(...)` inside the loop."])
    else:
        I.append([False, f"It should print `1 Ava`, `2 Bea`, `3 Cal` on three lines, exactly in that format. The first line you printed was `{got[0][:50]}`."])
    return I


def q05(r):
    I = [need_loop(r)]
    lines = r.out.split("\n")
    miss = [n for n, e in (("Ava", "2.1"), ("Bea", "3.45"), ("Cal", "1.88")) if not any(n in l and e in l for l in lines)]
    if not miss:
        I.append([True, "Prints each pitcher with her ERA."])
    elif len(miss) == 3 and all(n in r.out for n in ("Ava", "Bea", "Cal")):
        I.append([False, "You printed the names without the ERAs. Looping over a dict gives only the keys; `.items()` gives both."])
    else:
        I.append([False, f"Each line should show a name and her ERA. Missing: {', '.join(miss)}."])
    def is_cal(v):
        return v == "Cal" if isinstance(v, str) else isinstance(v, (tuple, list)) and "Cal" in v
    if any(is_cal(v) for v in r.loopvars.values()):
        # try again with the lowest pitcher first, so a lucky last name can't pass
        t = r.again(era={"Zoe": 1.0, "Ava": 2.0, "Bea": 3.0})
        ok = not t.error and any(v == "Zoe" or (isinstance(v, (tuple, list)) and "Zoe" in v) for v in t.loopvars.values())
        I.append([True, "Your loop finds the lowest ERA: Cal."] if ok else
                 [False, "You got Cal, but only because she's last. With the lowest pitcher first, your loop gives a different name. Update only when the ERA is lower than the best so far."])
    elif any(near(v, 1.88) for v in r.loopvars.values()):
        I.append([False, "You found the lowest ERA (1.88), but the question asks for the pitcher. Save her name at the same moment."])
    elif r.builtin("min"):
        I.append([False, "`min()` gets the answer, but the question asks for a loop."])
    elif any(v == "Bea" for v in r.loopvars.values() if isinstance(v, str)):
        I.append([False, "You found the highest ERA. Flip the comparison to `<`."])
    else:
        I.append([False, "Now find the lowest: keep a best-so-far name in a variable and update it inside the loop when an ERA is lower."])
    return I


def q06(r):
    want = {"Ava": 12, "Bea": 7, "Cal": 15}
    ds = {k: v for k, v in r.vars.items() if isinstance(v, dict)}
    I = [need_loop(r, "The question asks for a loop. (`dict(zip(...))` is the shortcut; do the loop first.)"),
         [True, "Uses `zip()`."] if r.calls("zip") else [False, "The question asks for `zip()`, which walks through both lists together."]]
    if want in ds.values():
        I.append([True, "The dictionary is right."])
    elif {v: k for k, v in want.items()} in ds.values():
        I.append([False, "It's backwards: names should be the keys and hits the values."])
    elif {"Cal": 15} in ds.values():
        I.append([False, "Only the last pair was kept. Create the empty dict before the loop."])
    elif not ds:
        I.append([False, "No dictionary was saved. Start with an empty one, `{}`, and fill it with `d[key] = value`."])
    else:
        I.append([False, f"Your dictionary is {show(list(ds.values())[0])}."])
    return I


def q07(r):
    def letters(x):
        for v in lists(x).values():
            if v and all(isinstance(a, str) and len(a) == 1 for a in v):
                return [a for a in v]
        return re.findall(r"\b[A-F]\b", x.out)
    want, got = list("ABFBF"), letters(r)
    I = [need_loop(r, "The question asks for a loop over the scores."),
         [True, "Uses `if` / `elif`."] if r.has(ast.If) else [False, "Use `if` / `elif` / `else` to pick each grade."]]
    if got == want:
        I.append([True, "The five grades are A, B, F, B, F."])
        t = r.again(scores=[90, 89, 80, 79, 70, 69])
        g = letters(t)
        if not t.error and g == list("ABBCCF"):
            I.append([True, "The cutoffs also work for 90, 80 and 70 exactly."])
        else:
            I.append([False, f"It works for these scores but not at the cutoffs. 90, 89, 80, 79, 70, 69 should give A B B C C F; yours gives {' '.join(g) or 'nothing'}. Check `>=` against `>`, and that you loop over `scores`."])
    elif len(got) == 5 and set(got) <= {"C", "F"}:
        I.append([False, "Everything 70 and up became a C. Python stops at the first true condition, so test 90 first."])
    elif len(got) == 1:
        I.append([False, "Only one grade was kept. Start the empty list before the loop, and append inside it."])
    elif not got:
        I.append([False, "No grades found. Append each letter to a list, or print it."])
    else:
        I.append([False, f"The grades should be A B F B F; yours are {' '.join(got)}."])
    return I


def q09(r):
    I = []
    if "label" not in r.vars:
        return [[False, "Save the result in a symbol called `label`."]]
    v = r.vars["label"]
    I.append([True, "`label` is \"big\" when n is 5."] if v == "big" else [False, f"`label` is {show(v)}; with n = 5 it should be \"big\"."])
    I.append([True, "One line, with `if` and `else` inside it."] if r.has(ast.IfExp) else
             [False, "The question wants one line. The pattern is: value, `if` condition, `else` other value."])
    if v == "big":
        a, b = r.again(n=4).vars.get("label"), r.again(n=2).vars.get("label")
        I.append([True, "It also gives \"small\" for n = 4 and n = 2."] if a == b == "small" else
                 [False, f"With n = 4 you get {show(a)} and with n = 2 you get {show(b)}; both should be \"small\" (more than 4 means `>`, and the condition should use `n`)."])
    return I


def q10(r):
    out = r.out.strip().strip("'\"")
    I = [[True, "Uses an `if` statement."] if r.has(ast.If, ast.IfExp) else [False, "The question asks for an `if` statement."]]
    I.append([True, "Prints \"no games\" for the empty list."] if out.lower() == "no games" else
             [False, f"With an empty list it should print exactly `no games`; yours printed `{out[:60] or 'nothing'}`."])
    t = r.again(games=["W", "L", "W"])
    got = nums(t.out)
    if not t.error and got == [3] and "no games" not in t.out.lower():
        I.append([True, "With 3 games in the list, it prints 3."])
    else:
        I.append([False, f"With 3 games in the list it should print 3; yours printed `{(t.out.strip() or t.error or 'nothing')[:60]}`. The `else` part should print how many games there are."])
    if r.builtin("len") and re.search(r"len\(\s*games\s*\)\s*(>|==|!=)\s*0", r.code):
        I.append([None, "Works. Since an empty list counts as False, `if games:` is enough."])
    return I


def q11(r):
    I = [need_loop(r, "The first part asks for a loop over the rows.")]
    if r.has(ast.For) and not r.calls("itertuples"):
        I.append([None, "The question suggests `.itertuples()`, which gives one row at a time with `row.tip` and `row.day`."])
    vals = {k: v for k, v in r.loopvars.items() if isnum(v) or isinstance(v, list)}
    num = [len(v) if isinstance(v, list) else v for v in vals.values()]
    if any(v == 12 for v in num):
        I.append([True, "The loop counts 12."])
    elif any(v == 8 for v in num):
        I.append([False, "You got 8, which leaves out tips of exactly $5. \"At least\" means `>=`."])
    elif any(v == 76 for v in num):
        I.append([False, "76 is every Sunday bill. Add the tip condition too."])
    elif any(v == 28 for v in num):
        I.append([False, "28 is every tip of $5 or more. Add the Sunday condition too."])
    elif r.has(ast.For):
        I.append([False, f"The loop's count should be 12{'; yours is ' + ', '.join(str(v) for v in num) if num else ''}. Start at 0 before the loop and add 1 when both conditions are true."])
    used = set(r.loopvars) | r.targets
    vec = False
    for st, out, _ in r.stmts:
        names = {n.id for n in ast.walk(st) if isinstance(n, ast.Name)}
        if any(isinstance(n, LOOP + (ast.comprehension,)) for n in ast.walk(st)) or names & used or "tips" not in names and not names & set(r.vars):
            continue
        made = [r.ns.get(t.id) for t in getattr(st, "targets", []) if isinstance(t, ast.Name)]
        if 12 in nums(out) or any(near(v, 12, 0) or isinstance(v, (pd.DataFrame, pd.Series)) and len(v) == 12 for v in made):
            vec = True
    I.append([True, "The version without a loop also gives 12."] if vec else
             [False, "Then do it without a loop: put both conditions in parentheses, join them with `&`, and count the True values."])
    return I


def q12(r):
    def found(x, want):
        return any(eqlist(v, want) for v in lists(x).values())
    I = [need_loop(r), [True, "Uses an `if` inside."] if r.has(ast.If) else [False, "Use an `if` inside the loop to keep only bills over $20."]]
    if found(r, [48.2, 31.9, 22.4]):
        I.append([True, "The list is [48.2, 31.9, 22.4]."])
        if not found(r.again(bills=[20, 25.0, 3.0]), [25.0]):
            I.append([False, "It works here, but a bill of exactly $20 shouldn't count as \"over $20\". Use `>`, and loop over `bills`."])
    elif any(eqlist(v, [22.4]) for v in lists(r).values()):
        I.append([False, "Only the last one was kept. Create the empty list before the loop."])
    else:
        ks = [k for k in lists(r) if k in r.loopvars]
        I.append([False, "The list should be [48.2, 31.9, 22.4]" + (f"; `{ks[0]}` is {show(r.vars[ks[0]])}." if ks else ". Append each big bill to an empty list.")])
    cnt = any(near(v, 3, 0) for v in r.vars.values()) or any(
        3.0 in nums(re.sub(r"\[[^\]]*\]", "", o)) for st, o, _ in r.stmts)
    I.append([True, "Counts 3 of them."] if cnt else [False, "The question also asks how many there are. Show the count too (`len()` or a counter)."])
    return I


def q13(r):
    got, want = nums(r.out), [1, 2, 4, 5, 7, 8, 10]
    I = [need_loop(r), [True, "Uses `continue`."] if r.has(ast.Continue) else [False, "The question asks you to use `continue`."]]
    if got == want:
        I.append([True, "Prints 1 2 4 5 7 8 10."])
    elif got == [3, 6, 9]:
        I.append([False, "It's reversed: you printed only the multiples of 3. Skip when the remainder is 0."])
    elif got == [1, 2]:
        I.append([False, "It stopped at 3. `break` ends the loop; `continue` skips just one."])
    elif got == want[:-1]:
        I.append([False, "10 is missing. `range` leaves out the stop number."])
    elif got == [float(i) for i in range(1, 11)]:
        I.append([False, "Nothing was skipped. The `if ...: continue` has to come before the `print`."])
    elif got and got[0] == 0 or got == want + [11]:
        I.append([False, "Check your range: it should cover 1 through 10."])
    else:
        I.append([False, f"It should print 1 2 4 5 7 8 10; yours printed {' '.join(f'{x:g}' for x in got[:12]) or 'nothing'}."])
    return I


def q14(r):
    I = [need_loop(r, "Use a loop that keeps flipping until heads.")]
    if not r.calls("randint"):
        I.append([False, "Use `np.random.randint(0, 2)` for each flip, as the question says."])
    if not (r.calls("seed") and "2102" in r.code):
        I.append([False, "Set `np.random.seed(2102)` first. Without it, the answer changes every run and can't be checked."])
        return I
    vals = [len(v) if isinstance(v, list) else v for v in r.loopvars.values() if isnum(v) or isinstance(v, list)]
    if any(near(v, 8, 0) for v in vals):
        I.append([True, "First heads on flip 8."])
        if not r.has(ast.Break):
            I.append([None, "This works. The section is about `break`, so also try it with `while True:` and a `break`."])
    elif any(near(v, 7, 0) for v in vals):
        I.append([False, "You got 7. The heads flip itself counts, so add 1 before you check for heads."])
    elif any(near(v, 1, 0) for v in vals):
        I.append([False, "You got 1. Check that 1 means heads, that the seed is set once before the loop, and that the counter starts before the loop."])
    else:
        I.append([False, "It should take 8 flips" + (f"; you have {', '.join(map(str, vals[:4]))}." if vals else ". Keep a counter that goes up by 1 on every flip.")])
    return I


def q16(r):
    I = [[True, "Uses `try` / `except`."] if r.has(ast.Try) else [False, "Use `try:` for the conversion and `except` for the entries that fail."]]
    if any(isinstance(n, ast.ExceptHandler) and (n.type is None or getattr(n.type, "id", "") == "Exception") for n in ast.walk(r.tree)):
        I.append([None, "Name the error: `except ValueError:`. A bare `except:` also hides your own mistakes."])
    if any(eqlist(v, [3.5, 4.0, 2.25]) for v in lists(r).values()):
        I.append([True, "The numbers are [3.5, 4.0, 2.25]."])
    elif any(list(v) == ["3.5", "4", "2.25"] for v in lists(r).values()):
        I.append([False, "You kept the right entries but they're still text. Append `float(...)` of each one."])
    elif any(eqlist(v, [3.5, 4.0]) for v in lists(r).values()):
        I.append([False, "It stopped at \"n/a\". Put the `try` inside the loop, so one bad entry doesn't end everything."])
    else:
        I.append([False, "You should end up with a list [3.5, 4.0, 2.25]."])
    t = r.again(raw=["1", "x", "y", "2"])
    ok1 = any(near(v, 1, 0) for v in r.vars.values()) or 1.0 in nums(re.sub(r"\[[^\]]*\]", "", r.out))
    ok2 = any(near(v, 2, 0) for k, v in t.vars.items() if k not in t.targets) or 2.0 in nums(re.sub(r"\[[^\]]*\]", "", t.out))
    if ok1 and ok2:
        I.append([True, "Reports 1 skipped."])
    elif ok1:
        I.append([False, "The skipped count doesn't go up: with two bad entries it should say 2. Use `+= 1` in the `except` block, and set it to 0 before the loop."])
    else:
        I.append([False, "Also report how many were skipped (it should be 1): add to a counter in the `except` block."])
    return I


def get_fn(r, name):
    fns = [n.name for n in r.tree.body if isinstance(n, ast.FunctionDef)]
    if name in fns or callable(r.ns.get(name)):
        return r.ns[name], []
    if fns:
        return None, [[False, f"You named it `{fns[0]}`, but the question asks for `{name}`. The name has to match exactly."]]
    return None, [[False, f"Define a function called `{name}` with `def`."]]


def call(f, *a, **k):
    buf = io.StringIO()
    try:
        with contextlib.redirect_stdout(buf):
            return f(*a, **k), None, buf.getvalue()
    except TooLong:
        return None, RuntimeError("the loop never stops"), ""
    except Exception as e:
        return None, e, buf.getvalue()


def test_tip(f):
    """None if tip_pct works, else what's wrong."""
    v, e, out = call(f, 40, 8)
    if e:
        return f"`tip_pct(40, 8)` stops with {type(e).__name__}: {str(e)[:80]}"
    if v is None:
        return "It prints the answer but gives back nothing. Use `return` instead of `print`." if out else "It gives back `None`. Add a `return`."
    if not isnum(v):
        return f"`tip_pct(40, 8)` gives {show(v)}; it should be the number 20.0."
    if near(v, 0.2):
        return "You return 0.2. Multiply by 100 to make it a percentage."
    if near(v, 500):
        return "It's upside down: tip divided by bill, not bill divided by tip."
    if not near(v, 20):
        return f"`tip_pct(40, 8)` gives {show(v)}; it should be 20.0. Check the formula and that `bill` comes before `tip`."
    v, _, _ = call(f, 30, 5)
    if isnum(v) and near(v, 16.666667, 1e-4):
        return "No rounding: a $30 bill with a $5 tip gives 16.666..., but it should be 16.7. This example hides it because 20 comes out even."
    if near(v, 17, 1e-9):
        return "It rounds to a whole number: a $30 bill with a $5 tip gives 17, but it should be 16.7. Give `round` a second input for the number of decimals."
    if not near(v, 16.7, 1e-6):
        return f"`tip_pct(30, 5)` gives {show(v)}; it should be 16.7. Does it use its inputs?"
    return None


def q17(r):
    f, I = get_fn(r, "tip_pct")
    if f is None:
        fns = [n.name for n in r.tree.body if isinstance(n, ast.FunctionDef)]
        if fns:
            w = test_tip(r.ns[fns[0]])
            if w:
                I.append([False, w.replace("tip_pct(", fns[0] + "(")])
        return I
    I.append([True, "The function is called `tip_pct`."])
    w = test_tip(f)
    I.append([False, w] if w else [True, "Right percentage, rounded to 1 decimal."])
    v, e, _ = call(f, tip=8, bill=40)
    if e and not w:
        I.append([False, "Name the inputs `bill` and `tip`, as in the question."])
    I.append([True, "Called on the $40 bill."] if any(isinstance(n, ast.Call) and getattr(n.func, "id", "") == "tip_pct" for n in ast.walk(r.tree)) else
             [False, "Now use it: call the function on a $40 bill with an $8 tip."])
    return I


def q18(r):
    f, I = get_fn(r, "summary_stats")
    if f is None:
        return I
    I.append([True, "The function is called `summary_stats`."])
    data = [2, 4, 4, 4, 5, 5, 7, 9]
    v, e, out = call(f, list(data))
    if e:
        return I + [[False, f"Calling it on the list stops with {type(e).__name__}: {str(e)[:90]}. {explain(e, r.code, r.ns)}"]]
    if v is None:
        return I + [[False, "It gives back `None`. Use `return`, not `print`."]]
    if isinstance(v, dict):
        v = list(v.values())
    if not isinstance(v, (tuple, list)) or len(v) != 2:
        return I + [[False, f"It gives back {show(v)}. It should return two things, separated by a comma: the mean, then the standard deviation."]]
    m, s = v
    I.append([True, "The mean is 5.0."] if near(m, 5) else [False, f"The first value should be the mean, 5.0; yours is {show(m)}."])
    if near(s, 2.13809):
        v2, e2, _ = call(f, [1, 2, 3, 10])
        good = not e2 and isinstance(v2, (tuple, list)) and near(v2[0], 4) and near(v2[1], 4.08248)
        I.append([True, "The standard deviation is 2.138 (dividing by n \u2212 1)."] if good else
                 [False, "It's right for this list but not for a different one. Use the input `x` inside the function, not a fixed list or number."])
    elif near(s, 2.0):
        I.append([False, "You got 2.0, which divides by n. The question wants n \u2212 1: `ddof=1` in NumPy, or pandas `.std()`, which already does it."])
    elif near(s, 4.571429) or near(s, 4.0):
        I.append([False, "That's the variance. Take the square root (`** 0.5`)."])
    elif re.search(r"/\s*(n|len\(\s*\w+\s*\))\s*-\s*1", r.code):
        I.append([False, "`/ n - 1` divides by n first and then subtracts 1. Put parentheses around `(n - 1)`."])
    else:
        I.append([False, f"The second value should be the standard deviation, 2.138; yours is {show(s)}."])
    vs = [x for x in r.vars.values() if isnum(x)]
    if isnum(m) and isnum(s) and len(vs) > 1 and any(near(x, m) for x in vs) and any(near(x, s) for x in vs):
        I.append([True, "Stored in two separate symbols."])
    else:
        I.append([False, "Store the two results separately: two names on the left, separated by a comma, then `= summary_stats(...)`."])
    return I


def q19(r):
    f, I = get_fn(r, "tip_pct")
    if f is None:
        return I
    raised = {}
    spans = [(n.lineno, n.end_lineno) for n in ast.walk(r.tree) if isinstance(n, ast.Raise)]
    for n in ast.walk(r.tree):
        if isinstance(n, ast.Raise) and n.exc is not None:
            c = n.exc.func if isinstance(n.exc, ast.Call) else n.exc
            raised[getattr(c, "id", "")] = isinstance(n.exc, ast.Call) and bool(n.exc.args)
    def case(kind, vals, when):
        if kind not in raised:
            return [False, f"`raise` a `{kind}` {when}. Printing or returning a message isn't the same thing."]
        for v in vals:
            _, e, _ = call(f, v, 8)
            tb, last = getattr(e, "__traceback__", None), 0
            while tb:
                if tb.tb_frame.f_code.co_filename == FN:
                    last = tb.tb_lineno
                tb = tb.tb_next
            if type(e).__name__ == kind and not any(a <= last <= b for a, b in spans):
                return [False, f"`tip_pct({v!r}, 8)` stops with Python's own error before it reaches your `raise {kind}`. Check the type first, before comparing with 0."]
            if type(e).__name__ != kind:
                got = f"gives {type(e).__name__}" if e else "runs without an error"
                return [False, f"`tip_pct({v!r}, 8)` {got}; it should raise a `{kind}`." + (" Check the type before you compare with 0." if kind == "TypeError" else " Zero and negatives both count.")]
        if not raised[kind]:
            return [False, f"Add a helpful message: `{kind}(\"...\")`."]
        return [True, f"Raises a `{kind}` {when}."]
    I.append(case("TypeError", ["40", [40], None], "when `bill` is not a number"))
    I.append(case("ValueError", [0, -5], "when `bill` is zero or negative"))
    w = test_tip(f)
    I.append([False, "Normal inputs broke: " + w] if w else [True, "Still gives 20.0 for a normal bill."])
    v, e, _ = call(f, 40.5, 8)
    if not w and e:
        I.append([False, "A bill of 40.5 is rejected. Accept decimals too: `isinstance(bill, (int, float))`."])
    return I


GIVEN = {
    "q04": {"lineup": ["Ava", "Bea", "Cal"]},
    "q05": {"era": {"Ava": 2.10, "Bea": 3.45, "Cal": 1.88}},
    "q06": {"names": ["Ava", "Bea", "Cal"], "hits": [12, 7, 15]},
    "q07": {"scores": [93, 81, 67, 88, 55]},
    "q09": {"n": 5},
    "q10": {"games": []},
    "q12": {"bills": [12.5, 48.2, 7.0, 31.9, 22.4]},
    "q16": {"raw": ["3.5", "4", "n/a", "2.25"]},
}
ALLOW = {"q19": ("TypeError", "ValueError")}   # errors the question asks for
PLOT = {}
GRADERS = {k: v for k, v in list(globals().items()) if re.fullmatch(r"q\d\d", k)}


def check(qid, code, grade=True):
    """qid like 'quiz-20-q07'. Returns a dict for the page."""
    q = qid if not qid.startswith("quiz-20") else qid.rsplit("-", 1)[-1]
    code = clean(code)
    res = dict(ok=False, format=[], error="", line=0, text="", hint="", output="", answer=[], image="")
    if not mask(code).strip():
        res["format"] = [[False, "Type your code first."]]
        return res
    fmt, tree = check_format(code)
    res["format"] = fmt
    if tree is None:
        return res
    if not q.startswith("q") or len(q) > 3:
        import quizcheck_more      # Quizzes 21 to 24; adds its graders to the tables below
    if PLOT.get(q):
        PLOT[q]("start")
    r = Run(code, tree, GIVEN.get(q), allow=ALLOW.get(q, ()))
    if PLOT.get(q):
        res["image"] = PLOT[q]("image")
    res["output"] = r.out[:6000] + ("\n..." if len(r.out) > 6000 else "")
    if r.error:
        ls = code.split("\n")
        res.update(error=r.error, line=r.err_line, hint=r.hint, text=ls[r.err_line - 1].strip()[:120] if 0 < r.err_line <= len(ls) else "")
        return res
    if grade:
        try:
            res["answer"] = [[a[0], a[1]] for a in GRADERS[q](r)]
            bare = [v.__name__ for v in r.seen if type(v).__name__ in ("method", "builtin_function_or_method")]
            if bare:
                res["answer"].insert(0, [False, f"You left the parentheses off `{bare[0]}`. Without `()` Python shows the function (\"<bound method ...\") and never runs it."])
            res["ok"] = all(i[0] is not False for i in res["answer"])
        except Exception as e:
            res["answer"] = [[None, f"The checker couldn't judge this version ({type(e).__name__}). Compare your output with Show answer."]]
    return res


def check_json(qid, code, grade=True):
    return json.dumps(check(qid, code, grade), default=str)
