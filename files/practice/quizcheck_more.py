"""Checks for Quizzes 21 to 24. Uses the machinery in quizcheck.py and registers one grader per question.
Expected answers are computed from the data here, not typed in, so they match what the question gives you."""
import ast, copy, functools, io, json, re
import numpy as np
import pandas as pd
import quizcheck as C
from quizcheck import isnum, near, nums, call, get_fn, explain

G, GIVEN, ALLOW = C.GRADERS, C.GIVEN, C.ALLOW
once = functools.lru_cache(maxsize=None)
OK = lambda t: [True, t]
NO = lambda t: [False, t]
TIP = lambda t: [None, t]


def grader(qid, given=None, allow=()):
    def deco(f):
        G[qid] = f
        if given:
            GIVEN[qid] = given
        if allow:
            ALLOW[qid] = allow
        return f
    return deco


# ---------------------------------------------------------------- data
def _table(name, names):
    """MovieLens 1M, downloaded by the page. The C reader with ':' is much faster than sep='::'."""
    if name == "ratings":
        return C._read_csv("ratings.dat", sep=":", header=None, usecols=[0, 2, 4, 6], names=[names[0], "a", names[1], "b", names[2], "c", names[3]], engine="c")
    return pd.read_table(name + ".dat", sep="::", header=None, names=names, engine="python", encoding="latin-1")


@once
def ML(name):
    names = {"users": ["user_id", "gender", "age", "occupation", "zip"],
             "ratings": ["user_id", "movie_id", "rating", "timestamp"], "movies": ["movie_id", "title", "genres"]}[name]
    return _table(name, names)


def cp(d):
    return d.copy()


@once
def movies_year():
    m = ML("movies").copy()
    m["year"] = m.title.str[-5:-1].astype("int64")
    return m


@once
def DATA():
    return ML("ratings").merge(ML("movies"), on="movie_id").merge(ML("users"), on="user_id")


@once
def DATA22():
    return ML("ratings").merge(movies_year(), on="movie_id")


@once
def ACTIVE():
    n = DATA().groupby("title").size()
    return n.index[n >= 250]


@once
def GENDER_ALL():
    return DATA().pivot_table(index="title", columns="gender", values="rating", aggfunc="mean")


@once
def GENDER():
    return GENDER_ALL().loc[ACTIVE()]


_rt = pd.read_table


def read_table(path, *a, **k):
    """The professor's MovieLens links work here: they return the copy already loaded."""
    for n in ("users", "ratings", "movies"):
        if isinstance(path, str) and path.endswith("5206" + n):
            d = cp(ML(n))
            if k.get("names") is not None and len(k["names"]) == d.shape[1]:
                d.columns = list(k["names"])
            return d
    return _rt(path, *a, **k)


pd.read_table = read_table


@once
def META():
    with open("nytimes_metadata_example.json", encoding="utf-8") as f:
        return json.load(f)


def step_two(article):
    record = {k: article[k] for k in ["web_url", "section_name"]}
    record["main_headline"] = article["headline"]["main"]
    rows = []
    for person in article["byline"]["person"]:
        r = record.copy()
        r.update({k: person[k] for k in ["firstname", "lastname"]})
        rows.append(r)
    return rows


def AUTHORS():
    return pd.DataFrame([r for a in META() for r in step_two(a)])


def FOOD():
    return pd.read_json(io.StringIO('[{"id": 1, "name": "apple", "portions": [{"grams": 182}, {"grams": 5}]}, {"id": 2, "name": "tea", "portions": [{"grams": 240}]}]'))


def WX():
    return pd.DataFrame({"city": ["NYC", "NYC", "LA", "LA", "NYC", "LA"], "day": ["Mon", "Tue", "Mon", "Tue", "Wed", "Wed"],
                         "temp": [41, 45, 66, 70, 39, 68]})


def MTCARS():
    d = C._read_csv("mtcars.csv", index_col=0)
    d.index.name = "rownames"
    return d


def stats_ns():
    import scipy, scipy.stats
    return {"scipy": scipy}


def sm_ns():
    import statsmodels.api as sm
    import statsmodels.formula.api as smf
    from statsmodels.tsa.ar_model import AutoReg
    if not hasattr(sm.datasets, "_local"):
        real = sm.datasets.get_rdataset
        class Local:
            data = property(lambda self: MTCARS())
        sm.datasets.get_rdataset = lambda name, *a, **k: Local() if name == "mtcars" else real(name, *a, **k)
        sm.datasets._local = True
    return dict(stats_ns(), sm=sm, smf=smf, AutoReg=AutoReg, mtcars=MTCARS())


# ---------------------------------------------------------------- reading a student's results
def shown(r):
    """Everything the code displayed, plus the symbols it made (not ones typed in as a plain number)."""
    typed = {t.id for st in r.tree.body if isinstance(st, ast.Assign) and isinstance(st.value, ast.Constant)
             for t in st.targets if isinstance(t, ast.Name)}
    out = list(r.seen) + [v for k, v in r.vars.items() if k not in typed]
    flat = []
    for v in out:
        flat.append(v)
        if type(v) in (tuple, list) and len(v) <= 12:
            flat.extend(v)
    return flat


def flat_nums(v, depth=0):
    if isnum(v):
        return [float(v)]
    if isinstance(v, str):
        return nums(v) if depth == 0 else []
    if isinstance(v, (pd.Series, pd.Index, np.ndarray)):
        return [float(x) for x in np.asarray(v).ravel() if isnum(x)] if v.size <= 80 else []
    if isinstance(v, pd.DataFrame):
        return [float(x) for x in v.to_numpy().ravel() if isnum(x)] if v.size <= 300 else []
    if type(v).__name__ in ("Summary", "Summary2"):
        return nums(str(v))
    out = []
    for a in ("statistic", "pvalue", "df"):
        if hasattr(v, a) and type(v).__name__.endswith("Result"):
            out += flat_nums(getattr(v, a), 1)
    if isinstance(v, (list, tuple, set)) and len(v) <= 200 and depth < 3:
        for x in v:
            out += flat_nums(x, depth + 1)
    if isinstance(v, dict) and len(v) <= 200 and depth < 3:
        for x in v.values():
            out += flat_nums(x, depth + 1)
    return out


def scalars(r):
    return [x for v in shown(r) for x in flat_nums(v)]


def want_nums(r, specs):
    """specs: (value, label, tolerance, {wrong value: message}). Signs matter."""
    got, I = scalars(r), []
    for val, label, tol, wrong in specs:
        if any(abs(g - val) <= tol for g in got):
            I.append(OK(f"{label}: {val:.4g}."))
            continue
        hit = [m for w, m in wrong.items() if any(abs(g - w) <= min(tol, 0.002) for g in got)]
        I.append(NO(f"{label}: " + (hit[0] if hit else "missing, or not the right number yet.")))
    return I


def lab(x):
    if isinstance(x, (float, np.floating)) and float(x).is_integer():
        x = int(x)
    return str(x)


def parts(x):
    return [lab(a) for a in x] if isinstance(x, tuple) else [lab(x)]


def strip_common(d):
    """Drop labels every key shares (like a column called 'tip')."""
    if len(d) > 1:
        common = frozenset.intersection(*d)
        if common and all(k - common for k in d):
            d = {k - common: v for k, v in d.items()}
    return d


def tables(v, keys=()):
    """A Series or DataFrame as {set of labels: number}, once per column and once with the column labels included,
    so groupby, pivot_table, crosstab and unstack versions of the same answer all look alike."""
    out = []
    if isinstance(v, pd.Series) and len(v) <= 5000:
        out.append({frozenset(parts(i)): x for i, x in v.items()})
    elif isinstance(v, dict) and all(isnum(x) for x in v.values()):
        out.append({frozenset(parts(i)): x for i, x in v.items()})
    elif isinstance(v, pd.DataFrame) and v.size <= 20000:
        ks = [k for k in keys if k in v.columns]
        if ks:
            v = v.set_index(ks)
        for j, c in enumerate(v.columns):
            col = v.iloc[:, j]
            out.append({frozenset(parts(i)): x for i, x in col.items()})
        for j, c in enumerate(v.T.columns) if len(v) <= 12 else []:
            out.append({frozenset(parts(i)): x for i, x in zip(v.columns, v.iloc[j])})
        out.append({frozenset(parts(i) + parts(c)): v.iloc[a, b] for a, i in enumerate(v.index) for b, c in enumerate(v.columns)} if v.size <= 600 else {})
    return [strip_common(d) for d in out if d]


def miss(x):
    return x is None or x is pd.NaT or (isinstance(x, (float, np.floating)) and np.isnan(x))


def table_of(s):
    """Expected answer from a pandas result, empty cells left out."""
    if isinstance(s, pd.DataFrame):
        s = s.stack()
    return {frozenset(parts(i)): x for i, x in s.items() if not miss(x)}


def has_table(r, exp, keys=(), tol=0.0051, extra=False):
    """extra=True: more rows than asked for are fine."""
    for v in shown(r):
        for d in tables(v, keys):
            d = {k: x for k, x in d.items() if not miss(x)}
            if all(k in d and isnum(d[k]) and abs(float(d[k]) - float(x)) <= tol for k, x in exp.items()) and \
                    (extra or len(d) == len(exp)):
                return True
    return False


def labels(v, col=None):
    if isinstance(v, pd.DataFrame):
        return [lab(x) for x in (v[col] if col in v.columns else v.index)] if len(v) <= 20000 else []
    if isinstance(v, pd.Series):
        return [lab(x) for x in (v if v.name == col and col else v.index)] if len(v) <= 20000 else []
    if isinstance(v, (pd.Index, np.ndarray, list, tuple)) and len(v) <= 20000:
        return [lab(x) for x in v]
    return []


def top_list(r, want, col, what, alts):
    """Ranking questions: the right labels, in order, and only that many."""
    want, n = [lab(x) for x in want], len(want)
    L = [labels(v, col) for v in shown(r)]
    if any(l == want for l in L):
        return OK(f"The right {what}, in order.")
    if any(len(l) == n and sorted(l) == sorted(want) for l in L):
        return NO(f"The right {what}, but in the wrong order. Sort from highest to lowest.")
    if any(l[:n] == want for l in L):
        return NO(f"The ranking is right. Now show only the top {n} with `.head({n})`.")
    for msg, alt in alts:
        if any(l[:n] == [lab(x) for x in alt] for l in L):
            return NO(msg)
    return NO(f"Those aren't the right {what} yet.")


def frames(r):
    return [v for v in shown(r) if isinstance(v, pd.DataFrame)]


def text(r, *pats):
    return all(re.search(p, r.code) for p in pats)


def shows(r, n):
    """The number n was displayed, alone or as the rows of a shape."""
    return any(near(x, n, 0) for x in scalars(r))


# ================================================================ Quiz 21
@grader("quiz-21-q02", lambda: {"wx": WX()})
def _(r):
    exp = {"Mon": (66, 41), "Tue": (70, 45), "Wed": (68, 39)}
    best = None
    for d in frames(r):
        if {"LA", "NYC"} <= set(d.columns) and len(d) == 3:
            days = d["day"] if "day" in d.columns else d.index
            good = all(exp.get(str(k)) == (a, b) for k, a, b in zip(days, d["LA"], d["NYC"]))
            best = max(best or (False, False), (good, "day" in d.columns))
        elif {"Mon", "Tue", "Wed"} <= set(d.columns):
            best = best or "flip"
    if best == "flip":
        return [NO("It's turned around: you have one column per day. The question wants one column per city, so `city` goes in `columns=`.")]
    if best is None:
        return [NO("No table yet with one row per day and columns LA and NYC. Use `pivot`, and either show it or save it.")]
    I = [OK("One row per day, one column per city.") if best[0] else NO("The shape is right but the temperatures aren't. Check `values=`.")]
    I.append(OK("`day` is a regular column again.") if best[1] else NO("`day` is still the row label. Turn it back into a column with `.reset_index()`, and save the result."))
    if best[1] and any("index" in d.columns for d in frames(r)):
        I.append(TIP("There's an extra `index` column, which means `reset_index()` ran twice."))
    return I


@grader("quiz-21-q03", lambda: {"wide": WX().pivot(index="day", columns="city", values="temp").reset_index()})
def _(r):
    want = {(a, b, c) for a, b, c in WX()[["day", "city", "temp"]].itertuples(index=False)}
    I, six = [], [d for d in frames(r) if len(d) == 6 and d.shape[1] == 3]
    good = [d for d in six if set(d.columns) == {"day", "city", "temp"}]
    if good and any({tuple(x) for x in d[["day", "city", "temp"]].itertuples(index=False)} == want for d in good):
        I.append(OK("Long again, with columns `day`, `city` and `temp`."))
    elif six:
        cols = [str(c) for c in six[0].columns]
        I.append(NO(f"The shape is right but the columns are called {', '.join(cols)}. Name them with `var_name=` and `value_name=`."))
    elif any(len(d) == 9 for d in frames(r)):
        I.append(NO("You have 9 rows because `day` got stacked too. Keep it in place with `id_vars=\"day\"`."))
    else:
        I.append(NO("No long table with 6 rows yet. `melt` is the function that undoes `pivot`."))
    I.append(OK("Reports 6 rows.") if shows(r, 6) else NO("The question also asks how many rows there are. Show it with `len()` or `.shape`."))
    return I


@grader("quiz-21-q04", lambda: {"wx": WX()}, allow=("ValueError",))
def _(r):
    seven = [d for d in frames(r) + [r.ns.get("wx")] if isinstance(d, pd.DataFrame) and len(d) == 7 and "temp" in d.columns]
    I = []
    if any(((d.city == "NYC") & (d.day == "Mon") & (d.temp == 43)).any() for d in seven if {"city", "day"} <= set(d.columns)):
        I.append(OK("The second NYC Monday reading (43) is added."))
    else:
        I.append(NO("First add a row with NYC, Mon, 43, for example with `pd.concat([wx, ...])`, and save the result."))
    if "ValueError" in r.allowed:
        I.append(OK("`pivot` fails with \"duplicate entries\", as it should: two readings compete for the same box."))
    elif not re.search(r"\.pivot\(|pd\.pivot\(", r.code):
        I.append(NO("Also try plain `pivot` on the new data, to see what goes wrong. The error is expected here."))
    if not r.calls("pivot_table"):
        return I + [NO("Now fix it with `pivot_table`.")]
    vals = [float(d.loc["Mon", "NYC"]) for d in frames(r) if "Mon" in d.index and "NYC" in d.columns and len(d) == 3]
    if 42.0 in vals:
        I.append(OK("`pivot_table` averages 41 and 43 to get 42."))
    elif vals and vals[0] in (41.0, 43.0):
        I.append(OK(f"`pivot_table` works; your `aggfunc` keeps {vals[0]:.0f}."))
    elif 84.0 in vals:
        I.append(NO("You added the two temperatures (84). Use the mean."))
    elif 2.0 in vals:
        I.append(NO("You counted the readings. Use the mean."))
    else:
        I.append(NO("The `pivot_table` should have days in the rows and cities in the columns, with 42 for NYC on Monday."))
    return I


T = C.tips


@grader("quiz-21-q05")
def _(r):
    t = T().groupby("day")
    if has_table(r, table_of(t.tip.mean()), ["day"]):
        return [OK("The average tip for each of the four days.")]
    if has_table(r, table_of(t.total_bill.mean()), ["day"]):
        return [NO("That's the average bill. Pick the `tip` column.")]
    if has_table(r, table_of(t.tip.sum()), ["day"]):
        return [NO("Those are totals. \"Average\" means `.mean()`.")]
    if any(near(x, T().tip.mean()) for x in scalars(r)) and not r.calls("groupby"):
        return [NO("That's one average for all days together. \"On each day\" means `groupby(\"day\")`.")]
    return [NO("It should give four averages, one per day. Pattern: `data.groupby(\"GROUP\")[\"COLUMN\"].mean()`.")]


@grader("quiz-21-q06")
def _(r):
    g, K, I = T().groupby(["time", "smoker"]), ["time", "smoker"], []
    for name, s, hint in (("number of bills", g.size(), "use `size` or `count`"), ("mean tip", g.tip.mean(), "`mean` of `tip`"),
                          ("maximum bill", g.total_bill.max(), "`max` of `total_bill`")):
        I.append(OK(f"The {name} is right.") if has_table(r, table_of(s), K) else NO(f"The {name} for each time and smoker combination is missing ({hint})."))
    if not any(i[0] for i in I) and not text(r, r"smoker", r"time"):
        I.insert(0, NO("\"Each combination of\" two columns means grouping by a list: `groupby([\"time\", \"smoker\"])`."))
    return I


def day_time():
    return T().pivot_table(index="day", columns="time", values="tip", aggfunc="mean")


@grader("quiz-21-q08")
def _(r):
    full = T().pivot_table(index="day", columns="time", values="tip", aggfunc="mean", margins=True)
    nm = re.search(r"margins_name\s*=\s*['\"]([^'\"]+)", r.code)
    if nm:
        full = full.rename(index={"All": nm[1]}, columns={"All": nm[1]})
    a, b = has_table(r, table_of(full), ["day"]), has_table(r, table_of(day_time()), ["day"])
    if not (a or b):
        if has_table(r, table_of(T().pivot_table(index="day", columns="time", values="total_bill", aggfunc="mean", margins=True)), ["day"]):
            return [NO("Those are mean bills. Use `values=\"tip\"`.")]
        return [NO("No table of mean tips by day and time yet. Use `pivot_table` with `index=`, `columns=`, `values=` and `aggfunc=`.")]
    I = [OK("The mean tips are right."), OK("Includes the overall means.") if a else NO("Add the overall means: `pivot_table` has a `margins=` option.")]
    if not any("Fri" in labels(d, "day") and "Dinner" in map(str, d.columns) for d in frames(r)):
        I.append(NO("It's turned around. Put `day` in the rows (`index=`) and `time` in the columns (`columns=`)."))
    return I


@grader("quiz-21-q09")
def _(r):
    t = T()
    if has_table(r, table_of(pd.crosstab(t.day, t["size"])), ["day"]):
        return [OK("The right counts, with 0 in the empty cells.")]
    n = t.groupby(["day", "size"]).tip.count()
    if has_table(r, table_of(n), ["day", "size"]):
        return [OK("The counts are right."), NO("The empty combinations should show 0. `pivot_table` and `unstack` both have `fill_value=`.")]
    if any(isinstance(d, pd.DataFrame) and "Fri" in labels(d, "day") for d in frames(r)):
        return [NO("The table is there but the numbers aren't counts. Use `aggfunc=\"count\"`.")]
    return [NO("No table of counts yet: `day` in the rows, `size` in the columns, counting bills.")]


@grader("quiz-21-q10")
def _(r):
    I = [OK("Uses `groupby`.") if r.calls("groupby") else NO("The question asks you to start with `groupby([\"day\", \"time\"])`.")]
    exp = table_of(day_time())
    wide = [d for d in frames(r) if {"Dinner", "Lunch"} <= {p for c in d.columns for p in parts(c)}]
    if wide and has_table(r, exp, ["day"]):
        I.append(OK("`time` is in the columns, with the right means."))
    elif any({"Fri", "Sat"} <= {p for c in d.columns for p in parts(c)} for d in frames(r)):
        I.append(NO("You turned `day` into columns. Name the level: `.unstack(\"time\")`."))
    elif has_table(r, exp, ["day", "time"]):
        I.append(NO("The means are right, but `time` is still in the rows. Use `.unstack()`."))
    else:
        I.append(NO("The mean tip for each day and time isn't there yet."))
    return I


@grader("quiz-21-q11")
def _(r):
    f, I = get_fn(r, "top")
    if f is None:
        return I
    d = pd.DataFrame({"tip": [1.0, 9.0, 4.0, 7.0], "x": [5, 1, 8, 2]})
    v, e, _ = call(f, d.copy())
    if e:
        return [NO(f"`top(df)` stops with {type(e).__name__}: {str(e)[:80]}. Give `n` and `column` the default values from the question.")]
    if v is None:
        return [NO("`top` gives back nothing. Add a `return`.")]
    if not isinstance(v, pd.DataFrame):
        return [NO(f"`top` should return whole rows of `df`, not a {type(v).__name__}. Don't pick out one column.")]
    if list(v.tip) == [1.0, 4.0]:
        return [NO("`top` returns the smallest values. Sort with `ascending=False`.")]
    if len(v) != 2:
        return [NO(f"`top(df)` returned {len(v)} rows. The default is `n=2`.")]
    if sorted(v.tip) != [7.0, 9.0]:
        return [NO("`top(df)` should return the 2 rows with the largest `tip`.")]
    I.append(OK("`top(df)` returns the 2 rows with the largest tips."))
    v, e, _ = call(f, d.copy(), n=1, column="x")
    I.append(OK("`n` and `column` can be changed.") if not e and isinstance(v, pd.DataFrame) and list(v.x) == [8] else
             NO("`top(df, n=1, column=\"x\")` doesn't work. Use `n` and `column` inside the function, not a fixed number or \"tip\"."))
    used = any({9.0, 10.0} <= set(flat_nums(x)) for x in shown(r) if not callable(x))
    I.append(OK("Used by smoker: the biggest tips are 10 (smokers) and 9 (non-smokers).") if used else
             NO("Now use it for each group: `tips.groupby(\"smoker\")[[...]].apply(top, n=1)`."))
    return I


def ml3():
    return {"users": cp(ML("users")), "ratings": ML("ratings").copy(deep=False), "movies": cp(ML("movies"))}


@grader("quiz-21-q12", ml3)
def _(r):
    return [OK(f"{n}: {k:,}.") if shows(r, k) else NO(f"The number of {n} is missing. `.shape` or `len()` gives it.")
            for n, k in (("users", 6040), ("ratings", 1000209), ("movies", 3883))]


@grader("quiz-21-q13", ml3)
def _(r):
    d = r.vars.get("data")
    if not isinstance(d, pd.DataFrame):
        return [NO("Save the combined table as `data`.")]
    if len(d) != 1000209:
        return [NO(f"`data` has {len(d):,} rows but should have 1,000,209, one per rating. Start from `ratings` and merge the others onto it.")]
    I, need = [], {"title", "genres", "gender", "age", "rating"}
    gone = need - set(d.columns)
    if gone:
        return [NO(f"`data` is missing {', '.join(sorted(gone))}. Merge both `movies` and `users` onto `ratings`.")]
    I.append(OK("One row per rating, with movie and user information."))
    show = shows(r, 1000209) or any(isinstance(v, (bool, np.bool_)) and v for v in shown(r)) or r.has(ast.Assert)
    I.append(OK("Checked that no ratings were lost.") if show else NO("Also check that nothing was lost: compare `len(data)` with `len(ratings)`."))
    return I


@grader("quiz-21-q14", ml3)
def _(r):
    I = [OK("Uses `validate=`.") if "validate" in r.code else NO("Add `validate=\"many_to_one\"`: many ratings, one movie each."),
         OK("Uses `indicator=True`.") if "indicator" in r.code else NO("Add `indicator=True`, which makes a `_merge` column saying where each row came from.")]
    if any(re.search(r"validate\s*=\s*['\"](many_to_many|m:m)", l) for l in r.code.split("\n")):
        I.append(NO("`many_to_many` checks nothing. Each rating should match exactly one movie."))
    if shows(r, 177):
        I.append(OK("177 movies have no ratings."))
    elif not re.search(r"how\s*=\s*['\"](outer|right|left)", r.code):
        I.append(NO("The default merge drops movies nobody rated. Keep them with `how=\"outer\"`, then count the values of `_merge`."))
    else:
        I.append(NO("Now count the movies nobody rated: `_merge` has a label for rows found only on the movies side."))
    return I


def data_ns():
    return dict(ml3(), data=DATA().copy(deep=False))


@grader("quiz-21-q15", data_ns)
def _(r):
    if has_table(r, table_of(DATA().groupby("gender").rating.mean()), ["gender"], tol=0.0051):
        return [OK("Women 3.62, men 3.57.")]
    got = scalars(r)
    if any(near(x, 3.6204) for x in got) and any(near(x, 3.5689) for x in got):
        return [OK("Women 3.62, men 3.57.")]
    return [NO("It should give two means, one for F and one for M: group `data` by `gender` and average `rating`.")]


@grader("quiz-21-q16", data_ns)
def _(r):
    n = DATA().groupby("title").size()
    k = {"ok": int((n >= 250).sum()), "gt": int((n > 250).sum())}
    I = []
    if k["ok"] not in [int(x) for x in scalars(r)]:
        if k["gt"] in [int(x) for x in scalars(r)] or any(hasattr(v, "__len__") and len(v) == k["gt"] for v in shown(r)):
            return [NO(f"You got {k['gt']:,}, which leaves out movies with exactly 250. \"At least\" means `>=`.")]
        I.append(NO("How many are there? Count the ratings per `title`, keep those with 250 or more, then show how many are left."))
    else:
        I.append(OK(f"{k['ok']:,} movies."))
    names = any(isinstance(v, (pd.Index, pd.Series, pd.DataFrame, list, np.ndarray)) and len(v) == k["ok"] and
                not (isinstance(v, pd.Series) and v.dtype == bool) for v in shown(r))
    I.append(OK("The movies themselves are kept.") if names else NO("Also keep which movies they are, for example `counts.index[counts >= 250]`. You need them in the next question."))
    return I


@grader("quiz-21-q17", lambda: dict(data_ns(), active=ACTIVE()))
def _(r):
    g, a = GENDER(), GENDER_ALL()
    S = lambda d, c, up=False: list(d.sort_values(c, ascending=up).head(5).index)
    return [top_list(r, S(g, "F"), "title", "five movies", [
        ("You skipped the 250-rating rule, so movies with one or two ratings win. Keep only the titles in `active` with `.loc`.", S(a, "F")),
        ("That's the ranking for men. Sort by the `F` column.", S(g, "M")),
        ("Those are the lowest rated. Sort with `ascending=False`.", S(g, "F", True)),
        ("That's the ranking for everyone together. Split by gender first.", list(DATA().groupby("title").rating.mean().loc[ACTIVE()].sort_values(ascending=False).head(5).index))])]


@grader("quiz-21-q18", lambda: dict(data_ns(), active=ACTIVE(), mean_by_gender=GENDER().copy()))
def _(r):
    d = GENDER().M - GENDER().F
    L = lambda s: list(s.head(3).index)
    return [top_list(r, L(d.sort_values(ascending=False)), "title", "three movies", [
        ("Those are the ones women rate higher. Use men minus women, and sort from largest to smallest.", L(d.sort_values())),
        ("You used the size of the gap in either direction. Keep the sign: men minus women.", L(d.abs().sort_values(ascending=False))),
        ("That's what men rate highest overall. \"Relative to women\" means the difference, M minus F.", L(GENDER().M.sort_values(ascending=False)))])]


@grader("quiz-21-q19", data_ns)
def _(r):
    g = DATA().groupby("age").rating
    return [OK("The mean rating in each age group.") if has_table(r, table_of(g.mean()), ["age"]) else NO("The mean `rating` for each of the 7 age groups is missing."),
            OK("How many ratings each is based on.") if has_table(r, table_of(g.size()), ["age"]) else NO("Also show how many ratings each mean is based on. `.agg([\"mean\", \"size\"])` gives both at once.")]


@grader("quiz-21-q20", data_ns)
def _(r):
    c = DATA().genres.value_counts()
    return [top_list(r, c.head(5).index, "genres", "five genre combinations", [
        ("You counted movies, not ratings. Use `data`, which has one row per rating.", ML("movies").genres.value_counts().head(5).index),
        ("Those have the fewest ratings. Sort from most to least.", c.sort_values().head(5).index)])]


# ================================================================ Quiz 22
Y = movies_year


@grader("quiz-22-q02", lambda: {"movies": cp(ML("movies"))})
def _(r):
    m = r.ns.get("movies")
    if not isinstance(m, pd.DataFrame) or "year" not in m.columns:
        return [NO("Save the result as a new column: `movies[\"year\"] = ...`.")]
    y, I = m["year"], []
    I.append(OK("Uses a `lambda`.") if r.has(ast.Lambda) else NO("The question asks for a `lambda` function inside `.apply()`."))
    if pd.api.types.is_integer_dtype(y):
        I.append(OK("`year` is the release year, as an integer.") if (y.to_numpy() == Y().year.to_numpy()).all() else NO("`year` is an integer but not the right year for every movie."))
    elif pd.api.types.is_float_dtype(y):
        I.append(NO("`year` is a decimal number. Convert it with `.astype(int)`."))
    elif str(y.iloc[0]) == "(1995)":
        I.append(NO("You have the last six characters, like `(1995)`. Now remove the parentheses and convert with `.astype(int)`, and save it back to the column."))
    elif str(y.iloc[0]) == "1995":
        I.append(NO("The years are right but still text. Finish with `.astype(int)`."))
    else:
        I.append(NO(f"The first value is `{str(y.iloc[0])[:20]}`; it should be 1995."))
    return I


@grader("quiz-22-q03", lambda: {"movies": cp(Y())})
def _(r):
    I = [OK("Uses `.str.extract`.") if r.calls("extract") else NO("Use `.str.extract()` on `title`, with a pattern for four digits in parentheses.")]
    if any(isinstance(v, (bool, np.bool_)) and v for v in shown(r)):
        I.append(OK("It agrees with `year` for every movie."))
    elif any(isinstance(v, pd.Series) and v.dtype == bool for v in shown(r)):
        bad = [v for v in shown(r) if isinstance(v, pd.Series) and v.dtype == bool][0]
        I.append(NO("You compared each movie separately. Add `.all()` to get one True or False." if bad.all() else
                    "They don't agree for every movie. If everything is False, you may be comparing text with numbers: use `.astype(int)`."))
    elif any(isinstance(v, (bool, np.bool_)) for v in shown(r)):
        I.append(NO("The check gives False. Either the extracted years are still text (use `.astype(int)`), or the pattern picks up numbers elsewhere in the title (end it with `$`)."))
    else:
        I.append(NO("Now check it against `movies.year`: compare with `==` and finish with `.all()`."))
    return I


@grader("quiz-22-q04", lambda: {"movies": cp(Y())})
def _(r):
    d, m = Y().year // 10 * 10, r.ns.get("movies")
    if not isinstance(m, pd.DataFrame) or "decade" not in m.columns:
        return [NO("Save it as a new column called `decade` in `movies`.")]
    if list(m.decade) != list(d):
        v = m.decade.iloc[0]
        return [NO(f"The first movie (1995) has decade {v}; it should be 1990. " + ("`//` drops the last digit; multiply by 10 to put a 0 back." if v == 199 else
                   "`/` keeps the decimals. Use `//`, then multiply by 10." if near(v, 1995, .6) or near(v, 199.5) else "Use `// 10 * 10`."))]
    I = [OK("`decade` is right.")]
    n = d.value_counts()
    I.append(OK("Counts the movies in each decade.") if has_table(r, table_of(n), ["decade"], tol=0) else NO("Now count the movies in each decade, for example with `value_counts()`."))
    return I


@grader("quiz-22-q05", lambda: {"ratings": ML("ratings").copy(deep=False), "movies": cp(Y())})
def _(r):
    s = DATA22().groupby("year").rating.mean().sort_values()
    I = [OK("The mean rating for each release year.") if has_table(r, table_of(s), ["year"], tol=0.0006) else
         NO("The mean rating for each of the 81 years isn't there yet. Merge `ratings` with `movies`, then group by `year`.")]
    L = [set(labels(v, "year")) for v in shown(r) if len(labels(v, "year")) == 3]
    for w, t, h in (("highest", s.tail(3), "tail(3)"), ("lowest", s.head(3), "head(3)")):
        I.append(OK(f"The three {w}: {', '.join(map(str, sorted(t.index)))}.") if {lab(i) for i in t.index} in L else
                 NO(f"The three {w} years aren't shown on their own. Sort the means, then use `.{h}`."))
    return I


def data22():
    return {"ratings": ML("ratings").copy(deep=False), "movies": cp(Y()), "data": DATA22().copy(deep=False)}


@grader("quiz-22-q06", data22)
def _(r):
    g, ys = DATA22().groupby("year"), [1919, 1922, 1950, 1999]
    a, b = table_of(g.size().loc[ys]), table_of(g.movie_id.nunique().loc[ys])
    I = [OK("The number of ratings in each year.") if has_table(r, a, ["year"], 0, True) else NO("The number of ratings for those years is missing (`size`)."),
         OK("The number of different movies in each year.") if has_table(r, b, ["year"], 0, True) else
         NO("The number of movies is missing. Each movie appears once per rating, so count different ones with `nunique`.")]
    if I[0][0] and I[1][0] and not has_table(r, a, ["year"], 0):
        I.append(TIP("To show only those four years, use `.loc[[1919, 1922, 1950, 1999]]`."))
    return I


def plot_hook(step):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    if step == "start":
        plt.close("all")
        return ""
    if not plt.get_fignums():
        return ""
    import base64
    buf = io.BytesIO()
    plt.gcf().savefig(buf, format="png", dpi=80, bbox_inches="tight")
    return base64.b64encode(buf.getvalue()).decode()


C.PLOT["quiz-22-q07"] = plot_hook


@grader("quiz-22-q07", lambda: dict(data22(), by_year=DATA22().groupby("year").rating.mean()))
def _(r):
    import matplotlib.pyplot as plt
    figs = [plt.figure(i) for i in plt.get_fignums()]
    axes = [a for f in figs for a in f.axes]
    if not axes:
        return [NO("No plot was drawn. Turn `by_year` into a DataFrame with `.reset_index()`, then use `.plot.scatter(x=..., y=...)`.")]
    s = DATA22().groupby("year").rating.mean()
    pts = [np.asarray(c.get_offsets()) for a in axes for c in a.collections if len(getattr(c, "get_offsets", lambda: [])())]
    if not pts:
        return [NO("That's a line or another kind of plot. The question asks for a scatterplot: `.plot.scatter(...)`.")]
    good = lambda p: len(p) == len(s) and np.allclose(p[np.argsort(p[:, 0])], np.column_stack([s.index, s.values]), atol=0.006)
    if any(good(p) for p in pts):
        I = [OK("A scatterplot with one point per year.")]
        if not any(a.get_xlabel() for a in axes):
            I.append(TIP("Label the axes so a reader knows what they show."))
        return I
    if any(len(p) == len(s) and good(p[:, ::-1]) for p in pts):
        return [NO("The axes are swapped. \"Rating against year\" puts the rating on y and the year on x.")]
    return [NO(f"It should have one point per release year ({len(s)} points), with the mean rating on the y axis.")]


def meta_ns():
    return {"json": json, "meta": copy.deepcopy(META())}


@grader("quiz-22-q09", meta_ns)
def _(r):
    keys = list(META()[0])
    allv = shown(r)
    return [OK("`meta` is a list.") if any(v is list for v in allv) or re.search(r"\blist\b", r.out) else NO("What type is `meta`? Use `type()`."),
            OK("It holds 4 articles.") if shows(r, 4) else NO("How many articles? Use `len()`."),
            OK("Shows the fields of an article.") if all(k in r.out for k in keys) else
            NO("The fields are missing. Take one article, `meta[0]`, and ask for its `.keys()`.")]


@grader("quiz-22-q10", meta_ns)
def _(r):
    a = META()[1]
    names = [p["firstname"] for p in a["byline"]["person"]]
    txt = r.out + " ".join(str(v)[:400] for v in shown(r))
    I = [OK("The main headline is right.") if a["headline"]["main"] in txt else
         NO("The headline is missing. `headline` is a dict inside the article, so go in twice: `[\"headline\"][\"main\"]`.") if META()[2]["headline"]["main"] not in txt else
         NO("That's the third article. Python counts from 0, so the second one is `meta[1]`.")]
    I.append(OK("The authors are Mary, Ana and Wei.") if all(re.search(rf"\b{n}\b", txt) for n in names) else
             NO("The authors' first names are missing. `[\"byline\"][\"person\"]` is a list with one dict per author, so loop over it."))
    return I


@grader("quiz-22-q11", meta_ns)
def _(r):
    want = [len(a["byline"]["person"]) for a in META()]
    ints = [int(v) for v in r.seen if isnum(v)]
    lists = [[int(x) for x in v] for v in shown(r) if isinstance(v, (list, tuple, pd.Series, np.ndarray)) and len(v) == 4 and all(isnum(x) for x in v)]
    lists += [[int(x) for x in v.values()] for v in shown(r) if isinstance(v, dict) and all(isnum(x) for x in v.values())]
    ok = want in lists or any(ints[i:i + 4] == want for i in range(len(ints)))
    I = [OK("1, 3, 1 and 0 authors.") if ok else NO("The number of authors in each article should be 1, 3, 1, 0. Take the `len()` of `[\"byline\"][\"person\"]` for each article.")]
    none = META()[3]
    I.append(OK("The wire story has no author.") if none["headline"]["main"] in r.out or none["web_url"] in r.out else
             NO("Also show which article has none, for example its main headline."))
    return I


@grader("quiz-22-q12", meta_ns)
def _(r):
    got = re.findall(r"\b(dict|list|int|str|float|NoneType)\b", r.out)
    if got == ["dict", "list", "int", "str"] or (len(got) == 4 and sorted(got) == ["dict", "int", "list", "str"]):
        return [OK("headline is a dict, keywords a list, word_count an int, pub_date a str.")]
    return [NO(f"Show the `type()` of all four fields of `meta[0]`; you have {len(got)} so far." if len(got) < 4 else "Show just the types of those four fields of `meta[0]`.")]


@grader("quiz-22-q13", meta_ns)
def _(r):
    f, I = get_fn(r, "step_two")
    if f is None:
        return I
    want = step_two(META()[1])
    v, e, _ = call(f, copy.deepcopy(META()[1]))
    if e:
        return [NO(f"`step_two(meta[1])` stops with {type(e).__name__}: {str(e)[:80]}. {explain(e, r.code, r.ns)}")]
    if v is None:
        return [NO("`step_two` gives back nothing. Add a `return` at the end.")]
    if isinstance(v, dict):
        return [NO("It returns one dict. It should return a list with one dict per author.")]
    if isinstance(v, list) and len(v) == 1:
        return [NO("Only one author comes back. If `return` is inside the loop, move it out so it runs after the loop.")]
    if not isinstance(v, list) or len(v) != 3 or not all(isinstance(x, dict) for x in v):
        return [NO("For the second article it should return a list of 3 dicts, one per author.")]
    if len({x.get("firstname") for x in v}) == 1:
        return [NO("All three rows have the same author. Each row needs its own dict: use `.copy()` inside the loop.")]
    gone = [k for k in want[0] if k not in v[0]]
    if gone:
        return [NO(f"The dicts are missing {', '.join(f'`{k}`' for k in gone)}. Use exactly those names.")]
    if any(a[k] != b.get(k) for a, b in zip(want, v) for k in a):
        bad = next(k for a, b in zip(want, v) for k in a if a[k] != b.get(k))
        return [NO(f"`{bad}` has the wrong value" + (". You need only the main headline: `article[\"headline\"][\"main\"]`." if bad == "main_headline" else "."))]
    I.append(OK("One dict per author, with the right five fields."))
    v, e, _ = call(f, copy.deepcopy(META()[0]))
    if e or v is None or len(v) != 1 or v[0].get("firstname") != "Bob":
        I.append(NO("It only works for the second article. Use `article` inside the function, not `meta[1]`."))
    used = any(isinstance(n, ast.Call) and getattr(n.func, "id", "") == "step_two" for n in ast.walk(r.tree))
    I.append(OK("Used on an article.") if used else NO("Now use it: `step_two(meta[1])`."))
    return I


@grader("quiz-22-q15", lambda: dict(meta_ns(), step_two=step_two))
def _(r):
    a = r.vars.get("authors")
    if not isinstance(a, pd.DataFrame):
        return [NO("Save the result as a DataFrame called `authors`, using `pd.DataFrame(...)`.")]
    if len(a) == 4 or "firstname" not in a.columns:
        return [NO("You have one row per article. `append` adds each article's whole list as one item; `extend` adds its rows.")]
    if len(a) != 5:
        return [NO(f"`authors` has {len(a)} rows; it should have 5. Start the empty list before the loop.")]
    return [OK("`authors` has one row per author per article."),
            OK("Reports 5 rows.") if shows(r, 5) else NO("Also show how many rows there are.")]


def auth_ns():
    return dict(meta_ns(), authors=AUTHORS())


@grader("quiz-22-q16", auth_ns)
def _(r):
    return [OK("3 articles appear in `authors`.") if shows(r, 3) else
            NO("5 is the number of rows. One article can have several, so count different `web_url` values with `nunique()`." if shows(r, 5) else
               "How many different articles are in `authors`? Count different `web_url` values."),
            OK("`meta` has 4.") if shows(r, 4) else NO("Also show how many articles `meta` has.")]


@grader("quiz-22-q17", auth_ns)
def _(r):
    K, a = ["firstname", "lastname"], AUTHORS()
    e1, e2 = table_of(a.groupby(K).size()), table_of(a[a.section_name != "Opinion"].groupby(K).size())
    I = [OK("Articles per author.") if has_table(r, e1, K, 0) else
         NO("Group by both `firstname` and `lastname`: two people can share a last name." if has_table(r, table_of(a.groupby("lastname").size()), K, 0) or has_table(r, table_of(a.groupby("firstname").size()), K, 0)
            else "The count for each author is missing. Group by `[\"firstname\", \"lastname\"]` and use `.size()`.")]
    I.append(OK("Again without the Opinion section.") if has_table(r, e2, K, 0) else NO("Then do it again with only the rows where `section_name != \"Opinion\"`. Bob Doe should drop out."))
    return I


@grader("quiz-22-q18", meta_ns, allow=("KeyError",))
def _(r):
    if not r.calls("json_normalize"):
        return [NO("Use `pd.json_normalize(...)`.")]
    good = [d for d in frames(r) if len(d) == 5 and {"firstname", "lastname"} <= set(d.columns)]
    if not good:
        return [NO("It should have 5 rows, one per author. `record_path=[\"byline\", \"person\"]` says where the authors are.")]
    I = [OK("One row per author.")]
    I.append(OK("Keeps `web_url` and `section_name`.") if any({"web_url", "section_name"} <= set(d.columns) for d in good) else NO("Keep `web_url` and `section_name` with `meta=[...]`."))
    I.append(OK("Tried to keep the headline" + (": the KeyError is what's supposed to happen." if r.allowed else ".")) if "headline" in r.code else
             NO("Then try to keep the main headline too, by adding `[\"headline\", \"main\"]` to `meta=`. An error is expected."))
    return I


@grader("quiz-22-q19", lambda: {"food": FOOD(), "StringIO": io.StringIO})
def _(r):
    f = r.ns.get("food")
    I = [OK("Uses a `lambda`.") if r.has(ast.Lambda) else NO("The question asks for a `lambda` function inside `.apply()`.")]
    v = list(f["portions"]) if isinstance(f, pd.DataFrame) and "portions" in f.columns else None
    if v == [182, 240]:
        I.append(OK("`portions` is now 182 and 240."))
    elif v and isinstance(v[0], dict):
        I.append(NO("You have the first portion, but it's still a dict. Go one step further: `[\"grams\"]`."))
    elif v and isinstance(v[0], list):
        I.append(NO("`food` hasn't changed. Save it back: `food[\"portions\"] = ...`." if v == list(FOOD().portions) else
                    "Each value is still a list. Take the first portion with `[0]`."))
    elif v == [5, 240]:
        I.append(NO("That's the last portion. The first one is `[0]`."))
    else:
        I.append(NO("The `portions` column should end up as 182 and 240."))
    return I


@grader("quiz-22-q20", lambda: {"food": FOOD(), "StringIO": io.StringIO})
def _(r):
    I = [OK("Uses `.explode()`.") if r.calls("explode") else NO("Use `.explode(\"portions\")`.")]
    good = any(len(d) == 3 and "portions" in d.columns and not any(isinstance(x, list) for x in d.portions) for d in frames(r))
    I.append(OK("Each portion has its own row.") if good else NO("The table should have 3 rows. `explode` gives back a new table, so show it or save it."))
    I.append(OK("Reports 3 rows.") if shows(r, 3) else NO("Also show how many rows there are, with `len()`."))
    return I


# ================================================================ Quiz 23
def uses(r, pat, msg):
    return [] if re.search(pat, r.code) else [NO(msg)]


@grader("quiz-23-q01", stats_ns)
def _(r):
    return uses(r, "bernoulli", "Use `scipy.stats.bernoulli`.") + want_nums(r, [
        (0.6, "P(not on base)", .0051, {0.4: "0.4 is the chance she does get on base. Use `k=0`."}), (0.4, "Mean", .0051, {}),
        (0.4899, "Standard deviation", .0051, {0.24: "0.24 is the variance. Use `.std()`."})])


@grader("quiz-23-q02", stats_ns)
def _(r):
    import scipy.stats as st
    I = uses(r, r"random_state\s*=\s*2102", "Set `random_state=2102`, or the answer changes every time.")
    ref = st.bernoulli.rvs(p=0.4, size=1000, random_state=2102).mean()
    return I or want_nums(r, [(float(ref), "Proportion on base", .0006, {float(1 - ref): "That's the proportion of outs.", float(ref * 1000): "That's the count. Divide by 1,000, or use `.mean()`."})])


@grader("quiz-23-q03", stats_ns)
def _(r):
    import scipy.stats as st
    H = st.poisson(1.2)
    return uses(r, "poisson", "Use `scipy.stats.poisson`.") + want_nums(r, [
        (float(H.pmf(2)), "Exactly 2", .0051, {}), (float(H.cdf(2)), "At most 2", .0051, {float(H.cdf(1)): "That's fewer than 2. `cdf(2)` includes 2."}),
        (float(H.sf(2)), "3 or more", .0051, {float(H.sf(3)): "That's 4 or more. 3 or more is everything above 2.", float(H.pmf(3)): "That's exactly 3."})])


def H_ns():
    d = stats_ns()
    return dict(d, H=d["scipy"].stats.poisson)


@grader("quiz-23-q04", H_ns)
def _(r):
    import scipy.stats as st
    got = scalars(r)
    I = [OK("Mean and variance from the methods are both 1.2.") if sum(near(x, 1.2, 1e-6) for x in got) >= 2 else NO("From the methods: `.mean(mu=1.2)` and `.var(mu=1.2)`, both shown.")]
    if not re.search(r"random_state\s*=\s*1\b", r.code):
        return I + [NO("Simulate with `.rvs(mu=1.2, size=100000, random_state=1)`.")]
    s = st.poisson.rvs(mu=1.2, size=100000, random_state=1)
    f = lambda t: any(abs(x - t) < .0051 and abs(x - 1.2) > 1e-6 for x in got)
    I.append(OK("The simulated mean is close to 1.2.") if f(s.mean()) else NO("Show the mean of the simulated games."))
    I.append(OK("The simulated variance is close to 1.2 too.") if any(abs(x - s.var()) < .0011 or abs(x - s.var(ddof=1)) < .0011 for x in got) else
             NO("That's the standard deviation. Use `.var()`." if any(near(x, s.std(), .002) for x in got) else "Show the variance of the simulated games."))
    return I


def normal_specs(extra=()):
    import scipy.stats as st
    return [(float(st.norm.sf(65, 62, 2.5)), "Faster than 65", .0021, {float(st.norm.cdf(65, 62, 2.5)): "That's the fraction slower than 65. Subtract it from 1.", float(st.norm.sf(65, 62, 6.25)): "You used the variance. The spread is the standard deviation, 2.5."}),
            (float(st.norm.ppf(.9, 62, 2.5)), "90th percentile", .051, {float(st.norm.ppf(.1, 62, 2.5)): "That's the 10th percentile."})] + list(extra)


@grader("quiz-23-q05", stats_ns)
def _(r):
    return uses(r, r"\bNormal\(", "Use the new-style `scipy.stats.Normal(mu=..., sigma=...)`.") + want_nums(r, normal_specs())


@grader("quiz-23-q06", stats_ns)
def _(r):
    return uses(r, r"\bnorm\b", "Use the old-style `scipy.stats.norm`, with `loc=` and `scale=`.") + want_nums(r, normal_specs([(0.159577, "Density at 62", .0021, {0.5: "0.5 is the probability below 62. The density is `.pdf()`."})]))


def X_ns():
    import scipy.stats as st
    return dict(stats_ns(), X=st.Normal(mu=62, sigma=2.5))


def x50():
    import scipy.stats as st
    return np.asarray(st.Normal(mu=62, sigma=2.5).sample(shape=50, rng=2102))


@grader("quiz-23-q07", X_ns)
def _(r):
    x = x50()
    return uses(r, r"rng\s*=\s*2102", "Use `X.sample(shape=50, rng=2102)`, so the draws can be checked.") or want_nums(r, [
        (float(x.mean()), "Sample mean", .0051, {}), (float(x.std(ddof=1)), "Sample standard deviation", .0051, {float(x.std()): "That divides by n. For a sample use `ddof=1`, as R's `sd()` does.", float(x.var(ddof=1)): "That's the variance."})])


@grader("quiz-23-q08", lambda: dict(X_ns(), x=x50()))
def _(r):
    import scipy.stats as st
    t = st.ttest_1samp(x50(), 62)
    ci = t.confidence_interval()
    return want_nums(r, [(float(t.statistic), "t statistic", .0051, {}), (49.0, "Degrees of freedom", 0, {50.0: "It's n minus 1."}), (float(t.pvalue), "p-value", .0051, {}),
                         (float(ci.low), "Interval, low end", .0051, {}), (float(ci.high), "Interval, high end", .0051, {})])


def ld():
    t = T()
    return t.loc[t.time == "Lunch", "total_bill"], t.loc[t.time == "Dinner", "total_bill"]


@grader("quiz-23-q09", stats_ns)
def _(r):
    import scipy.stats as st
    l, d = ld()
    w, p = st.ttest_ind(d, l, equal_var=False), st.ttest_ind(d, l)
    got = scalars(r)
    if any(abs(x - w.pvalue) <= .0001 for x in got):
        return [OK(f"Welch's t test, p = {w.pvalue:.4f}."), TIP("Say the conclusion too: is the difference significant at 5%?")]
    if any(abs(x - p.pvalue) <= .0001 for x in got):
        return [NO("That's the pooled test. R's `t.test()` doesn't assume equal variances: `equal_var=False`.")]
    return [NO("Split `total_bill` into lunch and dinner, then compare them with `scipy.stats.ttest_ind(..., equal_var=False)`.")]


@grader("quiz-23-q10", lambda: dict(stats_ns(), lunch=ld()[0], dinner=ld()[1]))
def _(r):
    import scipy.stats as st
    l, d = ld()
    w = st.ttest_ind(d, l, equal_var=False)
    if 242.0 in scalars(r):
        return [OK("The pooled test has 242 degrees of freedom (68 + 176 \u2212 2)."), TIP("Now say why Welch's is smaller, then compare with Show answer.")]
    if any(near(x, w.df, .01) for x in scalars(r)):
        return [NO("143.3 is Welch's. The pooled test is the default, without `equal_var=False`.")]
    return [NO("Run `ttest_ind` without `equal_var=False` and show the result's `.df`.")]


@grader("quiz-23-q11", stats_ns)
def _(r):
    import scipy.stats as st
    t = T()
    k = st.ks_2samp(t.loc[t.smoker == "Yes", "tip"], t.loc[t.smoker == "No", "tip"])
    I = uses(r, "ks_2samp|kstest", "Use `scipy.stats.ks_2samp`.")
    return I or want_nums(r, [(float(k.statistic), "KS statistic", .0006, {}), (float(k.pvalue), "p-value", .0051, {})])


@grader("quiz-23-q12", stats_ns)
def _(r):
    import scipy.stats as st
    a, b = st.Normal(mu=0, sigma=1).sample(300, rng=1), st.Normal(mu=0, sigma=2).sample(300, rng=2)
    got = scalars(r)
    I = uses(r, r"rng\s*=\s*1\b", "Use `rng=1` for the first sample.") + uses(r, r"rng\s*=\s*2\b", "Use `rng=2` for the second sample.")
    tp = [st.ttest_ind(a, b, equal_var=e).pvalue for e in (False, True)]
    kp = st.ks_2samp(a, b).pvalue
    I.append(OK(f"t test: p = {tp[0]:.2f}, so it sees no difference in means.") if any(near(x, p) for x in got for p in tp) else NO("The t test's p-value is missing or different. Check that the second sample has `sigma=2`."))
    I.append(OK("KS test: a tiny p-value, so it detects the difference.") if any(abs(x - kp) <= kp * .02 for x in got) or r.calls("ks_2samp") and any(x == 0 for x in got) else NO("The KS test's p-value is missing or different."))
    return I + ([TIP("Now say why: what does each test compare?")] if all(i[0] for i in I) else [])


@grader("quiz-23-q13", stats_ns)
def _(r):
    import scipy.stats as st
    a, b = st.Normal(mu=0, sigma=1).sample(8, rng=7), st.Normal(mu=0.5, sigma=1).sample(8, rng=8)
    if any(near(x, st.ttest_ind(a, b, equal_var=e).pvalue, .0011) for x in scalars(r) for e in (False, True)):
        return [OK("p is about 0.50, even though the true means really are different."), TIP("Now put in words what's wrong with her conclusion, then compare with Show answer.")]
    return [NO("Draw 8 values from a Normal with mean 0 (`rng=7`) and 8 from one with mean 0.5 (`rng=8`), both with SD 1, and show the t test's p-value.")]


@once
def AR():
    n = sm_ns()
    y = n["sm"].datasets.sunspots.load_pandas().data["SUNACTIVITY"]
    return y, n["AutoReg"](y, lags=[1]).fit()


@grader("quiz-23-q14", sm_ns)
def _(r):
    y, f = AR()
    c, ci = f.params, f.conf_int().to_numpy()
    return want_nums(r, [(float(c.iloc[0]), "Constant", .0051, {}), (float(c.iloc[1]), "Coefficient on last year", .0051, {}),
                         (float(ci[0, 0]), "Constant, low end", .0051, {}), (float(ci[0, 1]), "Constant, high end", .0051, {}),
                         (float(ci[1, 0]), "Last year, low end", .0051, {}), (float(ci[1, 1]), "Last year, high end", .0051, {})])


@grader("quiz-23-q15", lambda: dict(sm_ns(), y=AR()[0].copy(), res=AR()[1]))
def _(r):
    y, f = AR()
    a, b = f.params
    return want_nums(r, [(float(a / (1 - b)), "Long-run mean", .0051, {float(a): "That's the constant, \u03bc(1 \u2212 \u03c1). Solve for \u03bc by dividing by 1 \u2212 \u03c1.", float(a * (1 - b)): "Divide by 1 \u2212 \u03c1 instead of multiplying.", float(a / b): "Divide by 1 \u2212 \u03c1, not by \u03c1."}),
                         (float(y.mean()), "Sample mean", .0051, {})])


@grader("quiz-23-q16", lambda: dict(sm_ns(), y=AR()[0].copy()))
def _(r):
    c = AR()[1].params
    I = uses(r, r"shift\(", "Make last year's value with `y.shift(1)`.") + uses(r, r"ols\(|OLS\(", "Fit it with `smf.ols` (or `sm.OLS`).")
    return I + want_nums(r, [(float(c.iloc[0]), "Intercept", .0051, {}), (float(c.iloc[1]), "Slope on last year", .0051, {})])


@once
def TIPFIT():
    return sm_ns()["smf"].ols("tip ~ total_bill + size", data=T()).fit()


@grader("quiz-23-q17", sm_ns)
def _(r):
    m = TIPFIT()
    return want_nums(r, [(float(m.params.iloc[0]), "Intercept", .0051, {}), (float(m.params.iloc[1]), "total_bill", .0031, {}), (float(m.params.iloc[2]), "size", .0051, {}),
                         (float(m.rsquared), "R-squared", .0021, {float(m.rsquared_adj): "That's the adjusted R-squared. Use `.rsquared`."})])


@grader("quiz-23-q18", lambda: dict(sm_ns(), m=TIPFIT()))
def _(r):
    m = TIPFIT()
    p, ci, got = m.pvalues, m.conf_int().to_numpy(), scalars(r)
    I = [OK("The p-values: all three are below 0.05.") if any(near(x, p.iloc[2], .0005) for x in got) and any(near(x, p.iloc[0], .0005) for x in got) else NO("The p-values are missing: `m.pvalues`.")]
    I.append(OK("The 95% confidence intervals.") if all(any(near(x, c, .0016) for x in got) for c in ci[1:].ravel()) else NO("The confidence intervals are missing: `m.conf_int()`."))
    return I + ([TIP("Say which are significant. None of the intervals contains 0, which tells you the same thing.")] if all(i[0] for i in I) else [])


@once
def CARFIT():
    return sm_ns()["smf"].ols("mpg ~ wt + hp", data=MTCARS()).fit()


@grader("quiz-23-q19", sm_ns)
def _(r):
    I = uses(r, r"dmatrices\(", "Build the matrices with `patsy.dmatrices(...)`.") + uses(r, r"sm\.OLS\(", "Fit the matrices with `sm.OLS(...)`.") + uses(r, r"ols\(", "Also fit it with `smf.ols(...)` to compare.")
    return I + want_nums(r, [(float(c), n, t, {}) for c, n, t in zip(CARFIT().params, ("Intercept", "wt", "hp"), (.0051, .0051, .0021))])


@grader("quiz-23-q20", lambda: dict(sm_ns(), fit=CARFIT()))
def _(r):
    f = CARFIT()
    c = f.params
    I = want_nums(r, [(float(c.iloc[0] + 3 * c.iloc[1] + 150 * c.iloc[2]), "Predicted mpg", .0051, {float(c.iloc[0] + 3000 * c.iloc[1] + 150 * c.iloc[2]): "`wt` is in thousands of pounds, so use 3, not 3000."})])
    car, low = f.resid.idxmax(), f.resid.idxmin()
    txt = r.out + " ".join(v for v in shown(r) if isinstance(v, str))
    n = [v for v in shown(r) if isinstance(v, pd.Series) and len(v) and str(v.index[0]) == car]
    return I + [OK(f"The largest positive residual: {car}.") if car in txt and (txt.count("\n") < 25 or n or r.calls("idxmax")) else
                NO(f"{low} has the most negative residual. Use `idxmax()`." if low in txt else "Which car? `fit.resid` has the car names as its index, and `.idxmax()` gives the label of the largest.")]


# ================================================================ Quiz 24 (review of everything)
@once
def PENG():
    return C._read_csv("penguins.csv")


@once
def FULL():
    return PENG().dropna()


def peng_ns():
    return {"penguins": cp(PENG())}


def full_ns():
    return {"penguins": cp(PENG()), "complete": cp(FULL())}


BILL = ["bill_length_mm", "bill_depth_mm", "flipper_length_mm"]
RUNS = {"Ava": [3, 0, 2], "Bea": [1, 4, 4], "Cal": []}
GAMES = [
    {"date": "2026-04-04", "opponent": "Yale", "pitchers": [{"name": "Ava", "ip": 5, "so": 7}, {"name": "Bea", "ip": 2, "so": 1}]},
    {"date": "2026-04-05", "opponent": "Yale", "pitchers": [{"name": "Ava", "ip": 7, "so": 9}]},
    {"date": "2026-04-11", "opponent": "Brown", "pitchers": [{"name": "Cal", "ip": 4, "so": 3}, {"name": "Ava", "ip": 3, "so": 4}]},
    {"date": "2026-04-12", "opponent": "Penn", "pitchers": []}]


def LINES():
    return pd.DataFrame([{"opponent": g["opponent"], **p} for g in GAMES for p in g["pitchers"]])


@grader("quiz-24-q01", {"runs": RUNS})
def _(r):
    I = [C.need_loop(r, "The question asks for a loop, like `for name, r in runs.items():`.")]
    want = {"Ava": 5 / 3, "Bea": 3.0}
    ds = [v for v in r.vars.values() if isinstance(v, dict) and set(v) & set(RUNS) and not any(isinstance(x, list) for x in v.values())]
    if not ds:
        return I + [NO("No dictionary of averages yet. Start with `average = {}` and add one key per player inside the loop.")]
    d = max(ds, key=len)
    good = all(near(d.get(k), v, .006) for k, v in want.items())
    I.append(OK("Ava 1.67 and Bea 3.0.") if good else NO("Ava should be 1.67 and Bea 3.0. Divide the sum of the list by its length."))
    if good and d["Ava"] != 1.67:
        I.append(NO("Round to two decimals: `round(..., 2)`."))
    I.append(OK("Cal has no games and gets `None`.") if "Cal" in d and d["Cal"] is None else
             NO("Cal is missing from the dictionary. She should be there with the value `None`." if "Cal" not in d else "Cal has no games, so her value should be `None` (no quotes)."))
    return I


@grader("quiz-24-q03")
def _(r):
    f, I = get_fn(r, "zscore")
    if f is None:
        return I
    x = np.array([2., 4., 6.])
    v, e, out = call(f, x.copy())
    z = (x - 4) / x.std()
    if e:
        return [NO(f"`zscore(np.array([2., 4., 6.]))` stops with {type(e).__name__}: {str(e)[:80]}")]
    if v is None:
        return [NO("It gives back `None`. Use `return`" + (" instead of `print`." if out else "."))]
    v = np.asarray(v, dtype=float)
    if v.shape == (3,) and np.allclose(v, z, atol=1e-6):
        I.append(OK("Right values: \u22121.22, 0, 1.22."))
    elif v.shape == (3,) and np.allclose(v, [-1, 0, 1]):
        I.append(NO("That divides by the SD with n \u2212 1. The question wants n, which is NumPy's default `.std()`."))
    else:
        I.append(NO("It should give \u22121.22, 0, 1.22. Subtract the mean, then divide by the SD; the parentheses matter."))
    _, e, _ = call(f, np.array([5., 5.]))
    has_raise = r.has(ast.Raise)
    I.append(OK("Raises a `ValueError` when every value is the same.") if isinstance(e, ValueError) and has_raise else
             NO("`zscore(np.array([5., 5.]))` should raise a `ValueError`. Check whether the SD is 0 and use `raise ValueError(\"...\")`."))
    if isinstance(e, ValueError) and has_raise and not str(e):
        I.append(NO("Add a helpful message inside `ValueError(\"...\")`."))
    used = any(isinstance(n, ast.Call) and getattr(n.func, "id", "") == "zscore" for n in ast.walk(r.tree))
    return I + [OK("Used on the array.") if used else NO("Now use it: `zscore(np.array([2., 4., 6.]))`.")]


def MAT():
    return np.random.default_rng(2102).normal(loc=2, scale=3, size=(10, 4))


@grader("quiz-24-q04", lambda: {"m": MAT()})
def _(r):
    m = MAT()
    big, cols = m[m[:, 0] > 2, :], m[:, m[0, :] > 2]
    A = [v for v in shown(r) if isinstance(v, np.ndarray)]
    same = lambda t: any(v.shape == t.shape and np.allclose(v, t) for v in A)
    if not same(big):
        return [NO("You kept columns. The question asks for rows, so the mask goes before the comma: `m[m[:, 0] > 2, :]`." if same(cols) else
                   "No matrix yet with the rows where the first column is above 2. Build the mask from `m[:, 0]`.")]
    I = [OK("The right 6 rows.")]
    I.append(OK("Shape (6, 4).") if any(isinstance(v, tuple) and v == (6, 4) for v in shown(r)) or "(6, 4)" in r.out else NO("Show its shape with `.shape`."))
    I.append(OK("The mean of each column.") if any(np.allclose(v, big.mean(axis=0), atol=.006) for v in A if v.shape == (4,)) else
             NO("Those are the means of the rows. For one mean per column use `axis=0`." if any(v.shape == (6,) and np.allclose(v, big.mean(axis=1), atol=.006) for v in A) else
                "The column means are missing: `.mean(axis=0)`."))
    return I


@grader("quiz-24-q05", peng_ns)
def _(r):
    I = [OK("11 penguins have a missing value.") if shows(r, 11) else
         NO("19 is the number of missing values. Some penguins have several, so count rows: `.any(axis=1)`." if shows(r, 19) else "How many rows have a missing value? `.isna()`, then `.any(axis=1)`, then `.sum()`.")]
    c = r.vars.get("complete")
    if not isinstance(c, pd.DataFrame):
        return I + [NO("Save the penguins with no missing values as `complete`.")]
    I.append(OK("`complete` has the right penguins.") if len(c) == 333 and c.isna().sum().sum() == 0 else NO(f"`complete` has {len(c)} rows; it should have 333. `.dropna()` drops every row with a missing value."))
    return I + [OK("333 are left.") if shows(r, 333) else NO("Show how many are left, with `len(complete)`.")]


@grader("quiz-24-q06", full_ns)
def _(r):
    c, s = r.ns.get("complete"), FULL()
    ratio = s.bill_length_mm / s.bill_depth_mm
    if not isinstance(c, pd.DataFrame) or "bill_ratio" not in c.columns:
        return [NO("`complete` has no column `bill_ratio` yet. Make it with `complete[\"bill_ratio\"] = ...`.")]
    if len(c) != len(ratio) or not np.allclose(c.bill_ratio, ratio):
        return [NO("It's upside down: length divided by depth." if len(c) == len(ratio) and np.allclose(c.bill_ratio, 1 / ratio) else "`bill_ratio` isn't bill length divided by bill depth.")]
    I = [OK("`bill_ratio` is right.")]
    g = ratio.groupby(s.species).mean()
    I.append(OK("Gentoo has the highest average ratio.") if has_table(r, table_of(g), ["species"]) or any(isinstance(v, str) and v == "Gentoo" for v in shown(r)) else
             NO("Now the average for each species: `groupby(\"species\")`, then the mean of `bill_ratio`."))
    return I


@grader("quiz-24-q07", full_ns)
def _(r):
    s = FULL()
    n = s.loc[s.body_mass_g.idxmax()]
    txt = r.out
    I = [OK("6,300 grams.") if shows(r, 6300) or re.search(r"\b6300\b", txt) else NO("The largest body mass is missing. Find its row with `complete.body_mass_g.idxmax()`.")]
    ok = any(isinstance(v, (pd.Series, pd.DataFrame)) and len(v) <= 12 and "Gentoo" in str(v) and "Biscoe" in str(v) for v in shown(r)) or ("Gentoo" in txt and "Biscoe" in txt and len(txt) < 900)
    if ok and I[0][0]:
        return I + [OK("A Gentoo from Biscoe.")]
    return I + [NO("Show the species and island of that one penguin. `.idxmax()` gives a row label, so use it inside `.loc[...]`, not `.iloc[...]`.")]


@grader("quiz-24-q08", full_ns)
def _(r):
    s = FULL()
    t = s.pivot_table(index="species", columns="sex", values="body_mass_g", aggfunc="mean")
    if not has_table(r, table_of(t), ["species"], .051):
        return [NO("No table yet of the mean body mass by species and sex. Use `pivot_table` with `index=`, `columns=`, `values=` and `aggfunc=`.")]
    I = [OK("The means are right.")]
    if not any({"Male", "Female"} <= set(map(str, d.columns)) for d in frames(r)):
        I.append(NO("Put `sex` in the columns: `columns=\"sex\"`, or `.unstack()` after a `groupby`."))
    gap = t["Male"] - t["Female"]
    hit = any(near(abs(x), gap["Gentoo"], .06) for x in scalars(r)) or any(isinstance(v, str) and v == "Gentoo" for v in shown(r))
    I.append(OK("The difference is largest for Gentoo (805 grams).") if hit else NO("Now compute the difference between the two columns. For which species is it largest?"))
    return I


@grader("quiz-24-q09", full_ns)
def _(r):
    s = FULL()
    d = r.vars.get("long")
    if not isinstance(d, pd.DataFrame):
        return [NO("Save the long version as `long`, made with `complete.melt(...)`.")]
    I = []
    if len(d) != 999:
        return [NO(f"`long` has {len(d):,} rows; it should have 999 (3 measures for each of 333 penguins). " + ("Choose the three columns with `value_vars=`." if len(d) > 999 else "All three measures should be in it."))]
    I.append(OK("999 rows."))
    if not {"species", "measure", "mm"} <= set(d.columns):
        return I + [NO("The columns should be called `species`, `measure` and `mm`. Use `var_name=` and `value_name=`.")]
    if set(d.measure) != set(BILL):
        return I + [NO("`measure` should hold the three names of the measurements.")]
    e = s.melt(id_vars="species", value_vars=BILL, var_name="measure", value_name="mm").groupby(["species", "measure"]).mm.mean()
    if not np.allclose(d.groupby(["species", "measure"]).mm.mean(), e):
        return I + [NO("The values in `mm` don't match the original columns.")]
    I.append(OK("The right columns and values."))
    I.append(OK("The number of rows is shown.") if shows(r, 999) or "999" in r.out else NO("Show how many rows it has, with `len(long)`."))
    return I + [OK("The mean of each measure for each species.") if has_table(r, table_of(e), ["species", "measure"], .051) else NO("Now the means: group `long` by both `species` and `measure`.")]


C.PLOT["quiz-24-q10"] = plot_hook


@grader("quiz-24-q10", full_ns)
def _(r):
    import matplotlib.pyplot as plt
    axes = [a for i in plt.get_fignums() for a in plt.figure(i).axes]
    if not axes:
        return [NO("No plot was drawn. Try `complete.plot.scatter(x=..., y=...)`.")]
    s = FULL()
    pts = [np.asarray(c.get_offsets()) for a in axes for c in a.collections if hasattr(c, "get_offsets") and len(c.get_offsets())]
    pts += [np.column_stack(l.get_data()) for a in axes for l in a.lines if l.get_linestyle() in ("None", "", " ")]
    if not pts:
        return [NO("That isn't a scatterplot. Use `.plot.scatter(...)`.")]
    p = np.vstack(pts)
    key = lambda q: q[np.lexsort((q[:, 1], q[:, 0]))]
    want = s[["flipper_length_mm", "body_mass_g"]].to_numpy()
    if p.shape == want.shape and np.allclose(key(p), key(want)):
        return [OK("Flipper length on x, body mass on y, one point per penguin."), TIP("Now say in one sentence what it suggests, then compare with Show answer.")]
    if p.shape == want.shape and np.allclose(key(p[:, ::-1]), key(want)):
        return [NO("The axes are swapped. \"Body mass against flipper length\" puts body mass on y.")]
    return [NO("It should have one point for each of the 333 penguins in `complete`, with `flipper_length_mm` on x and `body_mass_g` on y.")]


@grader("quiz-24-q11", lambda: {"games": GAMES})
def _(r):
    d = r.vars.get("lines")
    if not isinstance(d, pd.DataFrame):
        return [NO("Save the result as a dataframe called `lines`: `pd.DataFrame(rows)`.")]
    need = ["opponent", "name", "ip", "so"]
    if not set(need) <= set(d.columns):
        return [NO("`lines` needs the columns `opponent`, `name`, `ip` and `so`. Missing: " + ", ".join(f"`{c}`" for c in need if c not in d.columns) + ".")]
    w = LINES()[need]
    k = lambda x: sorted(map(tuple, x[need].astype(str).to_numpy().tolist()))
    if len(d) != 5 or k(d) != k(w):
        return [NO(f"`lines` has {len(d)} rows. " + ("It should have 5: one for each pitcher in each game, so you need a loop inside a loop." if len(d) != 5 else "The number of rows is right but the values aren't. Did you make a new dict for every pitcher?"))]
    I = [OK("One row per pitcher per game."), OK("5 rows.") if shows(r, 5) or re.search(r"\b5\b", r.out) else NO("Show how many rows it has, with `len(lines)`.")]
    return I + [OK("The Penn game is missing.") if re.search(r"\bPenn\b", r.out) else NO("Also show which game is missing. Compare the opponents in `games` with the ones in `lines`.")]


@grader("quiz-24-q12", lambda: {"lines": LINES()})
def _(r):
    d = LINES()
    t = d.groupby("name")[["ip", "so"]].sum()
    good = 7 * t.so / t.ip
    # `lines` itself has several rows per pitcher, so leave tables with repeated names out
    r.seen = [v for v in r.seen if not (isinstance(v, pd.DataFrame) and "name" in v.columns and v["name"].duplicated().any())]
    r.vars = {k: v for k, v in r.vars.items() if not (isinstance(v, pd.DataFrame) and "name" in v.columns and v["name"].duplicated().any())}
    if has_table(r, table_of(good), ["name"], .0051) or has_table(r, table_of(good.round(1)), ["name"], 1e-9):
        return [OK("Ava 9.33, Bea 3.50, Cal 5.25.")]
    if has_table(r, table_of((7 * d["so"] / d["ip"]).groupby(d["name"]).mean()), ["name"], .0051):
        return [NO("That's the average of each game's rate. Add up the innings and strikeouts first, then divide once.")]
    if has_table(r, table_of(t.so / t.ip), ["name"], .0051):
        return [NO("That's strikeouts per inning. Multiply by 7.")]
    if has_table(r, table_of(7 * t.ip / t.so), ["name"], .0051):
        return [NO("It's upside down: strikeouts divided by innings.")]
    return [NO("It should give one number per pitcher. Group by `name`, sum `ip` and `so`, then compute 7 \u00d7 so / ip.")]


def ROSTER():
    return pd.DataFrame({"name": ["Ava", "Bea", "Dee"], "year": [2027, 2028, 2029]})


@grader("quiz-24-q13", lambda: {"lines": LINES(), "roster": ROSTER()})
def _(r):
    F = [d for d in frames(r) if "year" in d.columns and {"name", "so"} <= set(d.columns)]
    left = [d for d in F if len(d) == 5 and d.year.isna().sum() == 1]
    if not left:
        n = sorted({len(d) for d in F})
        return [NO("That join lost a row of `lines`. Keep them all with `how=\"left\"`." if 4 in n else
                   "That join added a row for Dee, who never pitched. Use `how=\"left\"`, with `lines` on the left." if 6 in n else
                   "No joined table yet. Use `lines.merge(roster, on=\"name\", how=...)`.")]
    I = [OK("All 5 rows of `lines` are kept.")]
    I.append(OK("Cal is missing from the roster.") if re.search(r"\bCal\b", r.out) else NO("Who has no year? Show the name, for example the rows where `year` is missing."))
    return I + [OK("An inner join has 4 rows.") if shows(r, 4) else NO("How many rows does an inner join have? Show its `len()`.")]


def AC():
    s = FULL()
    return s.loc[s.species == "Adelie", "body_mass_g"], s.loc[s.species == "Chinstrap", "body_mass_g"]


@grader("quiz-24-q14", lambda: dict(stats_ns(), **full_ns()))
def _(r):
    import scipy.stats as st
    a, c = AC()
    w, p, k = st.ttest_ind(a, c, equal_var=False), st.ttest_ind(a, c), st.ks_2samp(a, c)
    got = scalars(r)
    I = [OK(f"Welch's t test, p = {w.pvalue:.2f}.") if any(near(x, w.pvalue, .0011) for x in got) else
         NO("That's the pooled test. Add `equal_var=False`." if any(near(x, p.pvalue, .0011) for x in got) else "The t test is missing. Split `body_mass_g` by species, then `scipy.stats.ttest_ind(..., equal_var=False)`.")]
    I.append(OK(f"KS test, p = {k.pvalue:.2f}.") if any(near(x, k.pvalue, .0051) for x in got) else NO("The test of the whole distributions is missing: `scipy.stats.ks_2samp`."))
    return I + ([TIP("Now say what you conclude, without claiming the two are the same.")] if all(i[0] for i in I) else [])


@grader("quiz-24-q15", lambda: dict(stats_ns(), a=AC()[0].copy()))
def _(r):
    import scipy.stats as st
    a = AC()[0]
    m, s = a.mean(), a.std()
    return want_nums(r, [(float(st.norm.sf(4500, m, s)), "Proportion in the model", .0004, {float(st.norm.cdf(4500, m, s)): "That's the proportion below 4,500. Subtract it from 1.", float(st.norm.sf(4500, m, a.std(ddof=0))): "That SD divides by n. Use n \u2212 1, pandas' default."}),
                         (float((a > 4500).mean()), "Proportion in the data", .0004, {float((a > 4500).sum()): "That's a count. Use `.mean()` to get a proportion."})])


def pats_ns():
    import patsy
    return dict(sm_ns(), patsy=patsy, **full_ns())


FORM = "body_mass_g ~ flipper_length_mm + standardize(bill_length_mm)"


@grader("quiz-24-q16", pats_ns)
def _(r):
    I = uses(r, r"dmatrices\(", "Build the matrices with `patsy.dmatrices(formula, data)`.")
    if I:
        return I
    sh = [tuple(v) for v in shown(r) if isinstance(v, tuple) and len(v) == 2 and all(isnum(x) for x in v)]
    has = lambda t: t in sh or str(t) in r.out
    I = [OK("(333, 3) for `complete`.") if has((333, 3)) else NO("Without `standardize()` in the formula you get (342, 3) from `penguins`. Use the standardized bill length, and `complete`." if has((342, 3)) else "The shape of `X` should be (333, 3): show `X.shape`.")]
    I.append(OK("The names of the three columns.") if "Intercept" in r.out and "standardize(bill_length_mm)" in r.out else NO("Show the column names: `X.design_info.column_names`."))
    return I + [OK("(0, 3) for `penguins`: every row was dropped.") if has((0, 3)) else NO("Now the same with the original `penguins`, and show the shape.")]


@once
def PFIT():
    sm_ns()
    import statsmodels.formula.api as smf
    return smf.ols(FORM, data=FULL()).fit(), smf.ols("body_mass_g ~ flipper_length_mm + bill_length_mm", data=FULL()).fit()


def yx_ns():
    import patsy
    y, X = patsy.dmatrices(FORM, FULL())
    return dict(pats_ns(), y=y, X=X)


def coef_specs(p):
    return [(float(p.iloc[0]), "Intercept", .51, {}), (float(p.iloc[1]), "flipper_length_mm", .051, {}), (float(p.iloc[2]), "Standardized bill length", .051, {float(PFIT()[1].params.iloc[2]): "That's the coefficient for the raw bill length. Standardize it in the formula."})]


@grader("quiz-24-q17", yx_ns)
def _(r):
    f = PFIT()[0]
    return uses(r, r"OLS\(", "Fit the matrices with `sm.OLS(y, X)` (capital letters).") + want_nums(r, coef_specs(f.params) + [(float(f.rsquared), "R-squared", .0011, {float(f.rsquared_adj): "That's the adjusted R-squared. Use `.rsquared`."})])


@grader("quiz-24-q18", pats_ns)
def _(r):
    f = PFIT()[0]
    v = float(f.predict(pd.DataFrame({"flipper_length_mm": [200], "bill_length_mm": [45]})).iloc[0])
    z = float(f.params.iloc[0] + 200 * f.params.iloc[1] + 45 * f.params.iloc[2])
    return uses(r, r"\bols\(", "Fit it with `smf.ols(formula, data=complete)`.") + want_nums(r, coef_specs(f.params) + [(v, "Predicted body mass", .51, {z: "You multiplied the coefficient by the raw 45, but that coefficient is for the standardized bill length. Let `.predict()` do it."})])


@grader("quiz-24-q20", lambda: dict(pats_ns(), fit=PFIT()[0]))
def _(r):
    s, w = PFIT()
    got = scalars(r)
    f = lambda v, t: any(near(x, v, t) for x in got)
    I = want_nums(r, [(float(w.params.iloc[2]), "Coefficient, raw bill length", .0051, {}), (float(s.params.iloc[2]), "Coefficient, standardized", .0051, {}), (float(s.rsquared), "R-squared, the same in both", .0006, {})])
    I.insert(2, OK("t statistic, the same in both: 0.95.") if f(float(s.tvalues.iloc[2]), .0051) else NO("The t statistics are missing: `.tvalues`."))
    return I + ([TIP("Now say why only the coefficient changes.")] if all(i[0] for i in I) else [])
