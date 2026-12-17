// STAT 2102 study guide data. Replace this file with the one you download from the site.
window.ENTRIES_SAVED = "2026-12-17T17:30:00Z";
window.ENTRIES = {
 "py-14": {
  "type": "py",
  "num": "14",
  "title": "Introduction to Python: setup, the REPL, arithmetic and indentation",
  "date": "",
  "exams": [
   "Python Quiz"
  ],
  "topics": [
   "python setup",
   "reticulate",
   "repl_python",
   "arithmetic",
   "math module",
   "scripts",
   "quarto",
   "indentation"
  ],
  "pdfs": [
   {
    "name": "Lecture14 slides - Introduction to Python.html",
    "size": 3468814,
    "type": "text/html"
   }
  ],
  "notes": "Professor Goodrich's slides **Lecture14.html** (\"Introduction to Python\"; Lecture 15 on the course schedule), with the explanations you missed in class. Python runs **inside RStudio** through the `reticulate` package: the code is real Python, RStudio just sends it to Python. Every output below came from running the code.\n\n**Textbook:** *Python for Data Analysis* (3rd ed.) by Wes McKinney, free online: https://wesmckinney.com/book/. This lecture is [Chapter 2, Python Language Basics](https://wesmckinney.com/book/python-basics.html).\n\n| R | Python |\n|---|---|\n| `x <- 4` | `x = 4` |\n| `5^3` | `5**3` |\n| `5 %% 3` | `5 % 3` |\n| `5 %/% 3` | `5 // 3` |\n| `sqrt(5)`, `log(5, 3)` | `from math import sqrt, log` first |\n| `{ }` marks a block | indentation marks a block |\n| `>` prompt | `>>>` prompt (`exit` to leave) |",
  "takeaways": [
   "Open Python work through Python.Rproj so RStudio uses your .venv.",
   "> is the R prompt, >>> is Python; exit goes back to R.",
   "Power is **, remainder is %, integer division is //. ^ is NOT a power.",
   "sqrt, log and pi need `from math import ...` first.",
   "Leading spaces are part of the code: only indent inside if / for / def.",
   "Scripts need print() to show results; .qmd chunks and the REPL show bare values."
  ],
  "updatedAt": "2026-11-04T17:40:00Z",
  "chunks": [
   {
    "id": "py-14-setup",
    "label": "Setup · one time: course folder + setup_python.R",
    "question": "",
    "code": "# In RStudio (this part is R, not Python)\n# 1. Make a course folder on your hard disk, e.g. Desktop/Applied Statistical Computing/Python\n# 2. File -> New Project -> Existing Directory -> pick that folder (makes Python.Rproj)\n# 3. Put setup_python.R (from Canvas) in the folder, open it, click Source\nsource(\"setup_python.R\")\n# 4. Session -> Restart R, then check it worked:\nreticulate::py_config()\n#> python:         .../Python/.venv/bin/python\n#> version:        3.14.x\n#> numpy:          .../Python/.venv/lib/python3.14/site-packages/numpy",
    "comment": "**What the setup script does:** it makes a private Python environment called `.venv` inside your course folder, installs **numpy, pandas, seaborn and plotnine** (scipy, matplotlib and statsmodels come along with them), and writes a `.Renviron` file telling RStudio to use that Python.\n\n**Rules from the slides:**\n- The folder must be on your **hard disk, not a cloud service** (iCloud, Dropbox, Google Drive). If iCloud \"Desktop & Documents\" syncing is on, your Desktop counts as iCloud.\n- Put **all** your class work in that folder or folders inside it, and make a `Lecture14` subfolder for this lecture.\n- Always open Python work through the project (**Python.Rproj**, or the project menu at the top right of RStudio). The `.Renviron` path is relative (`./.venv/bin/python`), so it only works when RStudio is running in that folder.\n\n**If it fails:**\n\n| Message | Fix |\n|---|---|\n| `Failed to resolve 'pypi.org'` | internet problem: check Wi-Fi or VPN, then Source again |\n| `could not find function \"py_config\"` | that line ran before `library(reticulate)`: use **Source**, not Run |\n| Python ≥ 3.10 not found | `reticulate::install_python(version = \"3.12\")`, then Source again |\n| need another package later | `reticulate::virtualenv_install(\"./.venv\", \"scipy\")` |",
    "key": true,
    "lang": "r"
   },
   {
    "id": "py-14-modes",
    "label": "Four ways to run Python",
    "question": "",
    "code": "# 1. REPL (console):  reticulate::repl_python()   ->  >>> 2 + 2\n# 2. Script (.py):    File -> New File -> Python File\n# 3. Notebook (.ipynb, Jupyter)\n# 4. Quarto / R Markdown (.qmd / .Rmd) with a python chunk:\n```{python}\nprint(1 + 1)\n```",
    "comment": "| Mode | Saved? | Good for |\n|---|---|---|\n| **REPL** (console) | no | trying one line, instant feedback |\n| **Script** `.py` | yes | code only, no text |\n| **Notebook** `.ipynb` | yes | Jupyter, common outside this class |\n| **Quarto / R Markdown** `.qmd` `.Rmd` | yes | **homework**: text + code + output, renders to HTML or PDF |\n\nThe professor writes his slides in Quarto. Like an IPython notebook, but more modern and it works better with R: one file can hold `{r}` **and** `{python}` chunks (that mixing is Lecture 26).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-14-repl",
    "label": "The REPL: reticulate::repl_python() and exit",
    "question": "",
    "code": "# In the RStudio console (the R prompt is >)\nreticulate::repl_python()\n#> Python 3.14.7 (.../Python/.venv/bin/python)\n#> Reticulate 1.47.0 REPL -- A Python interpreter in R.\n#> Enter 'exit' or 'quit' to exit the REPL and return to R.\n>>> 2 + 2\n4\n>>> exit",
    "comment": "**REPL** = Read, Evaluate, Print, Loop: type a line, press Enter, see the result right away. Instant feedback is good for learning.\n\n**Which language is the console in?** Look at the prompt:\n\n| Prompt | Language | Leave with |\n|---|---|---|\n| `>` | R | |\n| `>>>` | Python | `exit` |\n| `...` | Python, waiting for you to finish a block | Enter on an empty line, or **Esc** |\n\nIf you type Python at the R prompt you get `Error: unexpected symbol in \"import numpy\"`: R is trying to read Python.\n\n**Big limitation:** nothing typed in the REPL is saved, so you can't reproduce or debug it later. Real work goes in a script or a `.qmd`/`.Rmd` file.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-14-arith",
    "label": "Arithmetic: + - * / ** %",
    "question": "",
    "code": "from math import log, sqrt   # necessary: sqrt() and log() aren't built in\n5 + 3\n#> 8\n5 - 3\n#> 2\n5 * 3\n#> 15\n5 / 3\n#> 1.6666666666666667\n5**3      # exponent\n#> 125\n5 % 3     # remainder\n#> 2",
    "comment": "| Python | Meaning | Example | R version |\n|---|---|---|---|\n| `+` `-` `*` `/` | the usual | `5 / 3` | same |\n| `**` | exponent | `5**3` is 125 | `5^3` |\n| `%` | remainder (modulo) | `5 % 3` is 2 | `5 %% 3` |\n| `//` | integer division | `5 // 3` is 1 | `5 %/% 3` |\n\n**Watch out:** `^` is **not** a power in Python. `5 ^ 3` runs without an error but gives 6 (it's a bitwise operation). Always use `**`.\n\n`5 / 3` prints `1.6666666666666667`: Python shows about 17 digits where R shows 7 (`1.666667`). Same number. Use `round(5 / 3, 2)` for 1.67.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-14-math",
    "label": "sqrt(), log(), abs(): import math functions first",
    "question": "",
    "code": "from math import log, sqrt\nsqrt(5)\n#> 2.23606797749979\nlog(5, 3)     # log base 3 of 5\n#> 1.4649735207179269\nlog(100)      # one argument: natural log, like log() in R\n#> 4.605170185988092\nabs(-5)       # abs() is built in, no import needed\n#> 5\n\nimport math   # the other style: import the whole module\nmath.sqrt(16)\n#> 4.0\nmath.log10(1000)\n#> 3.0\nmath.pi\n#> 3.141592653589793",
    "comment": "Python starts small: most math functions live in the **`math` module** and must be imported first. Without the import line, `sqrt(5)` gives `NameError: name 'sqrt' is not defined`.\n\n| Style | Then call it as |\n|---|---|\n| `from math import sqrt, log` | `sqrt(5)` |\n| `import math` | `math.sqrt(5)` |\n\nBuilt in, no import: `abs()`, `round()`, `min()`, `max()`, `sum()`, `len()`, `print()`, `type()`.\n\n`log(x, base)` takes the base as the second argument, like R's `log(x, base = 3)`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-14-order",
    "label": "Order of operations and integer division (beyond the slides)",
    "question": "",
    "code": "2 + 3 * 4\n#> 14\n(2 + 3) * 4\n#> 20\n-2**2         # ** comes before the minus sign, same as R\n#> -4\n(-2)**2\n#> 4\n17 // 5       # how many whole 5s fit in 17\n#> 3\n17 % 5        # what's left over\n#> 2",
    "comment": "Same order as R and math class: parentheses, then `**`, then `*` `/` `//` `%`, then `+` `-`. When in doubt, add parentheses.\n\n`//` and `%` go together: `17 = 5 * (17 // 5) + (17 % 5)`, so 3 and 2. `x % 2 == 0` checks whether a number is even, just like `x %% 2 == 0` in R.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-14-script",
    "label": "A Python script: Demo.py",
    "question": "",
    "code": "print(1 + 1)\n#> 2\nprint(1 + 2)\n#> 3",
    "comment": "From the slides: **File → New File → Python File**, save it as `Demo.py` in your `Lecture14` folder, and type these two lines.\n\n- **Run one line:** put the cursor on it and press **Cmd + Enter**. RStudio starts the Python REPL for you and sends the line there.\n- **Run the whole file:** click **Source**.\n\n**Why `print()`?** When a whole script runs, a bare `1 + 1` is computed but not shown. `print()` makes it appear. (In the REPL and in `.qmd` chunks, bare values do show.)",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-14-rmd",
    "label": "R Markdown / Quarto: put Python in a {python} chunk",
    "question": "",
    "code": "---\ntitle: \"Demo\"\nformat: html\n---\n\n```{python}\nprint(1 + 1)\nprint(1 + 2)\n```\n\n```{python}\nx = 5 / 3\nround(x, 2)\n```",
    "comment": "From the slides: **File → New File → R Markdown** (or Quarto Document), save it as `Demo.Rmd` (or `.qmd`) in `Lecture14`, and put the contents of `Demo.py` into a chunk that starts with ` ```{python} ` instead of ` ```{r} `.\n\n- Run a chunk with its green arrow; render the whole file with **Render** (Quarto) or **Knit** (R Markdown), same as your R homework.\n- Variables carry over from one python chunk to the next, the same way R chunks share variables.\n- Code inside the chunk starts at the **left edge**: no leading spaces (next card).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-14-indent",
    "label": "Indentation: which of these breaks?",
    "question": "",
    "code": "1+1\n#> 2\n1 + 1\n#> 2\n1 +     1\n#> 2\n    1 + 1\n#> IndentationError: unexpected indent",
    "comment": "Python treats the **spaces in front of a line as part of the command**, which forces \"neater\" code. Spaces **between** things don't matter (`1+1`, `1 + 1`, `1 +     1` all work), but a line can only start indented when it's **inside a block** (`if`, `for`, `def`, Lecture 18 and 19).\n\n```python\nx = 3\nif x > 0:\n    print(\"positive\")   # indented: belongs to the if\nprint(\"done\")           # back at the left edge: runs either way\n```\n\nIn R, braces `{ }` mark a block and indentation is only style. In Python, the indentation **is** the block, and the line before it ends with a colon `:`.\n\n**Watch out:** copying code from a PDF or a website often brings extra leading spaces. If the console gets stuck on `...` or says `unexpected indent`, press **Esc**, then delete the spaces at the start of the line.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-14-prac1",
    "label": "Practice 1 · Arithmetic: translate R to Python",
    "question": "Translate to Python and run: (3 + 4)^2 / 7, 17 %% 4, 17 %/% 4, and 2^10 - 1000.",
    "code": "(3 + 4)**2 / 7     # R: (3 + 4)^2 / 7\n#> 7.0\n17 % 4            # R: 17 %% 4\n#> 1\n17 // 4           # R: 17 %/% 4\n#> 4\n2**10 - 1000\n#> 24",
    "comment": "Matches **Arithmetic**. Translate each R line to Python before you look: `^` becomes `**`, `%%` becomes `%`, `%/%` becomes `//`.\n\nNotice `/` always gives a decimal (`7.0`) even when the answer is whole.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-14-prac2",
    "label": "Practice 2 · Math functions",
    "question": "Compute the hypotenuse of a triangle with sides 3 and 4, log base 2 of 1024, the area of a circle with radius 3 rounded to 2 decimals, and the distance between 7 and 12.",
    "code": "from math import sqrt, log, pi\nsqrt(3**2 + 4**2)        # hypotenuse of a 3-4-5 triangle\n#> 5.0\nlog(1024, 2)             # log base 2\n#> 10.0\nround(pi * 3**2, 2)      # area of a circle with radius 3\n#> 28.27\nabs(7 - 12)\n#> 5",
    "comment": "Matches **sqrt(), log(), abs()**. Everything except `abs()` and `round()` needs the import line first: run it without the import to see the `NameError`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-14-prac3",
    "label": "Practice 3 · Fix the indentation",
    "question": "This code was pasted with extra spaces at the start of lines 2 and 3. Fix it so it prints the remainder of 10 divided by 3.",
    "code": "# Broken (each line after the first starts with spaces):\n#   a = 10\n#       b = 3\n#     print(a % b)\n# Fixed:\na = 10\nb = 3\nprint(a % b)\n#> 1",
    "comment": "Matches **Indentation**. None of these lines is inside an `if`, `for` or `def`, so all of them must start at the left edge. The broken version stops at the second line with `IndentationError: unexpected indent`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-14-prac4",
    "label": "Practice 4 · Write a script",
    "question": "Write a script Circle.py that stores a radius of 5 and prints the circumference and the area of the circle.",
    "code": "from math import pi\nr = 5\nprint(2 * pi * r)       # circumference\n#> 31.41592653589793\nprint(pi * r**2)        # area\n#> 78.53981633974483",
    "comment": "Matches **A Python script**. Save it as `Lecture14/Circle.py` and click **Source**. Without `print()`, the script would compute both numbers but show nothing.",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "py-15": {
  "type": "py",
  "num": "15",
  "title": "Variables, data types and containers: tuple, list, dict, set",
  "date": "",
  "exams": [
   "Python Quiz"
  ],
  "topics": [
   "assignment",
   "int",
   "float",
   "bool",
   "str",
   "type",
   "coercion",
   "methods",
   "tuple",
   "list",
   "indexing",
   "dict",
   "set"
  ],
  "pdfs": [
   {
    "name": "Lecture15 slides - Containers in Python.html",
    "size": 3487363,
    "type": "text/html"
   }
  ],
  "notes": "Professor Goodrich's slides **Lecture15.html** (\"Containers in Python\"; Lecture 16 on the course schedule), with extra explanation and R comparisons. Two cards marked **beyond the slides** (list indexing and list math) cover things every later lecture uses.\n\n**Textbook:** [Chapter 2](https://wesmckinney.com/book/python-basics.html) (types) and [Chapter 3, Built-In Data Structures](https://wesmckinney.com/book/python-builtin.html) (tuple, list, dict, set) of *Python for Data Analysis*.\n\n| R | Python |\n|---|---|\n| `TRUE` / `FALSE` | `True` / `False` |\n| `class(x)` | `type(x)` |\n| `as.numeric()` `as.character()` | `float()` `str()` |\n| `paste0(a, b)` | `a + b` |\n| `toupper(a)` | `a.upper()` |\n| vector `c(1, 2, 3)` | list `[1, 2, 3]` |\n| `x[1]` (first) | `x[0]` (first) |\n| named list `list(a = 1)` | dict `{\"a\": 1}` |\n| `unique(x)` | `set(x)` |",
  "takeaways": [
   "= assigns, == compares; True/False are capitalized.",
   "2 is an int, 2.0 is a float; / always gives a float.",
   "int() chops decimals off, round() rounds.",
   "Text and numbers don't mix: convert with float(), int(), str().",
   "Methods use a dot: a.lower(). AttributeError = that type doesn't have the method.",
   "Python list ≈ R vector; Python dict ≈ R list.",
   "Indexing starts at 0; [a:b] stops before b; [-1] is the last element.",
   "Tuples can't change; sets keep unique values with no order."
  ],
  "updatedAt": "2026-11-04T17:40:00Z",
  "chunks": [
   {
    "id": "py-15-assign",
    "label": "Assignment with =, legal names, case sensitivity",
    "question": "",
    "code": "x = 4\n2 * x\n#> 8\nfirst_name = \"Benjamin\"\nX\n#> NameError: name 'X' is not defined",
    "comment": "Python assigns with **`=`** (R uses `<-`, though `=` also works in R).\n\n- A name can't start with a number and can't have spaces or punctuation: `first_name` works, `first name` and `2x` don't.\n- Use `_` in place of a space, like `first_name`. (R people often use dots, `first.name`, but a dot means something else in Python, see **Methods**.)\n- **Case sensitive:** `x` and `X` are different, so `X` gives `NameError: name 'X' is not defined`.\n\n**Watch out:** `x <- 4` is **not** an error in Python. It means \"is x less than -4?\" and gives `False`, without assigning anything.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-15-numeric",
    "label": "Numbers: float and int, and why -2.35 + 4 isn't exact",
    "question": "",
    "code": "x = 2\ny = -2.35\nx + y\n#> -0.3500000000000001\nround(x + y, 2)\n#> -0.35",
    "comment": "Four primitive types: **float**, **int**, **bool** and **str**.\n\nNumbers are basically real numbers, and every arithmetic operation from Lecture 14 works on them.\n\n**Why `-0.3500000000000001`?** Computers store decimals in binary, so most decimals are stored as a very close approximation. R has the same tiny error, it just prints 7 digits and hides it. Use `round()` for display, and don't test decimals with `==` (`0.1 + 0.2 == 0.3` is `False` in both languages).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-15-type",
    "label": "type(): what kind of object is this?",
    "question": "",
    "code": "type(x)\n#> <class 'int'>\ntype(y)\n#> <class 'float'>\ntype(first_name)\n#> <class 'str'>\ntype(x > 0)\n#> <class 'bool'>",
    "comment": "`type()` tells you an object's type, like `class()` in R.\n\n| Python type | Example | R version |\n|---|---|---|\n| `int` | `2` | `2L` (integer) |\n| `float` | `2.0`, `-2.35` | `2` (double / numeric) |\n| `bool` | `True` | `TRUE` (logical) |\n| `str` | `\"Benjamin\"` | `\"Benjamin\"` (character) |\n\nIn RStudio it prints as `<class 'int'>`; in the professor's slides (Jupyter) the same thing prints as just `int`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-15-int",
    "label": "int vs float: isinstance(), float(), and / always gives a float",
    "question": "",
    "code": "isinstance(x, int)\n#> True\nz = float(x)\nz\n#> 2.0\ntype(z)\n#> <class 'float'>\ntype(x * x)\n#> <class 'int'>\ntype(x / 1)\n#> <class 'float'>",
    "comment": "**A different convention than R:** in Python, `2` is an **int**. In R, `2` is a double (mathematically `2.0`); you have to write `2L` to get an integer.\n\n- `isinstance(x, int)` asks \"is x an int?\" and returns `True`/`False`, like `is.integer()` in R.\n- `float(x)` converts to a float: `2.0`.\n- int `*` int stays an int, but `/` **always** gives a float, even `4 / 2` is `2.0`. Use `//` to stay whole.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-15-bool",
    "label": "Bool: True and False (capitalized, not TRUE)",
    "question": "",
    "code": "True\n#> True\nFalse\n#> False\nx > 0\n#> True\ny > 0\n#> False\nx == z            # 2 == 2.0\n#> True\n(x > 0) and (y > 0)\n#> False\n(x > 0) or (y > 0)\n#> True\nnot (x > 0)\n#> False",
    "comment": "Python has exactly two logical values, **`True`** and **`False`**. Note the spelling: R uses `TRUE`/`FALSE`, and `true` or `TRUE` in Python gives `NameError`.\n\n| Python | R |\n|---|---|\n| `==` `!=` `<` `>` `<=` `>=` | same |\n| `and` | `&&` / `&` |\n| `or` | `\\|\\|` / `\\|` |\n| `not` | `!` |\n\n`x == z` is `True` because `2` and `2.0` are equal as numbers, even though one is an int and one is a float.\n\n`=` assigns, `==` compares, same as R.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-15-boolmath",
    "label": "Arithmetic with bools: True is 1, False is 0",
    "question": "",
    "code": "(z > 0) * (y < 0)\n#> 1\nTrue + True\n#> 2\nsum([True, False, True, True])\n#> 3",
    "comment": "For arithmetic, **`True` counts as 1 and `False` as 0**, in Python and essentially every other language.\n\nThat makes counting easy: `sum()` of a list of True/False values counts the `True`s, the same trick as `sum(x > 0)` in R.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-15-str",
    "label": "Strings: quotes, joining with +, and why z + '3' fails",
    "question": "",
    "code": "last_name = 'Goodrich'        # ' or \" both work\nfirst_name + last_name\n#> 'BenjaminGoodrich'\nfirst_name + \" \" + last_name\n#> 'Benjamin Goodrich'\n\"ha\" * 3\n#> 'hahaha'\nz + '3'\n#> TypeError: unsupported operand type(s) for +: 'float' and 'str'",
    "comment": "A **string** (`str`) is text. Use single or double quotes, but the same kind on both ends.\n\n- `+` **joins** strings: `first_name + last_name` gives `'BenjaminGoodrich'` with no space, like `paste0()` in R. Add `\" \"` yourself for a space.\n- `*` repeats a string.\n- **A number in quotes is text**, so `z + '3'` is `TypeError: unsupported operand type(s) for +: 'float' and 'str'`. Python won't guess whether you meant 5.0 or `'2.03'`; convert first (next card).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-15-coerce",
    "label": "Type coercion: float(), int(), str(), bool()",
    "question": "",
    "code": "float(z)\n#> 2.0\nbool(y)           # any nonzero number is True\n#> True\nbool(0)\n#> False\nstr(x)\n#> '2'\nint(y)            # What happened?\n#> -2\nint(2.9)\n#> 2\nround(2.9)\n#> 3\nint(\"42\") + 1\n#> 43\nint(first_name)\n#> ValueError: invalid literal for int() with base 10: 'Benjamin'",
    "comment": "Convert between types with the type's name as a function, like the `as.` functions in R:\n\n| Python | R |\n|---|---|\n| `float(\"2.5\")` | `as.numeric(\"2.5\")` |\n| `int(2.9)` | `as.integer(2.9)` |\n| `str(2)` | `as.character(2)` |\n| `bool(0)` | `as.logical(0)` |\n\n**What happened with `int(y)`?** `int()` **chops off the decimals** (it truncates toward zero), so `-2.35` becomes `-2` and `2.9` becomes `2`. It doesn't round. Use `round()` to round.\n\n`int(first_name)` fails with `ValueError: invalid literal for int() with base 10: 'Benjamin'`: there's no number in \"Benjamin\" to convert. `int(\"42\")` works because the text is a number.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-15-methods",
    "label": "Everything is an object: methods like a.lower()",
    "question": "",
    "code": "a = 'ABC'\na.lower()\n#> 'abc'\n\"emmy davis\".upper()\n#> 'EMMY DAVIS'\n\"emmy davis\".title()\n#> 'Emmy Davis'\n\"  hello  \".strip()\n#> 'hello'\n\"a,b,c\".split(\",\")\n#> ['a', 'b', 'c']\n\"2026-11-04\".replace(\"-\", \"/\")\n#> '2026/11/04'\nb = 123\nb.lower()\n#> AttributeError: 'int' object has no attribute 'lower'",
    "comment": "Python is **object oriented**: an object holds its data **and** the operations that make sense for it, called **methods**. You call a method with a dot: `object.method()`.\n\n| Python method | R function |\n|---|---|\n| `a.lower()` / `a.upper()` | `tolower(a)` / `toupper(a)` |\n| `a.title()` | `str_to_title(a)` |\n| `a.strip()` | `trimws(a)` / `str_trim(a)` |\n| `a.split(\",\")` | `strsplit(a, \",\")` |\n| `a.replace(\"-\", \"/\")` | `gsub(\"-\", \"/\", a)` |\n\n`b.lower()` fails with `AttributeError: 'int' object has no attribute 'lower'`: numbers don't have text methods. **AttributeError** means the method doesn't exist for that type of object, so check `type()`.\n\nOnly `.lower()` is from the slides; the others are the common ones you'll want for data cleaning.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-15-containers",
    "label": "Containers: tuple, list, dict, set at a glance",
    "question": "",
    "code": "t = (\"Benjamin\", \"Goodrich\")                  # tuple: ( )\nl = [\"Benjamin\", \"Goodrich\"]                  # list:  [ ]\nd = {\"first\": \"Benjamin\", \"last\": \"Goodrich\"}  # dict:  { key: value }\ns = {\"Benjamin\", \"Goodrich\"}                  # set:   { } without keys\ntype(t), type(l), type(d), type(s)\n#> (<class 'tuple'>, <class 'list'>, <class 'dict'>, <class 'set'>)",
    "comment": "**Containers** are objects that hold other objects.\n\n| Type | Brackets | Ordered? | Can change? | Named values? | Mixed types? | Closest in R |\n|---|---|---|---|---|---|---|\n| **list** | `[ ]` | yes | yes | no | yes | vector `c()` |\n| **dict** | `{k: v}` | no* | yes | yes (keys) | yes | named `list()` |\n| **tuple** | `( )` | yes | **no** | no | yes | |\n| **set** | `{ }` | no | \"yes\" | no | only hashable | `unique()` |\n\n*Dicts remember insertion order in modern Python, but you look things up by key, not position.\n\n**Watch out:** a Python **list** is like an R **vector**, and a Python **dict** is like an R **list**. The names are swapped.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-15-tuple",
    "label": "Tuples: ( ), fixed once made",
    "question": "",
    "code": "full_name = (\"Benjamin\", \"Goodrich\")\nfull_name[0]\n#> 'Benjamin'\nlen(full_name)\n#> 2\nfull_name[0] = \"Ben\"\n#> TypeError: 'tuple' object does not support item assignment",
    "comment": "A **tuple** has a fixed length and is essentially **immutable**: once it's made, you can't change, add or remove elements. Good when you never want it to change (coordinates, a first and last name).\n\nCreate it with **round parentheses**. Trying to change it gives `TypeError: 'tuple' object does not support item assignment`; use a list if you need to change it.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-15-list",
    "label": "Lists: [ ], len(), mixed types",
    "question": "",
    "code": "xy = [2, -2.35]\nlen(xy)\n#> 2\nfull_name = [\"Benjamin\", \"Goodrich\"]\ntype(full_name)\n#> <class 'list'>\nlen(full_name)\n#> 2",
    "comment": "A **list** is the everyday container. Create it with **square brackets**; `len()` gives its size, like `length()` in R.\n\nA list *can* hold different types (`[2, \"a\", True]`), but by convention a list usually holds one kind of thing.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-15-index",
    "label": "Indexing lists: [0] is the first element (beyond the slides)",
    "question": "",
    "code": "nums = [10, 20, 30, 40, 50]\nnums[0]          # first\n#> 10\nnums[-1]         # last\n#> 50\nnums[1:3]        # positions 1 and 2, not 3\n#> [20, 30]\nnums[:2]         # first two\n#> [10, 20]\nnums.append(60)  # add to the end (changes nums)\nnums\n#> [10, 20, 30, 40, 50, 60]\nnums[0] = 99     # lists can change\nnums\n#> [99, 20, 30, 40, 50, 60]",
    "comment": "**The biggest R-to-Python change:** counting starts at **0**, so `nums[0]` is the first element and `nums[1]` is the second.\n\n| Want | Python | R |\n|---|---|---|\n| first element | `nums[0]` | `nums[1]` |\n| last element | `nums[-1]` | `nums[length(nums)]` |\n| 2nd and 3rd | `nums[1:3]` | `nums[2:3]` |\n| first two | `nums[:2]` | `nums[1:2]` |\n| add to the end | `nums.append(60)` | `nums <- c(nums, 60)` |\n\n**A slice `[a:b]` includes `a` and stops before `b`.** So `nums[1:3]` is 2 elements, positions 1 and 2.\n\n**Watch out:** a negative index means something different. In R, `x[-1]` *drops* the first element; in Python, `nums[-1]` *is* the last one. Asking for a position past the end gives `IndexError: list index out of range`.\n\nNot in the Lecture 15 slides, but every later lecture uses it.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-15-listmath",
    "label": "Lists aren't vectors: + joins, * repeats (beyond the slides)",
    "question": "",
    "code": "[1, 2, 3] + [10, 20, 30]\n#> [1, 2, 3, 10, 20, 30]\n[1, 2, 3] * 2\n#> [1, 2, 3, 1, 2, 3]\nsum([1, 2, 3]) / len([1, 2, 3])   # the mean\n#> 2.0",
    "comment": "In R, `c(1, 2, 3) + c(10, 20, 30)` adds element by element. **A Python list doesn't do math**: `+` glues the lists together and `*` repeats them.\n\nFor R-style vector math you'll use **NumPy arrays** (Lecture 17): `np.array([1, 2, 3]) + np.array([10, 20, 30])` gives `[11, 22, 33]`. Until then, `sum()` and `len()` get you a mean.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-15-dict",
    "label": "Dictionaries: { key: value }, look up by name",
    "question": "",
    "code": "my_dict = {\"an integer\": 2, \"a bool\": -2.35 > 0, \"a list\": full_name}\nmy_dict[\"an integer\"]\n#> 2\nmy_dict[\"a list\"]\n#> ['Benjamin', 'Goodrich']\nmy_dict[\"a float\"] = 3.14     # add a new key\nmy_dict.keys()\n#> dict_keys(['an integer', 'a bool', 'a list', 'a float'])\nlen(my_dict)\n#> 4\nmy_dict[\"missing\"]\n#> KeyError: 'missing'",
    "comment": "A **dict** stores values under **keys** and you look them up by name, like the named elements of an R list.\n\n| Want | Python | R |\n|---|---|---|\n| make | `{\"a\": 1, \"b\": 2}` | `list(a = 1, b = 2)` |\n| get one | `d[\"a\"]` | `l$a` or `l[[\"a\"]]` |\n| add or change | `d[\"c\"] = 3` | `l$c <- 3` |\n| all names | `d.keys()` | `names(l)` |\n\nCreate it with **curly braces and colons**. The values don't need to be the same type: here an int, a bool and a list.\n\nAsking for a key that isn't there gives `KeyError: 'missing'`. Keys are case sensitive and must match exactly, spaces included.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-15-set",
    "label": "Sets: unique values, union, intersection, difference",
    "question": "",
    "code": "digits = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}\n{2, 2, 2, 1, 3, 3}\n#> {1, 2, 3}\neven_digits = {0, 2, 4, 6, 8}\nodd_digits = digits.difference(even_digits)\nodd_digits\n#> {1, 3, 5, 7, 9}\neven_digits.union(odd_digits)\n#> {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}\ndigits.intersection(even_digits)\n#> {0, 2, 4, 6, 8}\nset([3, 1, 3, 2, 1])        # remove duplicates from a list\n#> {1, 2, 3}\nlen(set([3, 1, 3, 2, 1]))   # how many unique values\n#> 3",
    "comment": "A **set** is an unordered collection of **unique** elements, like a set in math. Repeats disappear automatically. Create it with curly braces but **no keys** (no colons).\n\n| Python | R |\n|---|---|\n| `a.union(b)` | `union(a, b)` |\n| `a.intersection(b)` | `intersect(a, b)` |\n| `a.difference(b)` | `setdiff(a, b)` |\n| `set(my_list)` | `unique(x)` |\n| `len(set(my_list))` | `length(unique(x))` |\n\nSets have no order, so `s[0]` is an error: convert with `sorted(s)` or `list(s)` first.\n\n**Watch out:** `{}` on its own makes an empty **dict**, not a set. Use `set()` for an empty set.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-15-prac1",
    "label": "Practice 1 · Types and converting text to numbers",
    "question": "price = \"19.99\" and quantity = 3. Check both types, compute the total cost rounded to 2 decimals, and print it as the text \"Total: $59.97\".",
    "code": "price = \"19.99\"\nquantity = 3\ntype(price), type(quantity)\n#> (<class 'str'>, <class 'int'>)\ntotal = float(price) * quantity\nround(total, 2)\n#> 59.97\n\"Total: $\" + str(round(total, 2))\n#> 'Total: $59.97'",
    "comment": "Matches **Type coercion** and **Strings**. `price` is text (it's in quotes), so `price * quantity` would repeat the text three times. Convert with `float()` first, then `str()` to glue the number back into a sentence.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-15-prac2",
    "label": "Practice 2 · List indexing and a mean",
    "question": "scores = [88, 92, 79, 95, 60]. Get the first score, the last score, the 2nd through 4th scores and the number of scores. Add a score of 85, then compute the mean.",
    "code": "scores = [88, 92, 79, 95, 60]\nscores[0]                 # first\n#> 88\nscores[-1]                # last\n#> 60\nscores[1:4]               # 2nd through 4th\n#> [92, 79, 95]\nlen(scores)\n#> 5\nscores.append(85)\nsum(scores) / len(scores)\n#> 83.16666666666667",
    "comment": "Matches **Indexing lists**. Count from 0, and a slice stops *before* its end number: the 2nd through 4th elements are positions 1, 2 and 3, so `[1:4]`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-15-prac3",
    "label": "Practice 3 · A dictionary for one student",
    "question": "Make a dict with a student's name, graduation year and major. Look up the name, change the year, add a minor, and list the keys.",
    "code": "student = {\"name\": \"Emmy\", \"year\": 2028, \"major\": \"Financial Economics\"}\nstudent[\"name\"]\n#> 'Emmy'\nstudent[\"year\"] = 2027          # change a value\nstudent[\"minor\"] = \"Applied Statistics\"   # add a key\nstudent.keys()\n#> dict_keys(['name', 'year', 'major', 'minor'])\nlen(student)\n#> 4",
    "comment": "Matches **Dictionaries**. Changing and adding use the same syntax, `d[key] = value`: if the key exists it's replaced, if not it's added.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-15-prac4",
    "label": "Practice 4 · Sets: two class rosters",
    "question": "Two rosters: stat = Ana, Ben, Cara, Dev, Eli and econ = Ben, Dev, Fay, Gus. Who is in both classes, who is only in stat, and how many different students are there in total?",
    "code": "stat = {\"Ana\", \"Ben\", \"Cara\", \"Dev\", \"Eli\"}\necon = {\"Ben\", \"Dev\", \"Fay\", \"Gus\"}\nstat.intersection(econ)          # in both classes\n#> {'Dev', 'Ben'}\nstat.difference(econ)            # only in stat\n#> {'Ana', 'Eli', 'Cara'}\nstat.union(econ)                 # everyone\n#> {'Fay', 'Ben', 'Ana', 'Gus', 'Cara', 'Dev', 'Eli'}\nlen(stat.union(econ))\n#> 7",
    "comment": "Matches **Sets**. Sets print in no particular order, so your output may list the names in a different order. That's fine, the contents are the same.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-15-prac5",
    "label": "Practice 5 · Clean a messy name with string methods",
    "question": "raw = \"  emmy DAVIS \". Remove the extra spaces, capitalize it as \"Emmy Davis\", then pull out just the last name.",
    "code": "raw = \"  emmy DAVIS \"\nclean = raw.strip().title()\nclean\n#> 'Emmy Davis'\nclean.split(\" \")\n#> ['Emmy', 'Davis']\nclean.split(\" \")[1]          # last name\n#> 'Davis'\nlen(clean)\n#> 10",
    "comment": "Matches **Methods**. Methods can be chained left to right: `.strip()` removes the outer spaces, then `.title()` capitalizes each word. `.split(\" \")` returns a list, so `[1]` picks the second word.",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "py-16": {
  "type": "py",
  "num": "16",
  "title": "Indexing, copies and NumPy arrays",
  "date": "",
  "exams": [
   "Python Quiz"
  ],
  "topics": [
   "indexing",
   "insert",
   "update",
   "copy",
   "bool",
   "numpy",
   "np.array",
   "shape",
   "dtype",
   "random",
   "nan",
   "axis",
   "broadcasting",
   "views"
  ],
  "pdfs": [
   {
    "name": "Lecture16.qmd",
    "size": 9211,
    "type": "text/plain"
   }
  ],
  "notes": "Professor Goodrich's **Lecture16.qmd** (\"Indexing in Python\"; Lecture 17 on the course schedule, NumPy). The first half finishes containers (subsetting, changing, copying); the second half starts **NumPy**, which brings R-style vectors and matrices to Python. Every output below came from running the code; the random-number chunks set a seed so they're reproducible (the slides don't).\n\n**Textbook:** [Chapter 3](https://wesmckinney.com/book/python-builtin.html) (lists, dicts, copies) and [Chapter 4, NumPy Basics](https://wesmckinney.com/book/numpy-basics.html) of *Python for Data Analysis*.\n\n| R | Python / NumPy |\n|---|---|\n| `x[1]` | `x[0]` |\n| `y <- x` (a copy) | `y = x.copy()` (`y = x` is the **same** list) |\n| `c(1, 2, 3) * 10` | `np.array([1, 2, 3]) * 10` |\n| `matrix(1:6, ncol = 2, byrow = TRUE)` | `np.array([[1, 2], [3, 4], [5, 6]])` |\n| `dim(m)` | `m.shape` |\n| `m[3, 2]`, `m[, 1]` | `m[2, 1]`, `m[:, 0]` |\n| `m[m[, 1] < 2, ]` | `m[m[:, 0] < 2, :]` |\n| `rnorm(100)` | `np.random.normal(0, 1, 100)` |\n| `NA`, `is.na()` | `np.nan`, `np.isnan()` |\n| `apply(m, 2, sum)` | `m.sum(axis=0)` |\n| `t(m)`, `m %*% n` | `m.T`, `m @ n` |",
  "takeaways": [
   "Lists by position (from 0), dicts by key only.",
   ".insert(), .append(), .update() change the object in place and return None.",
   "y = x does NOT copy a list, dict or array: use .copy().",
   "Empty things (0, '', [], {}) are False.",
   "NumPy arrays do element-by-element math like R vectors; one type per array.",
   "[row, col] from 0; a bare : means all; filter rows with a True/False array.",
   "axis=0 gives one answer per column, axis=1 per row (opposite of R's apply).",
   "nan spreads through math; np.isnan() and np.nanmean() handle it.",
   "Broadcasting matches shapes: a 1-row array applies to every row.",
   "An array slice is a view: changing it changes the original."
  ],
  "updatedAt": "2026-11-05T03:30:00Z",
  "chunks": [
   {
    "id": "py-16-pos",
    "label": "Subsetting by position: [0], [1], [0:]",
    "question": "",
    "code": "full_name = [\"Benjamin\", \"Goodrich\"]\nfull_name[0]\n#> 'Benjamin'\nfull_name[1]\n#> 'Goodrich'\nfull_name[0:]      # from position 0 to the end\n#> ['Benjamin', 'Goodrich']",
    "comment": "A list or tuple is subset by position with **square brackets**, and **Python starts counting at 0** (R starts at 1).\n\n| Python | Means | R |\n|---|---|---|\n| `x[0]` | first | `x[1]` |\n| `x[1]` | second | `x[2]` |\n| `x[0:]` | position 0 to the end (everything) | `x` |\n| `x[1:]` | everything except the first | `x[-1]` |\n| `x[-1]` | last | `x[length(x)]` |\n\nA slice `[a:b]` stops **before** b; leave a number out to mean \"from the start\" or \"to the end\".",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-16-key",
    "label": "Subsetting a dict by key, not by position",
    "question": "",
    "code": "my_dict = {\"an integer\": 2, \"a bool\": -2.35 > 0, \"a list\": full_name}\nmy_dict[\"a list\"]\n#> ['Benjamin', 'Goodrich']\nmy_dict[0]\n#> KeyError: 0",
    "comment": "A `dict` is subset by **key**, never by position: `my_dict[0]` looks for a key that is the number 0, finds none, and gives `KeyError: 0`.\n\nLike `my_list[[\"a list\"]]` or `my_list$\"a list\"` in R, except R would also let you use a position.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-modify",
    "label": "Changing lists and dicts: .insert(), x[i] =, .update()",
    "question": "",
    "code": "full_name.insert(1, 'King')   # put 'King' at position 1; not possible with a tuple\nprint(full_name)\n#> ['Benjamin', 'King', 'Goodrich']\nfull_name[0] = \"Ben\"           # replace by position\nfull_name\n#> ['Ben', 'King', 'Goodrich']\nmy_dict.update({\"a float\": -2.35})   # add (or replace) keys\nmy_dict\n#> {'an integer': 2, 'a bool': False, 'a list': ['Ben', 'King', 'Goodrich'], 'a float': -2.35}",
    "comment": "Lists change by **position**, dicts by **key**:\n\n| Want | list | dict |\n|---|---|---|\n| replace one | `x[0] = \"Ben\"` | `d[\"a bool\"] = True` |\n| add | `x.append(v)` (end), `x.insert(i, v)` (at position i) | `d[\"new\"] = v` or `d.update({\"new\": v})` |\n\n`.insert(1, 'King')` puts the new value **at** position 1 and shifts the rest right.\n\n**Watch out:** `full_name` is inside `my_dict`, so `my_dict[\"a list\"]` now shows `['Ben', 'King', 'Goodrich']` too. It's the same list, not a copy (see **Shallow vs deep copies**).\n\nThese methods change the object **in place** and return nothing: `full_name = full_name.insert(1, 'King')` would leave `full_name` as `None`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-listmath",
    "label": "\"Math\" on containers: + joins lists, * on a dict fails",
    "question": "",
    "code": "full_name + full_name\n#> ['Ben', 'King', 'Goodrich', 'Ben', 'King', 'Goodrich']\n2 * my_dict      # a dict has no order to repeat\n#> TypeError: unsupported operand type(s) for *: 'int' and 'dict'",
    "comment": "`+` on two lists **joins** them, and `*` repeats a list. A dict has no ordering, so `2 * my_dict` gives `TypeError: unsupported operand type(s) for *: 'int' and 'dict'`.\n\nFor real element-by-element math, use **NumPy arrays** (below).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-copy",
    "label": "Shallow vs. deep copies: y = x doesn't copy a list",
    "question": "",
    "code": "x = [1, -2, 3]\ny = x\ny[0] = 2\nprint(\"x is \", x)\n#> x is  [2, -2, 3]\nprint(\"y is \", y)\n#> y is  [2, -2, 3]\n\nx = [1, -2, 3]\ny = x.copy()\ny[0] = 2\nprint(\"x = \", x)\n#> x =  [1, -2, 3]\nprint(\"y = \", y)\n#> y =  [2, -2, 3]",
    "comment": "**What happened:** `y = x` doesn't make a new list. It gives the **same** list a second name, so changing `y` changes `x` too. **R does not behave like this:** in R, `y <- x` makes an independent copy.\n\n**To get a separate list, use `.copy()`** (or `list(x)` or `x[:]`). Then changing `y` leaves `x` alone.\n\nThis applies to anything that can change: lists, dicts, sets and NumPy arrays. Numbers and strings can't be changed in place, so `b = a` is always safe for them.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-16-bool",
    "label": "Checking for emptiness: empty values are False",
    "question": "",
    "code": "bool(-1)\n#> True\nbool(1e10)\n#> True\nbool(0)\n#> False\nbool('hello')\n#> True\nbool('')\n#> False\nbool(my_dict)\n#> True\nbool([])\n#> False\nbool({})\n#> False",
    "comment": "`bool()` turns **\"empty\" values into `False` and everything else into `True`**: `0`, `''`, `[]`, `{}` and `set()` are False; any other number, string or container is True. Most languages would throw an error here (like `int(\"abc\")`); Python treats it as a feature.\n\nThat's why you'll see code like:\n\n```python\nif my_list:          # \"if the list isn't empty\"\n    print(my_list[0])\n```\n\nIn R you'd write `if (length(my_list) > 0)`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-np-why",
    "label": "Why NumPy: arrays do math element by element",
    "question": "",
    "code": "num_list = [1, 2, 3]\nnum_list + num_list          # list: joins\n#> [1, 2, 3, 1, 2, 3]\n\nimport numpy as np\ndemo0 = np.array(num_list)\ndemo0 + demo0                # array: adds element by element\n#> array([2, 4, 6])\ndemo0 * 10\n#> array([10, 20, 30])\ndemo0.sum(), demo0.mean()\n#> (np.int64(6), np.float64(2.0))",
    "comment": "**NumPy** gives Python fast arrays and matrices: a data type (`np.array`) plus many functions that work very fast on it. Convention: `import numpy as np`, then everything starts with `np.`.\n\nA NumPy array behaves like an **R vector**: `demo0 + demo0` adds element by element, and `demo0 * 10` multiplies every element, like `c(1, 2, 3) * 10` in R.\n\nOutput shows `array([2, 4, 6])` and `np.int64(6)`: that's NumPy labeling its types. `print(demo0 + demo0)` shows just `[2 4 6]`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-16-np-2d",
    "label": "2D arrays (matrices): np.array([[...], [...]]) and .shape",
    "question": "",
    "code": "demo1 = np.array([[1, 2], [3, 4], [5, 6]])\ndemo1\n#> array([[1, 2],\n#>        [3, 4],\n#>        [5, 6]])\ndemo1.shape          # (rows, columns)\n#> (3, 2)",
    "comment": "A 2D array is a **matrix**: rows and columns, one basic value in each cell. Build it from a **list of lists**: each inner list becomes a **row** (stacked by rows).\n\n`.shape` gives `(rows, columns)`, like `dim()` in R. R version: `matrix(1:6, ncol = 2, byrow = TRUE)`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-16-np-random",
    "label": "Random numbers: np.random.normal(loc, scale, size)",
    "question": "",
    "code": "np.random.seed(2102)    # same numbers every run, like set.seed()\ndemo2 = np.random.normal(loc=0, scale=1, size=(100, 2))\ndemo2.shape\n#> (100, 2)\ndemo2[:3]               # first 3 rows\n#> array([[ 1.21924816, -1.42770921],\n#>        [ 1.51882467,  0.85776432],\n#>        [ 0.50809349,  0.32167986]])",
    "comment": "`np.random.normal(loc=mean, scale=sd, size=...)` is `rnorm()`: here 200 draws from Normal(0, 1), arranged as 100 rows × 2 columns.\n\n| NumPy | R |\n|---|---|\n| `np.random.normal(0, 1, size=100)` | `rnorm(100, 0, 1)` |\n| `np.random.seed(2102)` | `set.seed(2102)` |\n\nThe slides don't set a seed, so your numbers will differ from anyone else's unless you add `np.random.seed()` first.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-np-make",
    "label": "More constructors: np.zeros(), np.ones(), np.arange(), np.loadtxt()",
    "question": "",
    "code": "demo3 = np.zeros((3, 2))       # 3 x 2 of zeros\ndemo3\n#> array([[0., 0.],\n#>        [0., 0.],\n#>        [0., 0.]])\nnp.ones(4)\n#> array([1., 1., 1., 1.])\ndemo5 = np.arange(0, 1, 0.1)\nprint(demo5)                   # 1 itself is NOT included\n#> [0.  0.1 0.2 0.3 0.4 0.5 0.6 0.7 0.8 0.9]\nnp.arange(1, 11)               # like 1:10 in R\n#> array([ 1,  2,  3,  4,  5,  6,  7,  8,  9, 10])\n# demo4 = np.loadtxt(\"demo.csv\", delimiter=\",\")   # read a CSV of numbers",
    "comment": "| NumPy | Makes | R |\n|---|---|---|\n| `np.zeros((3, 2))` | 3×2 of 0s (note the double parentheses: the shape is a tuple) | `matrix(0, 3, 2)` |\n| `np.ones(4)` | four 1s | `rep(1, 4)` |\n| `np.arange(0, 1, 0.1)` | 0 to 1 by 0.1, **stopping before 1** | `seq(0, 0.9, by = 0.1)` |\n| `np.arange(1, 11)` | 1 to 10 | `1:10` |\n| `np.loadtxt(\"demo.csv\", delimiter=\",\")` | read a numeric CSV from your working directory | `read.csv()` |\n\nSame rule as slicing: the top value isn't included.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-np-dtype",
    "label": "Arrays are homogeneous: .dtype and .shape",
    "question": "",
    "code": "demo2.dtype\n#> dtype('float64')\ndemo2.shape\n#> (100, 2)\nnp.array([1, 2, 3]).dtype\n#> dtype('int64')\nnp.array([1, 2.5]).dtype       # one decimal makes them all floats\n#> dtype('float64')\nnp.array([1, \"a\"])             # one string makes them all strings\n#> array(['1', 'a'], dtype='<U21')",
    "comment": "**Every element of a NumPy array has the same type**, unlike lists, dicts and tuples. That restriction is what makes arrays so fast.\n\n- `.dtype` is the element type: `int64`, `float64`, `bool` or a string type like `<U21`.\n- `.shape` is `(rows, columns)`.\n\nLike an R vector, a mix gets converted to the most general type: `c(1, \"a\")` in R becomes all character too.\n\n`.dtype` and `.shape` have **no parentheses**: they're attributes (stored facts), not methods.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-np-index",
    "label": "Subsetting arrays by position: [row, col]",
    "question": "",
    "code": "demo1\n#> array([[1, 2],\n#>        [3, 4],\n#>        [5, 6]])\ndemo1[2, 1]      # 3rd row, 2nd column\n#> np.int64(6)\ndemo1[1:, 1]     # rows 2 to the end, 2nd column\n#> array([4, 6])\ndemo1[:1, 0]     # first row only, 1st column\n#> array([1])\ndemo1[:, 0]      # every row, 1st column\n#> array([1, 3, 5])\ndemo1[0, :]      # 1st row, every column\n#> array([1, 2])",
    "comment": "Same square brackets, now with **`[row, column]`**, counting from 0:\n\n| NumPy | Means | R |\n|---|---|---|\n| `demo1[2, 1]` | row 3, column 2 | `demo1[3, 2]` |\n| `demo1[:, 0]` | column 1 | `demo1[, 1]` |\n| `demo1[0, :]` | row 1 | `demo1[1, ]` |\n| `demo1[1:, 1]` | rows 2 to end, column 2 | `demo1[2:3, 2]` |\n\nA bare `:` means \"all\" (where R leaves the spot empty). `[:1, 0]` stops before row 1, so it's just row 0.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-16-np-boolidx",
    "label": "Subsetting arrays by bool: keep rows that meet a condition",
    "question": "",
    "code": "small_col1 = demo1[:, 0] < 2      # True/False for each row\nsmall_col1\n#> array([ True, False, False])\ndemo1[small_col1, :]              # rows where column 1 < 2\n#> array([[1, 2]])\ndemo1[demo1[:, 1] > 3, :]         # rows where column 2 > 3, in one step\n#> array([[3, 4],\n#>        [5, 6]])",
    "comment": "Put a True/False array where the row number goes, and you keep the rows that are `True`. The bool array must have one value per row.\n\nR version: `demo1[demo1[, 1] < 2, ]`. Same idea as `filter()` in dplyr.\n\nCombine conditions with `&` and `|` and **parentheses**: `demo1[(demo1[:, 0] > 1) & (demo1[:, 1] < 6), :]`. Inside NumPy, `and`/`or` don't work on arrays.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-16-np-special",
    "label": "Special values: np.inf and np.nan",
    "question": "",
    "code": "1 / np.inf\n#> 0.0\n2 + np.inf\n#> inf\nnp.inf - np.inf          # undefined, so nan\n#> nan\n\nnp.nan * 2\n#> nan\nnp.nan + 1\n#> nan\nnan_demo = [2, np.nan, 5, -3]\nmax(nan_demo)            # built-in max: unreliable with nan\n#> 5\nnp.max(nan_demo)         # NumPy: nan spreads\n#> np.float64(nan)\nnp.nanmax(nan_demo)      # skip the nan\n#> np.float64(5.0)\nnp.isnan(nan_demo)\n#> array([False,  True, False, False])",
    "comment": "| NumPy | Means | R |\n|---|---|---|\n| `np.inf` | infinity | `Inf` |\n| `np.nan` | missing / not a number | `NA` / `NaN` |\n| `np.isnan(x)` | which are missing | `is.na(x)` |\n| `np.nanmax(x)`, `np.nanmean(x)` | ignore missing | `max(x, na.rm = TRUE)` |\n\n**Any math with `nan` gives `nan`**, like `NA` in R, so missing values are obvious.\n\n**Watch out:** the slide says built-in `max()` ignores nans, but it only works here by luck: `max()` compares in order and every comparison with nan is False, so the result depends on where the nan sits (`max([np.nan, 2, 5])` gives `nan`). Use `np.nanmax()` when you mean \"ignore missing\".",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-np-methods",
    "label": "Common methods: .reshape(), .sum(), .T, .dot()",
    "question": "",
    "code": "demo1.reshape(2, 3)       # same 6 numbers, 2 rows x 3 columns (filled by row)\n#> array([[1, 2, 3],\n#>        [4, 5, 6]])\ndemo1.reshape(2, -1)      # -1: NumPy works out the 3\n#> array([[1, 2, 3],\n#>        [4, 5, 6]])\ndemo1.sum()\n#> np.int64(21)\ndemo1.T                   # transpose\n#> array([[1, 3, 5],\n#>        [2, 4, 6]])\ndemo1.T.dot(demo1)        # matrix product, chained\n#> array([[35, 44],\n#>        [44, 56]])",
    "comment": "| NumPy | Does | R |\n|---|---|---|\n| `a.reshape(2, 3)` | new shape, same values, read and filled **row by row** | `matrix(t(a), 2, 3, byrow = TRUE)` |\n| `a.reshape(2, -1)` | \"-1\": figure out that dimension so no data is lost | |\n| `a.sum()` | total of everything | `sum(a)` |\n| `a.T` | transpose | `t(a)` |\n| `a.dot(b)` | matrix multiplication | `a %*% b` |\n\n**Notice the order:** NumPy fills row by row; R's `matrix()` fills column by column unless you say `byrow = TRUE`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-np-funcs",
    "label": "Other NumPy functions: matmul, hstack/vstack, isnan, where, logical_not",
    "question": "",
    "code": "np.matmul(demo1.T, demo1)            # same as demo1.T @ demo1\n#> array([[35, 44],\n#>        [44, 56]])\nnp.hstack([np.array([1, 2]), np.array([3, 4])])\n#> array([1, 2, 3, 4])\nnp.vstack([np.array([1, 2]), np.array([3, 4])])\n#> array([[1, 2],\n#>        [3, 4]])\nnp.isinf(np.array([1, np.inf]))\n#> array([False,  True])\nnp.where(np.array([1, 2, 3]) > 2)    # positions that are True\n#> (array([2]),)\nnp.logical_not(np.array([True, False]))\n#> array([False,  True])",
    "comment": "| NumPy | Does | R |\n|---|---|---|\n| `np.matmul(a, b)` or `a @ b` | matrix multiplication | `a %*% b` |\n| `np.hstack([a, b])` | join side by side | `c(a, b)` / `cbind()` |\n| `np.vstack([a, b])` | stack as rows | `rbind(a, b)` |\n| `np.isnan()`, `np.isinf()` | find nan / inf | `is.na()`, `is.infinite()` |\n| `np.where(cond)` | positions where True | `which(cond)` |\n| `np.logical_not(b)` | flip True/False | `!b` |\n\n`np.where()` gives **0-based** positions: `(array([2]),)` means position 2, the third element.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-np-apply",
    "label": "Summaries by column or row: np.apply_along_axis() and axis=",
    "question": "Column means, column sums, row means or row totals of a NumPy array (like colMeans, colSums, rowSums or apply in R).",
    "code": "col_sum = np.apply_along_axis(np.sum, 0, demo2)\nprint(col_sum)                      # one total per column\n#> [ 9.79243281 -3.19837817]\ndemo2.sum(axis=0)                   # same thing, shorter\n#> array([ 9.79243281, -3.19837817])\ndemo2.mean(axis=0)                  # column means\n#> array([ 0.09792433, -0.03198378])\nnp.apply_along_axis(np.sum, 1, demo2)[:5]   # row totals (first 5)\n#> array([-0.20846105,  2.37658899,  0.82977335,  0.43956971,  0.30391348])",
    "comment": "Same summary for every column or row, without a loop: like `apply(X, 2, sum)` in R.\n\n**Which axis is which?** `.shape` is `(rows, columns)`: position **0 is rows**, so `axis=0` works **down** the rows and gives **one answer per column**. `axis=1` gives one answer per row.\n\n| NumPy | R |\n|---|---|\n| `np.apply_along_axis(np.sum, 0, X)` or `X.sum(axis=0)` | `apply(X, 2, sum)` / `colSums(X)` |\n| `X.mean(axis=0)` | `colMeans(X)` |\n| `np.apply_along_axis(np.sum, 1, X)` | `apply(X, 1, sum)` / `rowSums(X)` |\n\n**Watch out:** the axis numbers are the **opposite** of R's `MARGIN` (R uses 1 = rows, 2 = columns).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-16-np-broadcast",
    "label": "Broadcasting: arrays with numbers, rows and columns",
    "question": "",
    "code": "demo1 = np.array([[1, 2], [3, 4], [5, 6]])\ndemo1 - 2                              # number: applied to every element\n#> array([[-1,  0],\n#>        [ 1,  2],\n#>        [ 3,  4]])\ndemo1 * np.array([[1, 2]])             # one row (1 x 2): applied to every row\n#> array([[ 1,  4],\n#>        [ 3,  8],\n#>        [ 5, 12]])\ndemo1 - np.array([[1], [3], [5]])      # one column (3 x 1): applied to every column\n#> array([[0, 1],\n#>        [0, 1],\n#>        [0, 1]])\ndemo1 - np.array([1, 2, 3])            # wrong shape: error\n#> ValueError: operands could not be broadcast together with shapes (3,2) (3,) ",
    "comment": "**Broadcasting** is how NumPy combines arrays of different sizes, much faster than a loop:\n\n- **Array with a single number:** the number is used on every element.\n- **Array with a 1-row or 1-column array** whose other dimension matches: the small one is repeated until it's the same size. A `1 × 2` row multiplies every row; a `3 × 1` column subtracts from every column.\n- **Shapes that don't fit** give `ValueError: operands could not be broadcast together`. Check `.shape` on both.\n\nR just recycles a vector down the columns; NumPy matches **shapes**, which is easier to predict. A common use is subtracting each column's mean: `demo2 - demo2.mean(axis=0)`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-np-view",
    "label": "Copy behavior: an array slice is a view, a list slice is a copy",
    "question": "",
    "code": "arr_orig = np.array([1, 2, 3, 4])\narr_slice = arr_orig[1:3]   # a view: shares data with arr_orig\narr_slice[0] = 99\nprint(arr_orig)             # the original changed!\n#> [ 1 99  3  4]\n\nlist_orig = [1, 2, 3, 4]\nlist_slice = list_orig[1:3] # a copy\nlist_slice[0] = 99\nprint(list_orig)            # unchanged\n#> [1, 2, 3, 4]\n\narr1 = np.array([1, 2, 3])\narr_copy = arr1.copy()      # a real (deep) copy\narr_copy[0] = 99\nprint(arr1)                 # unchanged\n#> [1 2 3]",
    "comment": "NumPy saves memory by making a slice a **view** of the same data, so changing the slice changes the original. It's a design choice that's the source of many bugs.\n\n| Code | Separate copy? |\n|---|---|\n| `y = x` (list or array) | **no**, same object |\n| `x[1:3]` on a **list** | yes |\n| `x[1:3]` on an **array** | **no**, a view |\n| `x.copy()` | **yes** |\n\n**Rule:** if you're going to change part of an array and still need the original, use `.copy()`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-prac1",
    "label": "Practice 1 · Edit a lineup list without wrecking the original",
    "question": "lineup = [\"Ana\", \"Ben\", \"Cara\", \"Dev\"]. Get the first, last, and 2nd–3rd players. Make a new lineup that inserts Eli at position 2 and replaces the first player with Fay, without changing the original list.",
    "code": "lineup = [\"Ana\", \"Ben\", \"Cara\", \"Dev\"]\nlineup[0]                  # leadoff hitter\n#> 'Ana'\nlineup[-1]\n#> 'Dev'\nlineup[1:3]                # 2nd and 3rd\n#> ['Ben', 'Cara']\nnew_lineup = lineup.copy() # NOT new_lineup = lineup\nnew_lineup.insert(2, \"Eli\")\nnew_lineup[0] = \"Fay\"\nlineup\n#> ['Ana', 'Ben', 'Cara', 'Dev']\nnew_lineup\n#> ['Fay', 'Ben', 'Eli', 'Cara', 'Dev']",
    "comment": "Matches **Subsetting by position**, **.insert()** and **Shallow vs deep copies**. With `new_lineup = lineup` instead of `.copy()`, the original lineup would change too. Try it to see.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-prac2",
    "label": "Practice 2 · Update a dict and check for empty values",
    "question": "Make a dict of pitching stats with name, wins = 12, saves = 0 and an empty notes string. Use .update() to set wins to 13 and add an era of 1.85. Which values count as False? What happens with stats[1]?",
    "code": "stats = {\"name\": \"Emmy\", \"wins\": 12, \"saves\": 0, \"notes\": \"\"}\nstats.update({\"wins\": 13, \"era\": 1.85})\nstats\n#> {'name': 'Emmy', 'wins': 13, 'saves': 0, 'notes': '', 'era': 1.85}\nbool(stats[\"saves\"]), bool(stats[\"notes\"]), bool(stats)\n#> (False, False, True)\nstats[1]\n#> KeyError: 1",
    "comment": "Matches **Subsetting by key**, **.update()** and **Checking for emptiness**. `.update()` replaces `wins` and adds `era`. `0` and `\"\"` are \"empty\" so they're `False`; a dict with anything in it is `True`. `stats[1]` is a KeyError because dicts have no positions.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-prac3",
    "label": "Practice 3 · A score matrix: shape, columns, filtering, curving",
    "question": "scores is 4 students × 3 exams. Find its shape, everyone's exam 2 scores, student 3's scores, the average for each exam and each student, the students who scored above 80 on exam 1, and add a 5-point curve to exam 3 only.",
    "code": "import numpy as np\nscores = np.array([[88, 92, 79],\n                   [95, 85, 91],\n                   [70, 68, 75],\n                   [82, 90, 88]])     # 4 students x 3 exams\nscores.shape\n#> (4, 3)\nscores[:, 1]                         # exam 2 for everyone\n#> array([92, 85, 68, 90])\nscores[2, :]                         # student 3's exams\n#> array([70, 68, 75])\nscores.mean(axis=0)                  # average per exam\n#> array([83.75, 83.75, 83.25])\nscores.mean(axis=1)                  # average per student\n#> array([86.33333333, 90.33333333, 71.        , 86.66666667])\nscores[scores[:, 0] > 80, :]         # students who got > 80 on exam 1\n#> array([[88, 92, 79],\n#>        [95, 85, 91],\n#>        [82, 90, 88]])\ncurved = scores + np.array([[0, 0, 5]])   # +5 on exam 3 only\ncurved\n#> array([[88, 92, 84],\n#>        [95, 85, 96],\n#>        [70, 68, 80],\n#>        [82, 90, 93]])",
    "comment": "Matches **2D arrays**, **[row, col]**, **subsetting by bool**, **axis=** and **broadcasting**. `axis=0` gives one number per **column** (exam); `axis=1` one per **row** (student). The `1 × 3` array adds 0, 0 and 5 to every row.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-prac4",
    "label": "Practice 4 · Simulate normal draws",
    "question": "Draw 10,000 values from Normal(0, 1) with seed 1. Check the mean and standard deviation, and find the proportion above 1.96 and the proportion more than 1.96 away from 0.",
    "code": "import numpy as np\nnp.random.seed(1)\nz = np.random.normal(loc=0, scale=1, size=10000)\nz.shape\n#> (10000,)\nround(z.mean(), 3), round(z.std(), 3)\n#> (np.float64(0.01), np.float64(0.999))\nnp.mean(z > 1.96)               # proportion above 1.96 (about 0.025)\n#> np.float64(0.0263)\nnp.mean(np.abs(z) > 1.96)       # both tails (about 0.05)\n#> np.float64(0.0508)",
    "comment": "Matches **np.random.normal()**. Like in R, the mean of a True/False array is the proportion of Trues, so `np.mean(z > 1.96)` is `mean(z > 1.96)`. With 10,000 draws the answers land close to the theory: 2.5% in one tail, 5% in both.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-16-prac5",
    "label": "Practice 5 · Fix the view bug",
    "question": "temps has one missing value. Take the first three temperatures and set the missing one to 0 without changing temps, then count the missing values in temps and take the mean ignoring them.",
    "code": "import numpy as np\ntemps = np.array([68.0, 71.5, np.nan, 74.2, 70.1])\n# Bug: first3 = temps[:3] is a view, so editing it edits temps\nfirst3 = temps[:3].copy()\nfirst3[2] = 0\ntemps                          # unchanged thanks to .copy()\n#> array([68. , 71.5,  nan, 74.2, 70.1])\nnp.isnan(temps).sum()          # how many missing\n#> np.int64(1)\nnp.nanmean(temps)              # mean ignoring the missing value\n#> np.float64(70.94999999999999)",
    "comment": "Matches **Copy behavior** and **np.nan**. Without `.copy()`, setting `first3[2] = 0` would also put a 0 into `temps`, quietly replacing the missing value. `np.isnan(temps).sum()` counts missing values, like `sum(is.na(x))` in R.",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "py-17": {
  "type": "py",
  "num": "17",
  "title": "pandas: Series, Categoricals and DataFrames (plus NumPy review)",
  "date": "",
  "exams": [
   "Python Quiz"
  ],
  "topics": [
   "pandas",
   "series",
   "index",
   "iloc",
   "value_counts",
   "categorical",
   "factor",
   "codes",
   "categories",
   "dataframe",
   "mtcars",
   "statsmodels",
   "shape",
   "size",
   "columns",
   "dtypes"
  ],
  "pdfs": [
   {
    "name": "Lecture17 slides - Indexing in NumPy and pandas.html",
    "size": 3608187,
    "type": "text/html"
   }
  ],
  "notes": "Professor Goodrich's slides **Lecture17.html** (\"Indexing in NumPy\"). The title is misleading: the **first half repeats Py 16** almost word for word (NumPy indexing, `inf`/`nan`, `reshape`, `apply_along_axis`, broadcasting, views vs. copies). That material is already explained, with practice, in **Py 16**, so it isn't repeated here. This entry covers what's new: **pandas**, Python's version of R data frames. Every output below came from running the code (pandas 3.0, NumPy 2.5).\n\n**Two slide claims are wrong:**\n- \"`max()`/`min()` ignore nans\": only true by luck of where the nan sits. Explained in Py 16 → *Special values*.\n- \"Since a Categorical is a Series\": it isn't (`isinstance(educ, pd.Series)` is `False`). See *A Categorical is not a Series* below.\n\n**Python ↔ R, the slide's summary:**\n\n| R | Python |\n|---|---|\n| named `list` | `dict` |\n| numeric `vector` / `matrix` / `array` | `np.array` (NumPy) |\n| `vector` with names, any type | `pd.Series` (pandas) |\n| `factor` | `pd.Categorical` (pandas) |\n| `data.frame` | `pd.DataFrame` (pandas) |\n\n**pandas 2 vs 3:** if your RStudio has pandas 2.x, text shows as `dtype: object` where these outputs say `str`. Nothing else here changes. Check with `pd.__version__`.\n\n**Textbook:** [Chapter 5, Getting Started with pandas](https://wesmckinney.com/book/pandas-basics.html) of *Python for Data Analysis* (Series and DataFrame), and section 7.5, *Categorical Data*, of [Chapter 7](https://wesmckinney.com/book/data-cleaning.html).",
  "takeaways": [
   "Lecture 17's NumPy half repeats Py 16: study it there.",
   "pd.Series = values with labels (R named vector); obj[\"a\"] by label, obj.iloc[0] by position.",
   "Several labels need a list: obj[[\"c\", \"a\"]].",
   ".value_counts() is table(), sorted most common first.",
   "pd.Categorical = factor; from_codes counts from 0; ordered=True allows < and >.",
   "No arithmetic on a Categorical, and no new values unless they're already categories.",
   "A Categorical is NOT a Series (slide error); a Series can hold categorical values.",
   "pd.DataFrame({...}) = data.frame(); all columns the same length, types can differ.",
   ".shape is (rows, cols); .size is rows × cols, not the number of rows.",
   "Attributes (.shape, .columns, .dtypes, .index) take no parentheses."
  ],
  "updatedAt": "2026-11-09T19:30:00Z",
  "chunks": [
   {
    "id": "py-17-import",
    "label": "import pandas as pd: the data-frame package",
    "question": "",
    "code": "import pandas as pd\nimport numpy as np",
    "comment": "**pandas** is the package that gives Python R-style data frames. Convention: `import pandas as pd`, then everything starts with `pd.`, the same way NumPy uses `np.`.\n\npandas is built on NumPy: every column of a DataFrame is a NumPy array underneath, so the NumPy rules from Py 16 (types, `nan`, True/False filtering) still apply.\n\nIn RStudio, a `{python}` chunk or a `.py` file needs pandas installed once: `reticulate::py_install(\"pandas\")` from the R console.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-17-series",
    "label": "A Series: values with labels, obj2[\"a\"] and obj2[[\"c\", \"a\"]]",
    "question": "",
    "code": "obj2 = pd.Series([4, 7, -5, 3], index=[\"d\", \"b\", \"a\", \"c\"])\nobj2\n#> d    4\n#> b    7\n#> a   -5\n#> c    3\n#> dtype: int64\nobj2[\"a\"]                # look up by label\n#> np.int64(-5)\nobj2[\"d\"] = 6            # change by label\nobj2[[\"c\", \"a\", \"d\"]]    # several labels: a LIST inside the brackets\n#> c    3\n#> a   -5\n#> d    6\n#> dtype: int64",
    "comment": "A **Series** is a one-dimensional column of values where **each value has a label** (the *index*). It's like a named vector in R: `c(d = 4, b = 7, a = -5, c = 3)`. Unlike a NumPy array, the values don't have to be numbers.\n\n| pandas | Means | R |\n|---|---|---|\n| `obj2[\"a\"]` | the value labeled a | `obj2[\"a\"]` |\n| `obj2[\"d\"] = 6` | change by label | `obj2[\"d\"] <- 6` |\n| `obj2[[\"c\", \"a\", \"d\"]]` | several labels, in that order | `obj2[c(\"c\", \"a\", \"d\")]` |\n\n**Watch out:** for several labels you need **two** sets of brackets. The outer `[ ]` subsets; the inner `[ ]` is a Python **list** of labels (Python's `c()`). `obj2[\"c\", \"a\"]` is a KeyError.\n\nThe printout shows labels on the left, values on the right, and the `dtype` at the bottom.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-17-series-more",
    "label": "More Series basics: .index, .values, .iloc[], filtering (beyond the slides)",
    "question": "",
    "code": "obj2.index\n#> Index(['d', 'b', 'a', 'c'], dtype='str')\nobj2.values              # the plain NumPy array underneath\n#> array([ 6,  7, -5,  3])\nobj2.iloc[0]             # by position: first element\n#> np.int64(6)\nobj2[obj2 > 0]           # filter with True/False, like NumPy\n#> d    6\n#> b    7\n#> c    3\n#> dtype: int64\nobj2 * 2                 # math keeps the labels\n#> d    12\n#> b    14\n#> a   -10\n#> c     6\n#> dtype: int64",
    "comment": "*Not on the slides, but you'll need it right away:*\n\n| pandas | Gives | R |\n|---|---|---|\n| `obj2.index` | the labels | `names(obj2)` |\n| `obj2.values` | the values as a NumPy array | `unname(obj2)` |\n| `obj2.iloc[0]` | **by position**, from 0 | `obj2[1]` |\n| `obj2[obj2 > 0]` | keep values meeting a condition | `obj2[obj2 > 0]` |\n| `obj2 * 2` | math on every value, labels kept | `obj2 * 2` |\n\n**Labels vs positions:** `[\"a\"]` uses labels; `.iloc[0]` uses positions. Don't write `obj2[0]` on a Series with text labels: it's ambiguous, and newer pandas treats the 0 as a label and gives a KeyError. Use `.iloc` whenever you mean a position.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-17-race",
    "label": "A Series of text and .value_counts()",
    "question": "",
    "code": "race = pd.Series([\"black\", \"white\", \"white\", \"hispanic\", \"black\", \"other\"])\nrace.value_counts()\n#> black       2\n#> white       2\n#> hispanic    1\n#> other       1\n#> Name: count, dtype: int64\nrace.value_counts(normalize=True)   # proportions instead of counts\n#> black       0.333333\n#> white       0.333333\n#> hispanic    0.166667\n#> other       0.166667\n#> Name: proportion, dtype: float64",
    "comment": "A Series can hold **text**, which a NumPy array of numbers can't do well. With no `index=`, pandas labels the values 0, 1, 2, …\n\n`.value_counts()` counts each distinct value, **most common first**: R's `table(race)`, sorted. `normalize=True` gives proportions instead, like `prop.table(table(race))`.\n\nThe slide's point: storing categories as plain text works for many things (\"many, but not all, functions\"). For a fixed set of levels with an order, use a **Categorical** (next).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-17-cat",
    "label": "pd.Categorical: Python's factor, built from codes",
    "question": "",
    "code": "educ = pd.Categorical.from_codes([0, 2, 1, 3, 1, 4],\n                                 categories=[\"No HS\", \"HS\", \"Some College\", \"College\", \"Graduate\"],\n                                 ordered=True)   # optional\neduc\n#> ['No HS', 'Some College', 'HS', 'College', 'HS', 'Graduate']\n#> Categories (5, str): ['No HS' < 'HS' < 'Some College' < 'College' < 'Graduate']\neduc + 1\n#> TypeError: unsupported operand type(s) for +: 'Categorical' and 'int'",
    "comment": "A **Categorical** is R's **factor**: a fixed set of allowed values (*categories*, R's *levels*), each stored as a small integer **code**.\n\n`pd.Categorical.from_codes(codes, categories=...)` builds it from the codes: code **0** means the **first** category (\"No HS\"), 2 means the third (\"Some College\"), and so on. It's 0-based, while R's codes start at 1.\n\n| pandas | R |\n|---|---|\n| `pd.Categorical.from_codes([0, 2, 1], categories=[...])` | `factor(c(1, 3, 2), labels = c(...))` |\n| `ordered=True` | `factor(..., ordered = TRUE)` |\n| printout `'No HS' < 'HS' < ...` | `Levels: No HS < HS < ...` |\n\n**Arithmetic isn't defined:** `educ + 1` is a TypeError, because adding 1 to \"College\" means nothing. R gives a warning and `NA` for the same thing.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-17-cat-aux",
    "label": "Working with a Categorical: .categories, .codes, indexing, assigning",
    "question": "",
    "code": "educ.categories\n#> Index(['No HS', 'HS', 'Some College', 'College', 'Graduate'], dtype='str')\neduc.codes\n#> array([0, 2, 1, 3, 1, 4], dtype=int8)\neduc[2]\n#> 'HS'\neduc[2] = \"No HS\"        # allowed: \"No HS\" is one of the categories\neduc\n#> ['No HS', 'Some College', 'No HS', 'College', 'HS', 'Graduate']\n#> Categories (5, str): ['No HS' < 'HS' < 'Some College' < 'College' < 'Graduate']\neduc[0] = \"PhD\"          # not a category\n#> TypeError: Cannot setitem on a Categorical with a new category (PhD), set the categories first\neduc > \"HS\"              # ordered=True allows comparisons\n#> array([False,  True, False,  True, False,  True])",
    "comment": "| pandas | Gives | R |\n|---|---|---|\n| `educ.categories` | the allowed values, in order | `levels(educ)` |\n| `educ.codes` | the integer behind each value (from 0) | `as.integer(educ)` (from 1) |\n| `educ[2]` | the third value | `educ[3]` |\n| `educ[2] = \"No HS\"` | change one value | `educ[3] <- \"No HS\"` |\n\nYou can only assign values that are **already categories**. `educ[0] = \"PhD\"` fails with `TypeError: Cannot setitem on a Categorical with a new category (PhD), set the categories first`. In R this gives a warning and an `NA` instead.\n\n*Beyond the slides:* because `ordered=True`, comparisons like `educ > \"HS\"` work and give a True/False array, the same as an ordered factor in R. Without `ordered=True` that comparison is an error.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-17-cat-series",
    "label": "A Categorical is not a Series (slide correction) and .astype(\"category\")",
    "question": "",
    "code": "isinstance(educ, pd.Series)          # the slide says it is; it isn't\n#> False\nrace_cat = race.astype(\"category\")   # a Series whose values are categorical\nrace_cat.dtype\n#> CategoricalDtype(categories=['black', 'hispanic', 'other', 'white'], ordered=False, categories_dtype=str)\nrace_cat.cat.categories\n#> Index(['black', 'hispanic', 'other', 'white'], dtype='str')",
    "comment": "**The slide says \"Since a Categorical is a Series, you can index (or assign to) it.\" That's wrong.** `pd.Categorical` is its own array type; `isinstance(educ, pd.Series)` is `False`. You can index and assign to it because it behaves like an array, not because it's a Series.\n\nThe connection: a **Series can hold categorical values**. That happens when\n- you put a Categorical into a DataFrame or `pd.Series(educ)`, or\n- you convert a text Series with `race.astype(\"category\")` (R's `factor(race)`).\n\nThe Series then has `dtype: category`, and its categorical tools are under `.cat`: `race_cat.cat.categories` is `levels()`. Categories made this way are sorted alphabetically, like R's `factor()`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-17-df",
    "label": "pd.DataFrame({...}): a data frame from a dict of columns",
    "question": "",
    "code": "people = pd.DataFrame({\"race\": race, \"educ\": educ})\npeople\n#>        race          educ\n#> 0     black         No HS\n#> 1     white  Some College\n#> 2     white         No HS\n#> 3  hispanic       College\n#> 4     black            HS\n#> 5     other      Graduate\npeople.dtypes\n#> race         str\n#> educ    category\n#> dtype: object",
    "comment": "A **DataFrame** is a table: like a **dict** whose values are columns that all have the **same length**. Since a dict can hold different types, so can a DataFrame: here `race` is text and `educ` is categorical.\n\n| pandas | R |\n|---|---|\n| `pd.DataFrame({\"race\": race, \"educ\": educ})` | `data.frame(race = race, educ = educ)` |\n| `.dtypes` | `str(df)` / `sapply(df, class)` |\n\nThe left column (0 to 5) is the **index**, the row labels. If every column has the same type, a DataFrame is conceptually a 2D NumPy array.\n\n**Watch out:** columns of different lengths give `ValueError: All arrays must be of the same length` (R: `arguments imply differing number of rows`).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-17-mtcars",
    "label": "Loading mtcars with statsmodels: get_rdataset()",
    "question": "",
    "code": "import statsmodels.api as sm\nmtcars = sm.datasets.get_rdataset(\"mtcars\", \"datasets\").data\nmtcars.head()            # first 5 rows; just mtcars prints all 32\n#>                     mpg  cyl   disp   hp  drat     wt   qsec  vs  am  gear  carb\n#> rownames                                                                        \n#> Mazda RX4          21.0    6  160.0  110  3.90  2.620  16.46   0   1     4     4\n#> Mazda RX4 Wag      21.0    6  160.0  110  3.90  2.875  17.02   0   1     4     4\n#> Datsun 710         22.8    4  108.0   93  3.85  2.320  18.61   1   1     4     1\n#> Hornet 4 Drive     21.4    6  258.0  110  3.08  3.215  19.44   1   0     3     1\n#> Hornet Sportabout  18.7    8  360.0  175  3.15  3.440  17.02   0   0     3     2",
    "comment": "`sm.datasets.get_rdataset(\"mtcars\", \"datasets\")` downloads R's built-in `mtcars` (package `datasets`); `.data` is the DataFrame. It needs **statsmodels** installed (`reticulate::py_install(\"statsmodels\")`) and an internet connection.\n\nThe car names became the **index** (labeled `rownames`), like R's row names. `.head()` shows the first 5 rows (R's `head()`); typing `mtcars` alone shows all 32.\n\n*In RStudio you can also skip the download:* R's `mtcars` is available in Python as `r.mtcars` through reticulate.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-17-attrs",
    "label": "DataFrame attributes: .shape, .size, .index, .columns, .axes, .dtypes",
    "question": "How many rows and columns does a DataFrame have, what are its column names and types (like dim, nrow, names, str in R)?",
    "code": "mtcars.shape\n#> (32, 11)\nmtcars.size              # rows x columns = number of cells\n#> 352\nmtcars.index[:4]         # row labels (first 4)\n#> Index(['Mazda RX4', 'Mazda RX4 Wag', 'Datsun 710', 'Hornet 4 Drive'], dtype='str', name='rownames')\nmtcars.columns\n#> Index(['mpg', 'cyl', 'disp', 'hp', 'drat', 'wt', 'qsec', 'vs', 'am', 'gear', 'carb'], dtype='str')\nlen(mtcars.axes)         # .axes is [index, columns]\n#> 2\nmtcars.dtypes\n#> mpg     float64\n#> cyl       int64\n#> disp    float64\n#> hp        int64\n#> drat    float64\n#> wt      float64\n#> qsec    float64\n#> vs        int64\n#> am        int64\n#> gear      int64\n#> carb      int64\n#> dtype: object\nmtcars.attrs\n#> {}\nmtcars.flags\n#> <Flags(allows_duplicate_labels=True)>",
    "comment": "All of these are attributes: **no parentheses**.\n\n| pandas | Gives | R |\n|---|---|---|\n| `.shape` | `(rows, columns)` | `dim()` |\n| `.size` | number of **cells**, rows × columns | `length(as.matrix(df))` |\n| `.index` | row labels | `rownames()` |\n| `.columns` | column names | `names()` / `colnames()` |\n| `.axes` | `[index, columns]`: both at once | `dimnames()` |\n| `.dtypes` | type of each column | `sapply(df, class)` |\n| `.attrs` | extra metadata (usually empty `{}`) | `attributes()` |\n| `.flags` | settings like allowing duplicate labels | |\n\n**The slide's questions:**\n- *How does `.size` differ from `.shape`?* `.shape` is `(32, 11)`; `.size` is the product, 352. **`.size` is not the number of rows**: that's `.shape[0]` or `len(mtcars)`. R's `length(df)` gives the number of **columns**, so all three differ.\n- *How does `.axes` differ from `.index` and `.columns`?* It's a list holding both: `mtcars.axes[0]` is `.index`, `mtcars.axes[1]` is `.columns`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-17-prac1",
    "label": "Practice 1 · A Series of strikeouts by pitcher",
    "question": "ks holds strikeouts: Ana 8, Cara 11, Dev 5, Emmy 9 (labels are the names). Get Emmy's total, change Dev's to 6, show Emmy and Ana in that order, keep the pitchers with 8 or more, and get the last value by position.",
    "code": "import pandas as pd\nks = pd.Series([8, 11, 5, 9], index=[\"Ana\", \"Cara\", \"Dev\", \"Emmy\"])\nks[\"Emmy\"]\n#> np.int64(9)\nks[\"Dev\"] = 6\nks[[\"Emmy\", \"Ana\"]]\n#> Emmy    9\n#> Ana     8\n#> dtype: int64\nks[ks >= 8]\n#> Ana      8\n#> Cara    11\n#> Emmy     9\n#> dtype: int64\nks.iloc[-1]\n#> np.int64(9)",
    "comment": "Matches **A Series** and **More Series basics**. Labels go in quotes; a list of labels needs double brackets; `.iloc[-1]` is the last value by position. `ks[ks >= 8]` works just like the True/False filtering of NumPy arrays.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-17-prac2",
    "label": "Practice 2 · A Categorical of pitch types",
    "question": "Build pitch types from codes [0, 2, 2, 1, 0, 2] with categories fastball, changeup, riseball. Show the codes and categories, count each pitch, change the 2nd pitch to fastball, then try curveball and try adding 1. Which lines fail and why?",
    "code": "import pandas as pd\npitch = pd.Categorical.from_codes([0, 2, 2, 1, 0, 2],\n                                  categories=[\"fastball\", \"changeup\", \"riseball\"])\npitch.codes\n#> array([0, 2, 2, 1, 0, 2], dtype=int8)\npitch.categories\n#> Index(['fastball', 'changeup', 'riseball'], dtype='str')\npd.Series(pitch).value_counts()\n#> riseball    3\n#> fastball    2\n#> changeup    1\n#> Name: count, dtype: int64\npitch[1] = \"fastball\"\npitch[1] = \"curveball\"\n#> TypeError: Cannot setitem on a Categorical with a new category (curveball), set the categories first\npitch + 1\n#> TypeError: unsupported operand type(s) for +: 'Categorical' and 'int'",
    "comment": "Matches **pd.Categorical** and **Working with a Categorical**. Codes start at 0, so code 2 is the third category (riseball). `\"fastball\"` is allowed because it's a category; `\"curveball\"` isn't, so it's a TypeError until you add it to the categories. To count a Categorical, wrap it in `pd.Series()` first, or put it in a DataFrame.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-17-prac3",
    "label": "Practice 3 · A roster DataFrame with an ordered class year",
    "question": "Make a DataFrame with name, era and class year (an ordered Categorical: First-year < Sophomore < Junior < Senior) for 5 players. Find its shape, size, column names and column types, and which players are Juniors or Seniors.",
    "code": "import pandas as pd\nyear = pd.Categorical.from_codes([3, 0, 1, 1, 2],\n                                 categories=[\"First-year\", \"Sophomore\", \"Junior\", \"Senior\"],\n                                 ordered=True)\nroster = pd.DataFrame({\"name\": [\"Ana\", \"Ben\", \"Cara\", \"Dev\", \"Emmy\"],\n                       \"era\": [2.10, 3.45, 1.98, 4.02, 1.85],\n                       \"year\": year})\nroster.shape\n#> (5, 3)\nroster.size\n#> 15\nroster.columns\n#> Index(['name', 'era', 'year'], dtype='str')\nroster.dtypes\n#> name         str\n#> era      float64\n#> year    category\n#> dtype: object\nyear >= \"Junior\"\n#> array([ True, False, False, False,  True])",
    "comment": "Matches **pd.DataFrame**, **attributes** and **ordered Categoricals**. 5 rows × 3 columns gives `.size` 15. The three columns have three different types (text, float, category), which a NumPy array can't hold. `year >= \"Junior\"` works only because of `ordered=True`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-17-prac4",
    "label": "Practice 4 · mtcars attributes",
    "question": "Load mtcars. How many cars and variables are there, which cars come first and last, which columns hold decimals, and check that .size equals rows × columns.",
    "code": "import statsmodels.api as sm\nmtcars = sm.datasets.get_rdataset(\"mtcars\", \"datasets\").data\nmtcars.shape\n#> (32, 11)\nmtcars.shape[0]                       # how many cars\n#> 32\nmtcars.index[0], mtcars.index[-1]     # first and last car\n#> ('Mazda RX4', 'Volvo 142E')\nlist(mtcars.columns[mtcars.dtypes == \"float64\"])   # decimal columns\n#> ['mpg', 'disp', 'drat', 'wt', 'qsec']\nmtcars.size == mtcars.shape[0] * mtcars.shape[1]\n#> True",
    "comment": "Matches **get_rdataset()** and **DataFrame attributes**. `.shape[0]` is the number of rows (cars); `.index` holds the car names, so `[0]` and `[-1]` are the first and last. Comparing `.dtypes` to `\"float64\"` gives a True/False array that filters `.columns`, like `names(mtcars)[sapply(mtcars, is.double)]`. In R, `mpg` and every other column are double, but pandas keeps the whole-number ones as integers.",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "kit-04": {
  "type": "kit",
  "num": "04",
  "title": "Function finder: Python (what each function does, with the R version)",
  "date": "",
  "exams": [
   "Python Quiz"
  ],
  "topics": [
   "python",
   "function finder"
  ],
  "pdfs": [],
  "notes": "Every Python function and operator from the Python lectures so far, one card each: **what it does, when to use it, the R function you already know**, a tiny example run in Python with its output, and the usual mistake.\n\n**Find one by what you want to do:** search \"remove duplicates\", \"first element of a list\", \"convert text to number\" or \"lowercase\". **Python comes first in every search**, since the rest of the course is Python. To get the R version instead, say so: \"mean by group **in R**\", \"add a column in **tidyverse**\", or type an R function like `tapply(`. New cards get added with each Python lecture.",
  "takeaways": [],
  "updatedAt": "2026-12-14T17:00:00Z",
  "chunks": [
   {
    "id": "kit-04-p00",
    "label": "repl_python() / exit · switch the console to Python and back",
    "question": "Use it when: You want to try a line of Python in the RStudio console.\n\nSearch words: python console, repl, switch to python, start python, >>> prompt, exit python, back to r",
    "code": "# R console:\nreticulate::repl_python()\n# now the prompt is >>>\n# type exit to go back to R",
    "comment": "**Why / when:** The console runs one language at a time: `>` is R, `>>>` is Python. Running a line from a `.py` file or a `{python}` chunk switches automatically.\n\n**Watch out:** Python typed at the R `>` prompt gives `Error: unexpected symbol`. Stuck on `...`? Press Esc.\n\n**From:** Py 14",
    "key": false,
    "lang": "r"
   },
   {
    "id": "kit-04-p01",
    "label": "print() · show a value from a script",
    "question": "Use it when: A .py script should show a result when it runs.\n\nSearch words: print, show output, display value, python output, print text",
    "code": "print(1 + 1)\n#> 2\nprint(\"total:\", 5 * 3)\n#> total: 15",
    "comment": "**Why / when:** Bare values show up in the REPL and in `.qmd` chunks, but a script run with Source only shows what you `print()`. Several arguments print with spaces between.\n\n**R version:** `print()` / `cat()`\n\n**From:** Py 14",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p02",
    "label": "** / % / // · power, remainder, whole-number division",
    "question": "Use it when: Arithmetic in Python: exponents, remainders, integer division.\n\nSearch words: python exponent, power, squared, python remainder, modulo, integer division, even or odd, python arithmetic, ^",
    "code": "5**3\n#> 125\n17 % 5\n#> 2\n17 // 5\n#> 3\n10 % 2 == 0\n#> True",
    "comment": "**Why / when:** `**` is the power, `%` the remainder, `//` divides and drops the decimals.\n\n**R version:** `^`, `%%`, `%/%`\n\n**Watch out:** `^` is not a power in Python: `5 ^ 3` quietly gives 6.\n\n**From:** Py 14",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p03",
    "label": "from math import sqrt, log · square root, logs, pi",
    "question": "Use it when: You need sqrt, log, exp or pi in Python.\n\nSearch words: python square root, sqrt, python log, logarithm, log base, natural log, pi, exp, import math",
    "code": "from math import sqrt, log, pi\nsqrt(16)\n#> 4.0\nlog(8, 2)\n#> 3.0\nround(pi, 4)\n#> 3.1416",
    "comment": "**Why / when:** Math functions live in the `math` module, so import them first. `log(x)` is the natural log; `log(x, base)` for any base.\n\n**R version:** `sqrt()`, `log(x, base = )`, `pi`\n\n**Watch out:** Without the import: `NameError: name 'sqrt' is not defined`.\n\n**From:** Py 14",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p04",
    "label": "abs() / round() · absolute value and rounding",
    "question": "Use it when: Make a number positive, or round it to some decimals.\n\nSearch words: python absolute value, abs, python round, decimal places, round to 2 decimals",
    "code": "abs(-5)\n#> 5\nround(2.34567, 2)\n#> 2.35\nround(-2.35 + 2, 2)\n#> -0.35",
    "comment": "**Why / when:** Built in, no import needed.\n\n**R version:** `abs()`, `round(x, 2)`\n\n**From:** Py 14",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p05",
    "label": "= · assign a value to a name",
    "question": "Use it when: Store a value under a name in Python.\n\nSearch words: python assign, assignment, create variable, store value, save value, python variable",
    "code": "x = 4\nfirst_name = \"Benjamin\"\n2 * x\n#> 8",
    "comment": "**Why / when:** Python assigns with `=`. Names can't start with a number or contain spaces; use `_` between words. Case sensitive: `x` and `X` differ.\n\n**R version:** `<-`\n\n**Watch out:** `x <- 4` isn't assignment in Python: it compares x with -4.\n\n**From:** Py 15",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p06",
    "label": "type() / isinstance() · what type is this object?",
    "question": "Use it when: Check whether something is an int, float, bool, str, list, dict…\n\nSearch words: python type, check type, data type, class of object, isinstance, is it an integer, int or float",
    "code": "type(2)\n#> <class 'int'>\ntype(2.0)\n#> <class 'float'>\ntype(\"2\")\n#> <class 'str'>\nisinstance(2, int)\n#> True",
    "comment": "**Why / when:** `type()` names the type; `isinstance(x, int)` answers True/False.\n\n**R version:** `class()`, `is.integer()`\n\n**Watch out:** In RStudio it prints `<class 'int'>`; the slides show `int`.\n\n**From:** Py 15",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p07",
    "label": "int() / float() / str() / bool() · convert between types",
    "question": "Use it when: Text needs to become a number, a number needs to become text, etc.\n\nSearch words: python convert type, coerce, convert text to number, string to number, number to string, to integer, to float, cast",
    "code": "float(\"19.99\")\n#> 19.99\nint(\"42\") + 1\n#> 43\nstr(2) + \" items\"\n#> '2 items'\nint(-2.35)\n#> -2\nbool(0)\n#> False",
    "comment": "**Why / when:** Use the type's name as a function. `int()` cuts off the decimals (toward zero), it doesn't round.\n\n**R version:** `as.numeric()`, `as.integer()`, `as.character()`, `as.logical()`\n\n**Watch out:** `int(\"Benjamin\")` gives ValueError; adding a number to a string gives TypeError.\n\n**From:** Py 15",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p08",
    "label": "True / False · and, or, not · logical values and comparisons",
    "question": "Use it when: Compare values or combine conditions in Python.\n\nSearch words: python true false, boolean, bool, logical, and or not, compare, comparison, equal, ==, count true",
    "code": "x = 2\nx > 0 and x < 5\n#> True\nnot x == 2\n#> False\nsum([True, False, True])\n#> 2",
    "comment": "**Why / when:** Capitalized `True`/`False`. Combine with the words `and`, `or`, `not`. True counts as 1, so `sum()` counts the Trues.\n\n**R version:** `TRUE`/`FALSE`, `&`, `|`, `!`\n\n**Watch out:** `TRUE` and `true` don't exist in Python (NameError).\n\n**From:** Py 15",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p09",
    "label": "+ on strings · join text together",
    "question": "Use it when: Combine strings, like paste0().\n\nSearch words: python join strings, concatenate text, paste, paste0, combine text, add space between",
    "code": "first = \"Emmy\"\nlast = \"Davis\"\nfirst + \" \" + last\n#> 'Emmy Davis'\n\"Total: \" + str(5)\n#> 'Total: 5'",
    "comment": "**Why / when:** `+` glues strings with nothing between them, so add `\" \"` yourself.\n\n**R version:** `paste0()`, `paste()`\n\n**Watch out:** A number must be converted with `str()` first, or you get TypeError.\n\n**From:** Py 15",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p10",
    "label": ".lower() .upper() .title() .strip() .split() .replace() · string methods",
    "question": "Use it when: Change case, trim spaces, split or replace text in Python.\n\nSearch words: python lowercase, uppercase, capitalize, title case, trim spaces, remove whitespace, split text, replace text, string methods",
    "code": "s = \"  emmy DAVIS \"\ns.strip().title()\n#> 'Emmy Davis'\ns.lower()\n#> '  emmy davis '\n\"a,b,c\".split(\",\")\n#> ['a', 'b', 'c']\n\"2026-11-04\".replace(\"-\", \"/\")\n#> '2026/11/04'",
    "comment": "**Why / when:** Methods are called with a dot after the object, and can be chained left to right.\n\n**R version:** `tolower()`, `toupper()`, `str_to_title()`, `trimws()`, `strsplit()`, `gsub()`\n\n**Watch out:** Numbers don't have these: `AttributeError: 'int' object has no attribute 'lower'`.\n\n**From:** Py 15",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p11",
    "label": "[ ] list / len() / .append() · make a list, count it, add to it",
    "question": "Use it when: Store several values in order (like an R vector).\n\nSearch words: python list, make a list, vector in python, length, len, number of elements, append, add element, add to end",
    "code": "nums = [10, 20, 30]\nlen(nums)\n#> 3\nnums.append(40)\nnums\n#> [10, 20, 30, 40]",
    "comment": "**Why / when:** Square brackets make a list; `len()` counts; `.append()` adds to the end and changes the list in place.\n\n**R version:** `c()`, `length()`, `x <- c(x, 40)`\n\n**Watch out:** `[1, 2] + [3, 4]` joins lists, it doesn't add numbers (use NumPy for that).\n\n**From:** Py 15",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p12",
    "label": "[0] / [-1] / [a:b] · index and slice a list",
    "question": "Use it when: Get the first, last or some elements of a list, tuple or string.\n\nSearch words: python index, first element, last element, slice, subset list, positions, zero based, 0 index",
    "code": "nums = [10, 20, 30, 40, 50]\nnums[0]\n#> 10\nnums[-1]\n#> 50\nnums[1:3]\n#> [20, 30]\nnums[:2]\n#> [10, 20]",
    "comment": "**Why / when:** Counting starts at **0**. `[a:b]` includes a and stops before b. Negative numbers count from the end.\n\n**R version:** `x[1]`, `x[length(x)]`, `x[2:3]`\n\n**Watch out:** In R `x[-1]` drops the first element; in Python `[-1]` is the last one. Too big: IndexError.\n\n**From:** Py 15",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p13",
    "label": "( ) tuple · an ordered group that can't change",
    "question": "Use it when: A fixed group of values that should never be changed.\n\nSearch words: python tuple, immutable, fixed values, cannot change",
    "code": "full_name = (\"Benjamin\", \"Goodrich\")\nfull_name[1]\n#> 'Goodrich'\nlen(full_name)\n#> 2",
    "comment": "**Why / when:** Round parentheses. Indexing works like a list, but you can't change, add or remove elements.\n\n**Watch out:** `full_name[0] = \"Ben\"` gives `TypeError: 'tuple' object does not support item assignment`.\n\n**From:** Py 15",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p14",
    "label": "{key: value} dict · store values under names",
    "question": "Use it when: Look values up by name (like a named R list).\n\nSearch words: python dictionary, dict, key value, named list, look up by name, add key, keys, names",
    "code": "d = {\"name\": \"Emmy\", \"year\": 2028}\nd[\"name\"]\n#> 'Emmy'\nd[\"minor\"] = \"Stats\"\nd.keys()\n#> dict_keys(['name', 'year', 'minor'])",
    "comment": "**Why / when:** Curly braces with `key: value` pairs. `d[key]` gets a value; `d[key] = value` adds or changes one.\n\n**R version:** `list(name = ...)`, `l$name`, `names(l)`\n\n**Watch out:** A key that isn't there: KeyError.\n\n**From:** Py 15",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p15",
    "label": "{ } set / set(list) · unique values",
    "question": "Use it when: Remove duplicates or count unique values in Python.\n\nSearch words: python set, unique values, remove duplicates, distinct, count unique, how many different",
    "code": "set([3, 1, 3, 2, 1])\n#> {1, 2, 3}\nlen(set([3, 1, 3, 2, 1]))\n#> 3",
    "comment": "**Why / when:** A set keeps one copy of each value and has no order.\n\n**R version:** `unique()`, `length(unique(x))`\n\n**Watch out:** `{}` alone is an empty dict; use `set()`. Sets can't be indexed with `[0]`.\n\n**From:** Py 15",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p16",
    "label": ".union() .intersection() .difference() · set operations",
    "question": "Use it when: Values in both groups, in either group, or only in one.\n\nSearch words: python union, intersection, difference, in both, in either, only in one, setdiff, intersect, common elements",
    "code": "a = {1, 2, 3, 4}\nb = {3, 4, 5}\na.intersection(b)\n#> {3, 4}\na.union(b)\n#> {1, 2, 3, 4, 5}\na.difference(b)\n#> {1, 2}",
    "comment": "**Why / when:** Same meaning as in math class.\n\n**R version:** `intersect()`, `union()`, `setdiff()`\n\n**From:** Py 15",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-q00",
    "label": "x.insert(i, v) / x[i] = v / d.update({...}) · change a list or dict",
    "question": "Use it when: Insert a value at a position, replace one, or add keys to a dict.\n\nSearch words: python insert, replace element, change value, update dict, add key, modify list, python assign position",
    "code": "x = [\"Ben\", \"Goodrich\"]\nx.insert(1, \"King\")\nx[0] = \"Benjamin\"\nx\n#> ['Benjamin', 'King', 'Goodrich']\nd = {\"a\": 1}\nd.update({\"b\": 2})\nd\n#> {'a': 1, 'b': 2}",
    "comment": "**Why / when:** Lists change by position, dicts by key. These methods change the object in place and return None.\n\n**R version:** `append()`, `x[1] <- v`, `modifyList()`\n\n**Watch out:** `x = x.insert(1, v)` sets x to None.\n\n**From:** Py 16",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-q01",
    "label": ".copy() · a separate copy of a list, dict or array",
    "question": "Use it when: You want to change a copy and keep the original as it was.\n\nSearch words: python copy, duplicate list, deep copy, shallow copy, y = x changes x, view, original changed",
    "code": "x = [1, -2, 3]\ny = x.copy()\ny[0] = 2\nx\n#> [1, -2, 3]",
    "comment": "**Why / when:** `y = x` only gives the same object a second name; `.copy()` makes a separate one. NumPy slices are views too.\n\n**R version:** `y <- x` (R always copies)\n\n**Watch out:** Without .copy(), changing y changes x.\n\n**From:** Py 16",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-q02",
    "label": "bool(x) / if x: · is it empty?",
    "question": "Use it when: Check whether a list, string or dict has anything in it.\n\nSearch words: python empty, is empty, check empty list, empty string, truthy, falsy",
    "code": "bool([]), bool(\"\"), bool(0), bool([0]), bool(\"hi\")\n#> (False, False, False, True, True)",
    "comment": "**Why / when:** Empty containers, empty strings and 0 are False; everything else is True.\n\n**R version:** `length(x) > 0`, `nchar(s) > 0`\n\n**From:** Py 16",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-q03",
    "label": "import numpy as np / np.array() · make an array (vector or matrix)",
    "question": "Use it when: You want R-style vector math or a matrix in Python.\n\nSearch words: numpy, np array, vector math, element wise, matrix in python, list of lists, python vector",
    "code": "import numpy as np\na = np.array([1, 2, 3])\na * 10\n#> array([10, 20, 30])\nm = np.array([[1, 2], [3, 4], [5, 6]])\nm\n#> array([[1, 2],\n#>        [3, 4],\n#>        [5, 6]])",
    "comment": "**Why / when:** Arrays do math element by element like R vectors. A list of lists becomes a matrix, one inner list per row.\n\n**R version:** `c()`, `matrix(..., byrow = TRUE)`\n\n**Watch out:** Every element must be one type; a single string turns them all into strings.\n\n**From:** Py 16",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-q04",
    "label": ".shape / .dtype · dimensions and element type",
    "question": "Use it when: How many rows and columns, and what type the values are.\n\nSearch words: numpy shape, dimensions, number of rows and columns, dim, dtype, data type of array, numpy size",
    "code": "import numpy as np\nm = np.array([[1, 2], [3, 4], [5, 6]])\nm.shape\n#> (3, 2)\nm.dtype\n#> dtype('int64')\nm.shape[0]\n#> 3",
    "comment": "**Why / when:** `.shape` is (rows, columns); `.shape[0]` is the number of rows. No parentheses: they're attributes.\n\n**R version:** `dim()`, `nrow()`, `class()`/`typeof()`\n\n**Watch out:** `m.shape()` is an error.\n\n**From:** Py 16",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-q05",
    "label": "[row, col] · subset a NumPy array by position",
    "question": "Use it when: Get a cell, a row or a column of a matrix.\n\nSearch words: numpy index, numpy subset, row, column, get column, get row, matrix element, numpy slice",
    "code": "import numpy as np\nm = np.array([[1, 2], [3, 4], [5, 6]])\nm[2, 1]\n#> np.int64(6)\nm[:, 0]\n#> array([1, 3, 5])\nm[0, :]\n#> array([1, 2])\nm[1:, 1]\n#> array([4, 6])",
    "comment": "**Why / when:** Row first, then column, counting from 0. A bare `:` means all.\n\n**R version:** `m[3, 2]`, `m[, 1]`, `m[1, ]`\n\n**Watch out:** Off by one: R's `m[3, 2]` is NumPy's `m[2, 1]`.\n\n**From:** Py 16",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-q06",
    "label": "array[condition] · filter rows with True/False",
    "question": "Use it when: Keep the rows (or values) that meet a condition.\n\nSearch words: numpy filter, filter rows, rows where, subset by condition, boolean index, logical index, keep values greater than",
    "code": "import numpy as np\nm = np.array([[1, 2], [3, 4], [5, 6]])\nm[m[:, 1] > 3, :]\n#> array([[3, 4],\n#>        [5, 6]])\nv = np.array([4, 9, 1, 7])\nv[v > 3]\n#> array([4, 9, 7])",
    "comment": "**Why / when:** Put a True/False array where the rows go. Combine conditions with `&`, `|` and parentheses.\n\n**R version:** `m[m[, 2] > 3, ]`, `filter()`\n\n**Watch out:** `and`/`or` don't work on arrays; use `&`/`|` with parentheses.\n\n**From:** Py 16",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-q07",
    "label": "np.zeros() / np.ones() / np.arange() · build arrays",
    "question": "Use it when: Make an array of 0s or 1s, or a sequence of numbers.\n\nSearch words: numpy zeros, ones, sequence, arange, seq, range of numbers, 1 to 10 in python, empty matrix",
    "code": "import numpy as np\nnp.zeros((2, 3))\n#> array([[0., 0., 0.],\n#>        [0., 0., 0.]])\nnp.ones(3)\n#> array([1., 1., 1.])\nnp.arange(1, 6)\n#> array([1, 2, 3, 4, 5])\nnp.arange(0, 1, 0.25)\n#> array([0.  , 0.25, 0.5 , 0.75])",
    "comment": "**Why / when:** `np.arange(start, stop, step)` stops **before** stop.\n\n**R version:** `matrix(0, 2, 3)`, `rep(1, 3)`, `1:5`, `seq(0, 0.75, by = 0.25)`\n\n**Watch out:** Shape needs its own parentheses: `np.zeros((2, 3))`.\n\n**From:** Py 16",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-q08",
    "label": "np.random.normal() / np.random.seed() · random normal draws",
    "question": "Use it when: Simulate values from a normal distribution in Python.\n\nSearch words: python rnorm, random normal, simulate normal, random numbers, numpy random, set seed python",
    "code": "import numpy as np\nnp.random.seed(2102)\nx = np.random.normal(loc=0, scale=1, size=5)\nx.round(3)\n#> array([ 1.219, -1.428,  1.519,  0.858,  0.508])",
    "comment": "**Why / when:** `loc` is the mean, `scale` the standard deviation, `size` how many (or a shape like `(100, 2)`).\n\n**R version:** `set.seed()`, `rnorm(n, mean, sd)`\n\n**From:** Py 16",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-q09",
    "label": "np.nan / np.isnan() / np.nanmean() · missing values",
    "question": "Use it when: Find missing values or summarize while ignoring them.\n\nSearch words: python missing values, nan, na, is na, ignore missing, na.rm, count missing, infinity, inf",
    "code": "import numpy as np\nx = np.array([2, np.nan, 5])\nnp.isnan(x)\n#> array([False,  True, False])\nnp.isnan(x).sum()\n#> np.int64(1)\nnp.mean(x)\n#> np.float64(nan)\nnp.nanmean(x)\n#> np.float64(3.5)",
    "comment": "**Why / when:** Math with nan gives nan; the `np.nan...` versions skip it.\n\n**R version:** `NA`, `is.na()`, `mean(x, na.rm = TRUE)`\n\n**Watch out:** Built-in `max()`/`min()` give unreliable answers with nan.\n\n**From:** Py 16",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-q10",
    "label": ".sum(axis=) / .mean(axis=) / np.apply_along_axis() · column or row summaries",
    "question": "Use it when: Totals or means for every column or every row.\n\nSearch words: numpy column means, row sums, column sums, apply, axis, summary per column, colMeans, rowSums",
    "code": "import numpy as np\nm = np.array([[1, 2], [3, 4], [5, 6]])\nm.sum(axis=0)\n#> array([ 9, 12])\nm.mean(axis=1)\n#> array([1.5, 3.5, 5.5])\nnp.apply_along_axis(np.max, 0, m)\n#> array([5, 6])",
    "comment": "**Why / when:** `axis=0` gives one answer per column, `axis=1` one per row.\n\n**R version:** `colSums()`, `rowMeans()`, `apply(m, 2, max)`\n\n**Watch out:** Opposite of R's MARGIN: R's 2 (columns) is NumPy's axis 0.\n\n**From:** Py 16",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-q11",
    "label": ".reshape() / .T / @ · reshape, transpose, matrix multiply",
    "question": "Use it when: Change dimensions, flip rows and columns, or multiply matrices.\n\nSearch words: numpy reshape, transpose, matrix multiplication, dot product, matmul, change dimensions",
    "code": "import numpy as np\nm = np.array([[1, 2], [3, 4], [5, 6]])\nm.reshape(2, -1)\n#> array([[1, 2, 3],\n#>        [4, 5, 6]])\nm.T\n#> array([[1, 3, 5],\n#>        [2, 4, 6]])\nm.T @ m\n#> array([[35, 44],\n#>        [44, 56]])",
    "comment": "**Why / when:** Reshape fills row by row; `-1` means \"work it out\". `@`, `.dot()` and `np.matmul()` all multiply matrices.\n\n**R version:** `matrix(..., byrow = TRUE)`, `t()`, `%*%`\n\n**Watch out:** `*` multiplies element by element, not as matrices.\n\n**From:** Py 16",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-q12",
    "label": "np.where() / np.hstack() / np.vstack() · positions and stacking",
    "question": "Use it when: Find which positions are True, or join arrays.\n\nSearch words: numpy which, positions where true, find index, stack arrays, cbind, rbind, combine arrays",
    "code": "import numpy as np\nnp.where(np.array([5, 1, 8]) > 4)\n#> (array([0, 2]),)\nnp.vstack([np.array([1, 2]), np.array([3, 4])])\n#> array([[1, 2],\n#>        [3, 4]])",
    "comment": "**Why / when:** `np.where()` returns 0-based positions.\n\n**R version:** `which()`, `cbind()`, `rbind()`\n\n**From:** Py 16",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-r00",
    "label": "pd.Series(values, index=[...]) · values with labels",
    "question": "Use it when: A named vector in Python: values you look up by name.\n\nSearch words: pandas series, named vector, labels, index, look up by name, python named vector, series index",
    "code": "import pandas as pd\ns = pd.Series([4, 7, -5], index=[\"d\", \"b\", \"a\"])\ns[\"a\"]\n#> np.int64(-5)\ns[[\"a\", \"d\"]]\n#> a   -5\n#> d    4\n#> dtype: int64\ns.iloc[0]\n#> np.int64(4)",
    "comment": "**Why / when:** Each value gets a label. `s[\"a\"]` by label, `s[[\"a\", \"d\"]]` for several, `s.iloc[0]` by position.\n\n**R version:** `c(d = 4, b = 7, a = -5)`, `s[\"a\"]`, `s[1]`\n\n**Watch out:** Several labels need double brackets. Use `.iloc` for positions; `s[0]` is a KeyError in newer pandas.\n\n**From:** Py 17",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-r01",
    "label": ".value_counts() · count each value",
    "question": "Use it when: How many times each category appears in Python.\n\nSearch words: python table, frequency table, count values, count each value, how many of each, count categories, counts per category, value counts, tally, proportions, pandas column counts",
    "code": "import pandas as pd\nrace = pd.Series([\"black\", \"white\", \"white\", \"other\"])\nrace.value_counts()\n#> white    2\n#> black    1\n#> other    1\n#> Name: count, dtype: int64\nrace.value_counts(normalize=True)\n#> white    0.50\n#> black    0.25\n#> other    0.25\n#> Name: proportion, dtype: float64",
    "comment": "**Why / when:** Counts per value, most common first. `normalize=True` gives proportions.\n\n**R version:** `table()`, `prop.table(table())`\n\n**Watch out:** It's a Series method; a plain list or a Categorical needs `pd.Series(...)` around it first.\n\n**From:** Py 17",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-r02",
    "label": "pd.Categorical.from_codes() / .astype(\"category\") · make a factor",
    "question": "Use it when: A variable with a fixed set of levels, possibly ordered.\n\nSearch words: python factor, categorical, levels, ordered factor, codes, categories, convert to factor, as.factor",
    "code": "import pandas as pd\neduc = pd.Categorical.from_codes([0, 2, 1], categories=[\"No HS\", \"HS\", \"College\"], ordered=True)\neduc\n#> ['No HS', 'College', 'HS']\n#> Categories (3, str): ['No HS' < 'HS' < 'College']\neduc.codes\n#> array([0, 2, 1], dtype=int8)\neduc.categories\n#> Index(['No HS', 'HS', 'College'], dtype='str')\neduc > \"No HS\"\n#> array([False,  True,  True])\npd.Series([\"b\", \"a\", \"b\"]).astype(\"category\").cat.categories\n#> Index(['a', 'b'], dtype='str')",
    "comment": "**Why / when:** Code 0 is the first category. `ordered=True` allows `<`/`>`. `.astype(\"category\")` turns a text Series into categorical, levels sorted alphabetically.\n\n**R version:** `factor(..., levels = , ordered = TRUE)`, `levels()`, `as.integer()`\n\n**Watch out:** No arithmetic (`educ + 1` is a TypeError), and assigning a value that isn't a category is a TypeError.\n\n**From:** Py 17",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-r03",
    "label": "pd.DataFrame({...}) · make a data frame",
    "question": "Use it when: Build a table from columns in Python.\n\nSearch words: pandas dataframe, data frame in python, make a table, data.frame, columns from dict, create dataframe",
    "code": "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Ana\", \"Ben\"], \"era\": [2.10, 3.45]})\ndf\n#>   name   era\n#> 0  Ana  2.10\n#> 1  Ben  3.45",
    "comment": "**Why / when:** A dict of equal-length columns; keys become column names, and types can differ by column.\n\n**R version:** `data.frame(name = ..., era = ...)`\n\n**Watch out:** Columns of different lengths: `ValueError: All arrays must be of the same length`.\n\n**From:** Py 17",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-r04",
    "label": ".shape / .size / .columns / .index / .dtypes · describe a DataFrame",
    "question": "Use it when: Rows, columns, column names, row names or column types of a data frame.\n\nSearch words: dataframe dimensions, number of rows, nrow, ncol, dim, column names, names, row names, column types, str, dtypes, size",
    "code": "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Ana\", \"Ben\", \"Cara\"], \"era\": [2.10, 3.45, 1.98]})\ndf.shape\n#> (3, 2)\ndf.shape[0]\n#> 3\ndf.size\n#> 6\ndf.columns\n#> Index(['name', 'era'], dtype='str')\ndf.dtypes\n#> name        str\n#> era     float64\n#> dtype: object",
    "comment": "**Why / when:** `.shape` is (rows, columns); `.size` is rows × columns; `.axes` is `[index, columns]`.\n\n**R version:** `dim()`, `nrow()`, `names()`, `rownames()`, `sapply(df, class)`\n\n**Watch out:** No parentheses: `df.shape()` is an error. `.size` is not the number of rows.\n\n**From:** Py 17",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-r05",
    "label": "sm.datasets.get_rdataset() · load an R dataset like mtcars",
    "question": "Use it when: Use mtcars (or another R dataset) in Python.\n\nSearch words: mtcars python, load dataset, r datasets in python, statsmodels, get_rdataset, iris python, head",
    "code": "import statsmodels.api as sm\nmtcars = sm.datasets.get_rdataset(\"mtcars\", \"datasets\").data\nmtcars.shape\n#> (32, 11)\nmtcars.head(3)\n#>                 mpg  cyl   disp   hp  drat     wt   qsec  vs  am  gear  carb\n#> rownames                                                                    \n#> Mazda RX4      21.0    6  160.0  110  3.90  2.620  16.46   0   1     4     4\n#> Mazda RX4 Wag  21.0    6  160.0  110  3.90  2.875  17.02   0   1     4     4\n#> Datsun 710     22.8    4  108.0   93  3.85  2.320  18.61   1   1     4     1",
    "comment": "**Why / when:** Downloads the dataset; `.data` is the DataFrame, with R's row names as the index. `.head()` shows the first rows.\n\n**R version:** `data(mtcars)`, `head(mtcars, 3)`\n\n**Watch out:** Needs statsmodels and internet. In RStudio, `r.mtcars` gets R's copy through reticulate.\n\n**From:** Py 17",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p36",
    "label": "pd.read_csv() · read a CSV file into a DataFrame",
    "question": "Use it when: You need to load data from a .csv file or a web link.\n\nSearch words: read csv, load data, import data, read file, read.csv, open dataset, read_csv, url",
    "code": "tips = pd.read_csv(\"tips.csv\")      # or a URL\ntips.shape\n#> (244, 6)",
    "comment": "**Why / when:** R's `read.csv()`. Add `index_col=\"col\"` to use a column as row labels, `parse_dates=[\"col\"]` for dates.\n\n**Watch out:** the file path is relative to your working folder (the `.Rproj` folder in RStudio).\n\n**From:** Py 18, HW 4",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p37",
    "label": ".head() / .tail() · first or last rows",
    "question": "Use it when: You want a quick look at the data.\n\nSearch words: head, tail, first rows, last rows, preview, peek, top rows",
    "code": "tips.head(3)\n#>    total_bill   tip smoker  day    time  size\n#> 0       16.99  1.01     No  Sun  Dinner     2\n#> 1       10.34  1.66     No  Sun  Dinner     3\n#> 2       21.01  3.50     No  Sun  Dinner     3\ntips.tail(2)\n#>      total_bill   tip smoker   day    time  size\n#> 242       17.82  1.75     No   Sat  Dinner     2\n#> 243       18.78  3.00     No  Thur  Dinner     2",
    "comment": "**Why / when:** R's `head()` / `tail()`; default is 5 rows.\n\n**From:** Py 18",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p38",
    "label": "df.loc[condition, [cols]] · rows that meet a condition",
    "question": "Use it when: You want rows where a column meets a condition, optionally only some columns.\n\nSearch words: filter rows, subset rows, condition, where, select rows, boolean, mask, which rows, loc, subset, filter",
    "code": "tips.loc[tips[\"total_bill\"] > 45, [\"total_bill\", \"tip\", \"day\"]]\n#>      total_bill    tip  day\n#> 59        48.27   6.73  Sat\n#> 156       48.17   5.00  Sun\n#> 170       50.81  10.00  Sat\n#> 182       45.35   3.50  Sun\n#> 212       48.33   9.00  Sat",
    "comment": "**Why / when:** R's `df[cond, c(...)]` or `filter()` + `select()`. Also takes labels: `df.loc[107, \"student\"]`; label slices include the end.\n\n**Watch out:** two conditions need `&` / `|` and parentheses around each: `(a > 1) & (b == \"x\")`.\n\n**From:** Py 18, Rec 10",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p39",
    "label": "df.iloc[rows, cols] · rows and columns by position",
    "question": "Use it when: You want rows or columns by number (first 3 rows, last row, column 2).\n\nSearch words: position, iloc, first rows, row number, column number, by index number, nth row, slice",
    "code": "tips.iloc[:3, :2]\n#>    total_bill   tip\n#> 0       16.99  1.01\n#> 1       10.34  1.66\n#> 2       21.01  3.50\ntips.iloc[-1]\n#> total_bill     18.78\n#> tip              3.0\n#> smoker            No\n#> day             Thur\n#> time          Dinner\n#> size               2\n#> Name: 243, dtype: object",
    "comment": "**Why / when:** R's `df[1:3, 1:2]`, but counting from **0** and the slice end **excluded**.\n\n**Watch out:** `.iloc` takes only numbers; column names need `.loc`.\n\n**From:** Py 18, Rec 10",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p40",
    "label": "df[\"col\"] / df[[\"a\", \"b\"]] · pick one column or several",
    "question": "Use it when: You want one column (a Series) or several columns (a DataFrame).\n\nSearch words: select column, pick columns, get column, column by name, $, dollar sign, keep columns, select",
    "code": "tips[\"tip\"].head(2)\n#> 0    1.01\n#> 1    1.66\n#> Name: tip, dtype: float64\ntips[[\"tip\", \"day\"]].shape\n#> (244, 2)",
    "comment": "**Why / when:** `df[\"col\"]` is R's `df$col`; a **list** of names gives a DataFrame.\n\n**Watch out:** `tips.size` is the DataFrame's cell count, not the size column: use `tips[\"size\"]`.\n\n**From:** Py 18, Rec 10",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p41",
    "label": "df[\"new\"] = ... · add or change a column",
    "question": "Use it when: You want a new column computed from other columns.\n\nSearch words: add column, new column, mutate, create variable, compute column, new variable, calculate",
    "code": "tips[\"tip_pct\"] = 100 * tips[\"tip\"] / tips[\"total_bill\"]\ntips[\"tip_pct\"].round(1).head(3)\n#> 0     5.9\n#> 1    16.1\n#> 2    16.7\n#> Name: tip_pct, dtype: float64",
    "comment": "**Why / when:** R's `df$new <- ...` / `mutate()`. Math on columns works row by row, no loop. Only some rows: `df.loc[mask, \"col\"] = value`.\n\n**Watch out:** create columns with brackets; `df.new = ...` doesn't add a column.\n\n**From:** Py 18, Rec 10",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p42",
    "label": "& / | / ~ / .isin() · combine conditions",
    "question": "Use it when: You need rows meeting two conditions, either condition, NOT a condition, or one of several values.\n\nSearch words: and, or, not, both conditions, multiple conditions, %in%, one of, isin, either",
    "code": "tips.loc[(tips[\"day\"] == \"Sat\") & (tips[\"tip\"] > 7), [\"tip\", \"day\"]]\n#>        tip  day\n#> 23    7.58  Sat\n#> 170  10.00  Sat\n#> 212   9.00  Sat\ntips[\"day\"].isin([\"Sat\", \"Sun\"]).sum()\n#> np.int64(163)",
    "comment": "**Why / when:** `&` = and, `|` = or, `~` = not, `.isin([...])` = R's `%in%`.\n\n**Watch out:** `and` / `or` give \"truth value of a Series is ambiguous\"; forgot parentheses gives a TypeError.\n\n**From:** Py 18, Rec 10",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p43",
    "label": ".isna() / .notna() / .fillna() · missing values",
    "question": "Use it when: You need to find, count or replace missing values (NaN).\n\nSearch words: missing, na, nan, is.na, count missing, how many missing, replace missing, null, fill na, complete",
    "code": "df[\"quiz_2\"].isna()\n#> 101    False\n#> 104    False\n#> 107     True\n#> 110    False\n#> Name: quiz_2, dtype: bool\ndf.isna().sum()\n#> student    0\n#> section    0\n#> quiz_1     0\n#> quiz_2     1\n#> dtype: int64\ndf[\"quiz_2\"].fillna(0)\n#> 101    68.0\n#> 104    85.0\n#> 107     0.0\n#> 110    94.0\n#> Name: quiz_2, dtype: float64",
    "comment": "**Why / when:** `.isna()` is `is.na()`; `.isna().sum()` counts missing (per column on a DataFrame).\n\n**Watch out:** `x == np.nan` is always False. pandas `.mean()` skips NaN by default (`skipna=False` to change).\n\n**From:** Rec 10, HW 4",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p44",
    "label": ".mean() / .max() / .idxmax() / .corr() · summarize a column",
    "question": "Use it when: You want the mean, max, where the max is, or a correlation of columns.\n\nSearch words: mean, average, max, maximum, min, which.max, argmax, idxmax, largest, correlation, cor, corr, std, sd",
    "code": "tips[\"tip\"].mean()\n#> np.float64(2.99827868852459)\ntips[\"total_bill\"].idxmax()\n#> 170\ntips[\"total_bill\"].corr(tips[\"tip\"])\n#> np.float64(0.6757341092113647)",
    "comment": "**Why / when:** Same names as R mostly. `.idxmax()` gives the row **label** of the max (use with `.loc`); `.argmax()` gives its **position**.\n\n**From:** Py 18, Rec 10",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p45",
    "label": ".describe() · summary of every numeric column",
    "question": "Use it when: You want count, mean, sd, min, quartiles and max of all numeric columns at once.\n\nSearch words: summary, describe, quartiles, overview, summary statistics, five number summary",
    "code": "tips.describe().round(2)\n#>        total_bill     tip    size  tip_pct\n#> count      244.00  244.00  244.00   244.00\n#> mean        19.79    3.00    2.57    16.08\n#> std          8.90    1.38    0.95     6.11\n#> min          3.07    1.00    1.00     3.56\n#> 25%         13.35    2.00    2.00    12.91\n#> 50%         17.80    2.90    2.00    15.48\n#> 75%         24.13    3.56    3.00    19.15\n#> max         50.81   10.00    6.00    71.03",
    "comment": "**Why / when:** R's `summary()`. Text columns skipped unless `include=\"all\"`.\n\n**From:** Py 18",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p46",
    "label": ".mean(axis=) / .apply(f, axis=) · per column or per row",
    "question": "Use it when: You want one result per column, or one result per row (e.g. each student's average).\n\nSearch words: row mean, column mean, rowMeans, colMeans, per row, each row, each column, apply, axis, rowSums",
    "code": "df[[\"quiz_1\", \"quiz_2\"]].mean()                 # per column\n#> quiz_1    76.750000\n#> quiz_2    82.333333\n#> dtype: float64\ndf[[\"quiz_1\", \"quiz_2\"]].mean(axis=\"columns\")   # per row\n#> 101    64.0\n#> 104    83.5\n#> 107    75.0\n#> 110    92.0\n#> dtype: float64",
    "comment": "**Why / when:** `axis=0` (default) = one value per column; `axis=1` / `\"columns\"` = per row. `.apply(f, axis=1)` runs your own function on each row.\n\n**Watch out:** `max` on a text column is alphabetical.\n\n**From:** Py 18, Rec 10",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p47",
    "label": ".str.contains() / .str.upper() / .str.len() · text columns",
    "question": "Use it when: You need to search or change text in a column.\n\nSearch words: string, text, contains, grepl, detect, upper, lower, nchar, length of string, starts with, str",
    "code": "tips[\"day\"].str.contains(\"S\").sum()\n#> np.int64(163)\ntips[\"time\"].str.lower().head(2)\n#> 0    dinner\n#> 1    dinner\n#> Name: time, dtype: str",
    "comment": "**Why / when:** `.str.` methods run on every value: `contains` = `grepl`, `upper` = `toupper`, `len` = `nchar`, `replace` = `gsub`.\n\n**Watch out:** case-sensitive unless `case=False`; needs `.str`.\n\n**From:** Py 18",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p48",
    "label": "CategoricalDtype(ordered=True) / .astype() · order a text column",
    "question": "Use it when: A text column has a natural order (days, sizes, class years) and you need sorting or comparisons in that order.\n\nSearch words: factor, ordered factor, levels, order categories, ordered, category, astype, categorical column",
    "code": "days = pd.api.types.CategoricalDtype(categories=[\"Thur\", \"Fri\", \"Sat\", \"Sun\"], ordered=True)\ntips[\"day\"] = tips[\"day\"].astype(days)\n(tips[\"day\"] >= \"Sat\").sum()\n#> np.int64(163)",
    "comment": "**Why / when:** R's `factor(x, levels = ..., ordered = TRUE)` for a DataFrame column.\n\n**Watch out:** values not in `categories` become NaN silently.\n\n**From:** Py 18",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p49",
    "label": ".sort_values() / .rank() · sort rows, rank values",
    "question": "Use it when: You want rows ordered by a column (largest first), or ranks.\n\nSearch words: sort, order, arrange, descending, largest first, top, rank, ranking, desc",
    "code": "tips.sort_values(\"tip\", ascending=False).head(3)[[\"tip\", \"day\"]]\n#>        tip  day\n#> 170  10.00  Sat\n#> 212   9.00  Sat\n#> 23    7.58  Sat",
    "comment": "**Why / when:** R's `arrange()` / `order()`. `sort_values([\"a\", \"b\"], ascending=[False, True])` breaks ties. Labels stay with rows.\n\n**From:** Rec 10",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p50",
    "label": ".unique() / .map({...}) · distinct values, recode values",
    "question": "Use it when: You need the distinct values of a column, or to rename values with a lookup.\n\nSearch words: unique, distinct, levels, recode, rename values, map, replace values, lookup",
    "code": "df[\"section\"].unique()\n#> <StringArray>\n#> ['AM', 'PM']\n#> Length: 2, dtype: str\ndf[\"section\"].map({\"AM\": \"Morning\", \"PM\": \"Afternoon\"})\n#> 101      Morning\n#> 104    Afternoon\n#> 107      Morning\n#> 110    Afternoon\n#> Name: section, dtype: str",
    "comment": "**Why / when:** `.unique()` = `unique()`; `.map(dict)` = `recode()`.\n\n**Watch out:** a value missing from the dict becomes NaN.\n\n**From:** Rec 10",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p51",
    "label": ".drop() / .reindex() · remove or reorder rows and columns",
    "question": "Use it when: You want to remove a column or row, or put rows in a given label order.\n\nSearch words: drop, remove column, delete column, remove row, reindex, reorder rows",
    "code": "df.drop(columns=\"quiz_2\").columns.tolist()\n#> ['student', 'section', 'quiz_1']\ndf.reindex([110, 101]).loc[:, \"student\"]\n#> 110    Dev\n#> 101    Ari\n#> Name: student, dtype: str",
    "comment": "**Why / when:** Both return a new DataFrame; the original is unchanged.\n\n**Watch out:** `.reindex` with a label that doesn't exist adds a NaN row.\n\n**From:** Rec 10",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p52",
    "label": "s1 + s2 lines up labels / .add(fill_value=0) · Series arithmetic",
    "question": "Use it when: You add or subtract two Series whose labels are in a different order or don't all match.\n\nSearch words: align, alignment, add series, label matching, fill value, bonus, different order, nan after adding",
    "code": "a = pd.Series([1, 2], index=[\"x\", \"y\"])\nb = pd.Series([10, 20], index=[\"y\", \"z\"])\na + b\n#> x     NaN\n#> y    12.0\n#> z     NaN\n#> dtype: float64\na.add(b, fill_value=0)\n#> x     1.0\n#> y    12.0\n#> z    20.0\n#> dtype: float64",
    "comment": "**Why / when:** pandas matches **labels**, not positions (R uses positions).\n\n**Watch out:** labels on one side only give NaN; `.reindex(a.index).fillna(0)` keeps exactly a's labels.\n\n**From:** Rec 10",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-p53",
    "label": ".groupby(\"g\")[\"col\"].mean() · a summary by group",
    "question": "Use it when: You want an average (or count, sum) for each group: by day, by section.\n\nSearch words: group by, groupby, by group, tapply, aggregate, per group, mean by, average by, summarise",
    "code": "tips.groupby(\"time\")[\"tip\"].mean()\n#> time\n#> Dinner    3.102670\n#> Lunch     2.728088\n#> Name: tip, dtype: float64",
    "comment": "**Why / when:** R's `tapply(x, g, mean)` / `group_by() |> summarise()`. Beyond the slides, but the natural next step.\n\n**Watch out:** with a categorical group, add `observed=True`.\n\n**From:** Py 18 (beyond the slides), Py 21 (split-apply-combine)",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-cf1",
    "label": "for x in ... / range() / enumerate() / zip() · loops",
    "question": "Use it when: Repeat the same steps for every item, every position, or two lists at once.\n\nSearch words: python for loop, loop over list, iterate, range, seq_along, enumerate, index and value, zip, two lists, loop over dictionary, items",
    "code": "for x in [10, 20]:\n    print(x)\n#> 10\n#> 20\nlist(range(3)), list(enumerate(['a', 'b'])), list(zip([1, 2], ['a', 'b']))\n#> ([0, 1, 2], [(0, 'a'), (1, 'b')], [(1, 'a'), (2, 'b')])\nfor k, v in {'a': 1, 'b': 2}.items():\n    print(k, v)\n#> a 1\n#> b 2",
    "comment": "**Why / when:** `for x in v:` over values; `range(len(v))` over positions (0-based); `enumerate` gives both; `zip` pairs two lists (stops at the shorter); `.items()` gives a dict's keys and values. The body is indented; the colon is required.\n\n**R version:** `for (x in v) { }`, `seq_along(v)`, `names(l)`\n\n**From:** Py 20",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-cf2",
    "label": "if / elif / else · a if cond else b · choose what to run",
    "question": "Use it when: Run different code depending on a condition, or pick one of two values in one line.\n\nSearch words: python if else, else if, elif, conditional, ifelse, one line if, ternary, and or not",
    "code": "x = -2\nif x < 0:\n    print('negative')\nelif x == 0:\n    print('zero')\nelse:\n    print('positive')\n#> negative\n'big' if x > 5 else 'small'\n#> 'small'",
    "comment": "**Why / when:** only the first true branch runs, so put the strictest test first. One-liner: `value_if_true if cond else value_if_false`. Use `and` / `or` / `not` (pandas masks use `&` / `|` / `~`).\n\n**R version:** `if (c) {} else if (c2) {} else {}`, `if (c) a else b`; vectorized: `ifelse()` → `np.where()`\n\n**From:** Py 20",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-cf3",
    "label": "continue / break · skip an item or stop a loop",
    "question": "Use it when: Skip some items inside a loop, or stop the loop as soon as something happens.\n\nSearch words: python next, skip iteration, continue, break, stop loop, exit loop early",
    "code": "out = []\nfor v in [1, -3, 5]:\n    if v < 0:\n        continue\n    out.append(v)\nout\n#> [1, 5]",
    "comment": "**Why / when:** `continue` ends this pass and goes to the next item; `break` ends the whole loop (the rest of the items are never seen).\n\n**R version:** `next`, `break`\n\n**From:** Py 20",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-cf4",
    "label": "try / except / raise · catch or throw an error",
    "question": "Use it when: Keep going when something might fail, or stop with your own clear error message.\n\nSearch words: python tryCatch, catch error, exception, error handling, stop, raise error, TypeError, ValueError, isinstance, check type",
    "code": "try:\n    float('abc')\nexcept ValueError as e:\n    print('could not convert:', e)\n#> could not convert: could not convert string to float: 'abc'\nisinstance('abc', str)\n#> True",
    "comment": "**Why / when:** name the error you expect (`except ValueError`), never a bare `except:`. `raise TypeError('msg')` stops with your message. In a .qmd, a chunk meant to error needs `#| error: true`.\n\n**R version:** `tryCatch()`, `stop()`, `is.character()`\n\n**From:** Py 20",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-cf5",
    "label": "def f(args): ... return · write a function",
    "question": "Use it when: Package steps you'll reuse into a function, or return more than one value.\n\nSearch words: python function, define function, def, return, return two values, unpack, local variable, scope",
    "code": "def lo_hi(v):\n    return min(v), max(v)\nlo, hi = lo_hi([4, 9, 1])\nlo, hi\n#> (1, 9)",
    "comment": "**Why / when:** you must write `return`; without it the function gives `None`. `return a, b` returns a tuple you can unpack. Names created inside are local (gone afterwards).\n\n**R version:** `f <- function(v) { ... }`, last value or `return()`\n\n**From:** Py 20",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw1",
    "label": "pd.concat([a, b]) / axis=1 · stack rows, or line up columns by label",
    "question": "Use it when: Stack two files with the same columns (label each batch first), or put Series side by side matched by index.\n\nSearch words: concat, bind_rows, rbind, cbind, stack rows, append rows, combine files, side by side, axis=1",
    "code": "both = pd.concat([q1.assign(quiz=\"q1\"), q2.assign(quiz=\"q2\")], ignore_index=True)\nboth.shape\n#> (6, 3)\nside = pd.concat([q1.set_index(\"student_id\")[\"score\"].rename(\"q1\"),\n                  q2.set_index(\"student_id\")[\"score\"].rename(\"q2\")], axis=1)\nprint(side)\n#>               q1    q2\n#> student_id\n#> 101         60.0  68.0\n#> 104         82.0  85.0\n#> 107         75.0   NaN\n#> 125          NaN  86.0",
    "comment": "**Why / when:** `axis=0` (default) puts rows under rows, matching **column names**; `ignore_index=True` renumbers. `axis=1` puts columns side by side, matching **row labels**, so `set_index(\"student_id\")` first or you pair different people.\n\n**R version:** `dplyr::bind_rows(a, b)`; side by side by key is a `full_join`\n\n**From:** Rec 12",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw2",
    "label": "a.merge(b, on=, how=, validate=, indicator=) · join two tables by a key",
    "question": "Use it when: Attach columns from another table by an ID (left/inner/right/outer join), and check what matched.\n\nSearch words: merge, join, left_join, inner_join, full_join, right_join, lookup, match rows, key, indicator, validate, left_on, right_on",
    "code": "m = roster.merge(q2, on=\"student_id\", how=\"outer\",\n                 validate=\"one_to_one\", indicator=True)\nprint(m)\n#>    student_id section  score      _merge\n#> 0         101      AM   68.0        both\n#> 1         104      PM   85.0        both\n#> 2         107      AM    NaN   left_only\n#> 3         125     NaN   86.0  right_only",
    "comment": "**Why / when:** `how=` decides who survives: `inner` (both), `left` (all of `a`), `right`, `outer` (either). `indicator=True` adds `_merge` = both / left_only / right_only. `validate=\"one_to_one\"` / `\"many_to_one\"` raises an error instead of silently multiplying rows. Different key names: `left_on=`, `right_on=`.\n\n**R version:** `left_join(a, b, by = \"student_id\")`, `inner_join()`, `full_join()`\n\n**From:** Rec 12, Py 21",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw3",
    "label": "df.set_index([a, b]) / .loc[(x, y)] / .xs() / .reset_index() · a two-level index",
    "question": "Use it when: Index rows by two columns (student and quiz) and look up one or both levels.\n\nSearch words: multiindex, set_index, reset_index, xs, two level index, hierarchical index, loc tuple, sort_index",
    "code": "s = pd.concat([q1.assign(quiz=\"q1\"), q2.assign(quiz=\"q2\")])\nix = s.set_index([\"student_id\", \"quiz\"]).sort_index()\nprint(ix.loc[(101, \"q2\"), \"score\"])\n#> 68\nix.xs(\"q2\", level=\"quiz\")[\"score\"].tolist()\n#> [68, 85, 86]",
    "comment": "**Why / when:** `.loc[outer]` gives every inner row; `.loc[(outer, inner)]` (a tuple) gives one row; `.xs(value, level=\"name\")` selects on the **inner** level. `.reset_index()` turns the levels back into columns.\n\n**R version:** no direct equivalent; use `filter(student_id == 101, quiz == \"q2\")`\n\n**From:** Rec 12",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw4",
    "label": "df.pivot(index=, columns=, values=) · long → wide",
    "question": "Use it when: One row per student and one column per quiz, so you can subtract columns.\n\nSearch words: pivot, pivot_wider, spread, long to wide, reshape, wide format, one column per",
    "code": "long = pd.DataFrame({\"student_id\": [101, 101, 104], \"quiz\": [\"q1\", \"q2\", \"q1\"],\n                     \"score\": [60, 68, 82]})\nprint(long.pivot(index=\"student_id\", columns=\"quiz\", values=\"score\"))\n#> quiz          q1    q2\n#> student_id\n#> 101         60.0  68.0\n#> 104         82.0   NaN",
    "comment": "**Why / when:** `index` = row, `columns` = which column, `values` = cell content. Missing combinations become `NaN` (don't fill with 0). Each (index, columns) pair must be **unique**, or you get `ValueError: Index contains duplicate entries`; use `pivot_table` then.\n\n**R version:** `pivot_wider(names_from = quiz, values_from = score)`\n\n**From:** Rec 12, Py 21",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw5",
    "label": "df.pivot_table(..., aggfunc=\"max\") · long → wide when a cell has several rows",
    "question": "Use it when: Reshape when there are repeats (retakes) and you need a rule to combine them.\n\nSearch words: pivot_table, aggfunc, retake, duplicates pivot, max per cell, aggregate pivot, values_fn",
    "code": "tries = pd.DataFrame({\"student_id\": [101, 101, 101], \"quiz\": [\"q1\", \"q2\", \"q2\"],\n                      \"score\": [60, 68, 88]})\nprint(tries.pivot_table(index=\"student_id\", columns=\"quiz\",\n                        values=\"score\", aggfunc=\"max\"))\n#> quiz        q1  q2\n#> student_id\n#> 101         60  88",
    "comment": "**Why / when:** `aggfunc` turns all rows in one cell into one number: `\"max\"`, `\"min\"`, `\"first\"`, `\"last\"`, `\"sum\"`. **The default is `\"mean\"`**, which would give (68 + 88) / 2 = 78, so always write it.\n\n**R version:** `pivot_wider(..., values_fn = max)`\n\n**From:** Rec 12, Py 21",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw6",
    "label": "df.melt(id_vars=, value_vars=, var_name=, value_name=) · wide → long",
    "question": "Use it when: Turn quiz columns into rows (one row per student-quiz) for plotting or another system.\n\nSearch words: melt, pivot_longer, gather, wide to long, reshape, long format, unpivot",
    "code": "wide = pd.DataFrame({\"student_id\": [101, 107], \"q1\": [60, 75], \"q2\": [68, None]})\nprint(wide.melt(id_vars=\"student_id\", value_vars=[\"q1\", \"q2\"],\n                var_name=\"quiz\", value_name=\"score\"))\n#>    student_id quiz  score\n#> 0         101   q1   60.0\n#> 1         107   q1   75.0\n#> 2         101   q2   68.0\n#> 3         107   q2    NaN",
    "comment": "**Why / when:** Old column names go to `var_name`, cell values to `value_name`; `id_vars` is copied to every row and must be a **column** (`reset_index()` first if it's the index). Rows = students × value columns, including `NaN` cells.\n\n**R version:** `pivot_longer(cols = c(q1, q2), names_to = \"quiz\", values_to = \"score\")`\n\n**From:** Rec 12, Py 21",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw7",
    "label": ".unstack(\"level\") / .stack() · move an index level to the columns and back",
    "question": "Use it when: The labels are already in a MultiIndex and you want them as columns (or back).\n\nSearch words: unstack, stack, multiindex to columns, reshape index, wide from index",
    "code": "ix = pd.Series([60, 68, 82, 85],\n               index=pd.MultiIndex.from_product([[101, 104], [\"q1\", \"q2\"]],\n                                                names=[\"student_id\", \"quiz\"]))\nw = ix.unstack(\"quiz\")\nprint(w)\n#> quiz        q1  q2\n#> student_id\n#> 101         60  68\n#> 104         82  85\nw.stack().tolist()\n#> [60, 68, 82, 85]",
    "comment": "**Why / when:** Same reshaping as `pivot` / `melt` but for labels in the **index**. Only rearranges values, no arithmetic.\n\n**R version:** `pivot_wider()` / `pivot_longer()`\n\n**From:** Rec 12, Py 21",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw8",
    "label": "a.combine_first(b) / .duplicated(keep=False) · fill gaps from a backup; see repeated keys",
    "question": "Use it when: Keep the main value and fill only its missing values from a second source; list every row of a repeated key.\n\nSearch words: combine_first, coalesce, fill from another, backup, duplicated, keep=False, drop_duplicates, repeated rows",
    "code": "primary = pd.Series({101: 68.0, 107: float(\"nan\")})\nbackup = pd.Series({101: 69, 107: 80})\nprimary.combine_first(backup).tolist()\n#> [68.0, 80.0]\nd = pd.DataFrame({\"id\": [101, 101, 104], \"quiz\": [\"q2\", \"q2\", \"q1\"]})\nd.duplicated([\"id\", \"quiz\"], keep=False).tolist()\n#> [True, True, False]",
    "comment": "**Why / when:** `combine_first`: `a` wins, `b` only fills `a`'s `NaN` (so 101 keeps 68, not the higher 69). It returns the **union** of labels, so `.reindex()` to the roster afterwards. `duplicated(cols, keep=False)` marks **all** copies of a repeat; the default marks only the 2nd onward.\n\n**R version:** `coalesce(a, b)`; `duplicated()` / `janitor::get_dupes()`\n\n**From:** Rec 12",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw9",
    "label": "pd.read_table(f, sep=\"::\", header=None, names=[...], engine=\"python\") · read a file with an odd separator",
    "question": "Use it when: The file isn't a plain CSV: fields split by '::', '|', tabs or spaces, and/or no header line.\n\nSearch words: read_table, read.table, read_delim, separator, delimiter, sep, ::, no header, header=None, column names, names=, .dat file, tab separated",
    "code": "import io\nraw = \"1::F::25\\n2::M::56\\n\"\npd.read_table(io.StringIO(raw), sep=\"::\", header=None,\n              names=[\"user_id\", \"gender\", \"age\"], engine=\"python\")\n#>    user_id gender  age\n#> 0        1      F   25\n#> 1        2      M   56",
    "comment": "**Why / when:** `sep=` is the separator (`read_csv` is the same function with `sep=\",\"`). A separator longer than one character needs `engine=\"python\"`. `header=None` means the first line is data; `names=` gives the columns. Leave out `header=None` and your first row becomes the column names. (`io.StringIO` just lets the example read from a string; in practice you pass a file path or URL.)\n\n**R version:** `readr::read_delim(f, delim = \"::\", col_names = c(...))`\n\n**From:** Py 21 (MovieLens)",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw10",
    "label": "df.groupby(\"g\").apply(f) / .groupby(\"g\").head(n) · run your own function on each group (top n per group)",
    "question": "Use it when: The per-group step isn't a single number: the top 5 rows of each group, the biggest bill per day, any function that takes a DataFrame.\n\nSearch words: groupby apply, apply function to each group, top n per group, slice_max, group_modify, biggest per group, first rows of each group, nlargest by group",
    "code": "t = pd.DataFrame({\"g\": [\"a\", \"a\", \"a\", \"b\", \"b\"], \"x\": [3, 9, 5, 7, 1]})\ndef top(df, n=2, column=\"x\"):\n    return df.sort_values(column, ascending=False)[:n]\nt.groupby(\"g\").apply(top)\n#>      x\n#> g\n#> a 1  9\n#>   2  5\n#> b 3  7\n#>   4  1\nt.groupby(\"g\").apply(top, n=1)\n#>      x\n#> g\n#> a 1  9\n#> b 3  7\nt.sort_values(\"x\", ascending=False).groupby(\"g\").head(1)\n#>    g  x\n#> 1  a  9\n#> 3  b  7",
    "comment": "**Why / when:** `apply` splits the rows by group, calls your function on each piece (a DataFrame), and stacks the results with the group as the outer index. Arguments after the function go to it for every group. For plain \"top n\", sorting once and then `.groupby().head(n)` gives the same rows and keeps the group column.\n\n**Watch out:** in pandas 3 the grouping column is dropped from what `apply` returns; it's only in the index (`.reset_index(level=0)` to get it back).\n\n**R version:** `group_by(g) |> slice_max(x, n = 2)`; `group_modify()`\n\n**From:** Py 21",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw11",
    "label": "pd.crosstab(a, b) / pivot_table(margins=True) · counts of two categories, with totals",
    "question": "Use it when: How many rows in each combination of two categories, or a pivot table with an All row and column.\n\nSearch words: crosstab, cross tab, two-way table, table(a, b), contingency table, counts by two, margins, totals, addmargins, All row",
    "code": "t = pd.DataFrame({\"day\": [\"Sat\", \"Sat\", \"Sun\", \"Sun\", \"Sun\"],\n                  \"smoker\": [\"No\", \"Yes\", \"No\", \"No\", \"Yes\"],\n                  \"bill\": [10, 20, 30, 40, 50]})\npd.crosstab(t.day, t.smoker, margins=True)\n#> smoker  No  Yes  All\n#> day\n#> Sat      1    1    2\n#> Sun      2    1    3\n#> All      3    2    5\nt.pivot_table(index=\"day\", columns=\"smoker\", values=\"bill\",\n              aggfunc=\"sum\", margins=True)\n#> smoker  No  Yes  All\n#> day\n#> Sat     10   20   30\n#> Sun     70   50  120\n#> All     80   70  150",
    "comment": "**Why / when:** `crosstab` counts rows per combination (rows = first argument). `margins=True` adds **All** totals; in a pivot table with a mean, the All cell is the mean of all the rows, not the average of the cells. `fill_value=0` fills empty cells (right for counts, wrong for means).\n\n**R version:** `table(t$day, t$smoker)` + `addmargins()`\n\n**From:** Py 21",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw12",
    "label": "a + \"_\" + b / .str.split(\"_\").str[0] / .str.rsplit(\"_\", n=1) · paste text columns, split them apart",
    "question": "Use it when: Build a label from two columns (height + cm → height_cm) or split one column into two.\n\nSearch words: paste, paste0, unite, concatenate strings, combine text columns, split, separate, strsplit, str.split, rsplit, before underscore, after underscore",
    "code": "d = pd.DataFrame({\"variable\": [\"height\", \"blood_pressure\"], \"units\": [\"cm\", \"mmHg\"]})\nlab = d.variable + \"_\" + d.units\nlab\n#> 0              height_cm\n#> 1    blood_pressure_mmHg\n#> dtype: str\nlab.str.split(\"_\").str[0]\n#> 0    height\n#> 1     blood\n#> dtype: object\nlab.str.rsplit(\"_\", n=1).str[0]\n#> 0            height\n#> 1    blood_pressure\n#> dtype: object\nlab.str.rsplit(\"_\", n=1).str[1]\n#> 0      cm\n#> 1    mmHg\n#> dtype: object",
    "comment": "**Why / when:** `+` on text columns pastes them row by row. `.str.split(\"_\")` gives a list per row and `.str[0]` takes the first piece. It splits at **every** `_`, so `blood_pressure_mmHg` → `blood`; `.str.rsplit(\"_\", n=1)` splits once from the right. Slide 9 does the same with `.apply(lambda x: x.split('_')[0])`.\n\n**R version:** `paste(a, b, sep = \"_\")`; `separate(x, into = c(\"variable\", \"units\"), sep = \"_\")`\n\n**From:** Py 21",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw13",
    "label": "json.load(f) / json.loads(s) / .keys() · open a JSON file and look inside",
    "question": "Use it when: Data comes as .json (an API, Canvas file, nested records) and you need to see its structure before making a table.\n\nSearch words: json, json.load, json.loads, read json, fromJSON, read_json, jsonlite, keys, nested, hierarchical, open file, with open",
    "code": "import json\ntext = '[{\"id\": 1, \"tags\": [\"a\", \"b\"], \"info\": {\"city\": \"NYC\"}}, {\"id\": 2, \"tags\": [], \"info\": {\"city\": null}}]'\nmeta = json.loads(text)          # from a file: with open(f, encoding='utf-8') as fh: meta = json.load(fh)\ntype(meta), len(meta)\n#> (<class 'list'>, 2)\nmeta[0].keys()\n#> dict_keys(['id', 'tags', 'info'])\nmeta[0]['info']['city'], meta[1]['tags']\n#> ('NYC', [])",
    "comment": "**Why / when:** `json.load(file)` / `json.loads(string)` turn JSON into Python: `[ ]` → list, `{ }` → dict, `null` → `None`. Look at `type()`, `len()` and `.keys()` first, then dig in with one bracket per level (`meta[0]['info']['city']`). Lists inside are \"any number of things\" (authors, tags): those decide what one row of your table will be.\n\n**R version:** `jsonlite::read_json(f)` (lists) or `fromJSON(f)` (simplified)\n\n**From:** Py 22",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw14",
    "label": "for + record.copy() + list.extend() → pd.DataFrame(records) · nested records to one row per item",
    "question": "Use it when: Each record holds a list (authors per article, instructors per course) and you want one row per record/item combination.\n\nSearch words: flatten, unnest, unnest_longer, one row per author, list of dicts, records, extend, append, copy, dict copy, step_two, hierarchical to tabular, nested json to dataframe",
    "code": "arts = [{\"url\": \"u1\", \"people\": [\"Ann\", \"Raj\"]},\n        {\"url\": \"u2\", \"people\": [\"Tom\"]},\n        {\"url\": \"u3\", \"people\": []}]\ndef rows_for(a):\n  record = {\"url\": a[\"url\"]}\n  out = []\n  for name in a[\"people\"]:\n    r = record.copy()            # a new dict for each person\n    r[\"name\"] = name\n    out.append(r)\n  return out\nrecords = []\nfor a in arts:\n  records.extend(rows_for(a))     # extend, not append\npd.DataFrame(records)\n#>   url name\n#> 0  u1  Ann\n#> 1  u1  Raj\n#> 2  u2  Tom",
    "comment": "**Why / when:** build **one dict per row**, collect them in a list, then `pd.DataFrame(list_of_dicts)`. `.copy()` stops every row from being the same dict (all showing the last name); `extend` adds the dicts one by one (`append` would add whole lists). Records with an empty list (u3) produce **no rows**: compare counts before and after.\n\n**R version:** `tidyr::unnest_longer(df, people)` or `map(arts, rows_for) |> list_flatten() |> bind_rows()`\n\n**From:** Py 22",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw15",
    "label": "pd.json_normalize(data, record_path=[...], meta=[...]) · flatten nested JSON in one line",
    "question": "Use it when: You want nested dicts spread into columns, or one row per item of a list inside each record, without writing the loop.\n\nSearch words: json_normalize, normalize, flatten json, nested columns, record_path, meta, unnest_wider, unnest_longer, flatten = TRUE",
    "code": "arts = [{\"url\": \"u1\", \"head\": {\"main\": \"A\"}, \"people\": [{\"first\": \"Ann\"}, {\"first\": \"Raj\"}]},\n        {\"url\": \"u2\", \"head\": {\"main\": \"B\"}, \"people\": [{\"first\": \"Tom\"}]}]\npd.json_normalize(arts)[[\"url\", \"head.main\"]]\n#>   url head.main\n#> 0  u1         A\n#> 1  u2         B\npd.json_normalize(arts, record_path=\"people\", meta=[\"url\", [\"head\", \"main\"]])\n#>   first url head.main\n#> 0   Ann  u1         A\n#> 1   Raj  u1         A\n#> 2   Tom  u2         B",
    "comment": "**Why / when:** without `record_path`, one row per record and nested dicts become dotted columns (`head.main`). With `record_path`, one row per item of that list; `meta` copies record-level fields on (a nested one as a list of keys: `[\"head\", \"main\"]`). Missing values become `NaN`; records with an empty list are dropped. Not in the lectures: a quick way to check your loop.\n\n**R version:** `tidyr::unnest_wider()` / `unnest_longer()`, `jsonlite::fromJSON(f, flatten = TRUE)`\n\n**From:** Py 22",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-dw16",
    "label": "x[-6:] / .str[-5:-1] / .str.strip(\"()\") / .str.extract(r\"\\((\\d{4})\\)$\") · pull part of a text column",
    "question": "Use it when: A number is stuck inside text (the year in \"Toy Story (1995)\", a code at the end of an ID) and you need it as a number.\n\nSearch words: substring, slice string, last characters, str_sub, substr, extract year, str_extract, regex, strip, remove parentheses, str.replace, gsub, str_remove_all, astype int",
    "code": "t = pd.Series([\"Toy Story (1995)\", \"Heat (1995)\", \"Psycho (1960)\"])\nt.str[-6:]\n#> 0    (1995)\n#> 1    (1995)\n#> 2    (1960)\n#> dtype: str\nt.str[-5:-1].astype(int)\n#> 0    1995\n#> 1    1995\n#> 2    1960\n#> dtype: int64\nt.str[-6:].str.strip(\"()\").astype(int)\n#> 0    1995\n#> 1    1995\n#> 2    1960\n#> dtype: int64\nt.str.extract(r\"\\((\\d{4})\\)$\")[0].astype(int)\n#> 0    1995\n#> 1    1995\n#> 2    1960\n#> Name: 0, dtype: int64",
    "comment": "**Why / when:** `.str[a:b]` slices every value like a string (`-6:` = last 6 characters; the stop position is not included). `.str.strip(\"()\")` removes those characters from both ends. `.str.extract(pattern)` keeps only what's inside `( )` in the regex, and only if it matches: safest when some values might not end in a year. Finish with `.astype(int)` to do math. `.str.replace({\"(\": \"\", \")\": \"\"})` (Py 22's slide) needs **pandas 3**; in pandas 2 chain two `.str.replace` calls.\n\n**R version:** `str_sub(x, -5, -2)`, `str_remove_all(x, \"[()]\")`, `str_extract(x, \"\\\\d{4}\")`, then `as.integer()`\n\n**From:** Py 22",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-st1",
    "label": "scipy.stats .pmf / .pdf / .cdf / .ppf / .rvs · d/p/q/r for any distribution",
    "question": "Use it when: You need a probability, a quantile or random draws from a named distribution (binomial, Poisson, normal, t).\n\nSearch words: dbinom, pbinom, qbinom, rbinom, dpois, ppois, rpois, dnorm, pnorm, qnorm, rnorm, qt, pmf, pdf, cdf, ppf, icdf, rvs, sample, sf, probability, quantile, percentile, distribution, bernoulli, poisson, normal, Normal, norm, scipy",
    "code": "import scipy.stats\nscipy.stats.poisson.pmf(2, mu=3)            # dpois(2, 3)\n#> np.float64(0.22404180765538775)\nscipy.stats.poisson.cdf(2, mu=3)            # ppois(2, 3)\n#> np.float64(0.42319008112684364)\nscipy.stats.norm.ppf(0.975)                 # qnorm(0.975)\n#> np.float64(1.959963984540054)\nscipy.stats.norm.rvs(loc=62, scale=2.5, size=3, random_state=1)   # rnorm(3, 62, 2.5)\n#> array([66.06086341, 60.47060897, 60.67957062])\nX = scipy.stats.Normal(mu=62, sigma=2.5)    # new style (SciPy >= 1.15)\nX.cdf(65), X.icdf(0.9)\n#> (np.float64(0.8849303297782918), np.float64(65.2038789138615))",
    "comment": "**Why / when:** every SciPy distribution has the same four methods: `.pmf` (discrete) or `.pdf` (continuous) = R's **d**, `.cdf` = **p**, `.ppf` = **q**, `.rvs(size=)` = **r**. Parameters have their own names: `p=` (bernoulli), `n=, p=` (binom), `mu=` (poisson), `loc=` mean and `scale=` SD (norm). The **new** `scipy.stats.Normal(mu=, sigma=)` sets them once and uses `.icdf` and `.sample(shape=)`. `.sf(x)` = 1 − cdf.\n\n**R version:** `dbinom`, `pbinom`, `qnorm`, `rnorm`, `dpois`…\n\n**From:** Py 23",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-st2",
    "label": "scipy.stats.ttest_1samp / ttest_ind(equal_var=False) / ks_2samp · t tests and KS test",
    "question": "Use it when: You need a one-sample or two-sample test of means, or to compare two whole distributions.\n\nSearch words: t.test, ks.test, ttest, ttest_ind, ttest_1samp, ks_2samp, welch, pooled, var.equal, equal_var, p-value, pvalue, hypothesis test, two sample, compare means, confidence interval",
    "code": "import scipy.stats, pandas as pd\ntips = pd.read_csv(\"https://tinyurl.com/5206tips\")\nd = tips.loc[tips.time == \"Dinner\", \"total_bill\"]\nl = tips.loc[tips.time == \"Lunch\", \"total_bill\"]\nscipy.stats.ttest_ind(d, l, equal_var=False)       # R: t.test(d, l)\n#> TtestResult(statistic=np.float64(3.122986183296264), pvalue=np.float64(0.002166573514803896), df=np.float64(143.29265556532653))\nr = scipy.stats.ttest_1samp(d, popmean=20)          # R: t.test(d, mu = 20)\nr.pvalue, r.confidence_interval()\n#> (np.float64(0.24893021865818368), ConfidenceInterval(low=np.float64(19.437130160633355), high=np.float64(22.157188021184826)))\nscipy.stats.ks_2samp(d, l).pvalue                  # R: ks.test(d, l)\n#> np.float64(0.0023446425195240866)",
    "comment": "**Why / when:** `ttest_1samp(x, popmean=m)`: H0 mean = m. `ttest_ind(a, b)`: H0 equal means; SciPy's default is the **pooled** test (`df = n1 + n2 − 2`), R's default is **Welch**, so add `equal_var=False` to match R. `ks_2samp(a, b)`: H0 same distribution (catches spread/shape differences the t test misses). Results have `.statistic`, `.pvalue`, `.df`.\n\n**R version:** `t.test()`, `ks.test()`\n\n**From:** Py 23",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-st3",
    "label": "smf.ols(\"y ~ x1 + x2\", data=df).fit() / .params / .summary() / .predict() / .resid · linear regression",
    "question": "Use it when: You want R's lm(): fit a regression with a formula, get coefficients, p-values, R² and predictions.\n\nSearch words: lm, ols, regression, linear model, formula, coef, coefficients, summary, fitted, predict, residuals, resid, r-squared, rsquared, confint, conf_int, pvalues, statsmodels, smf, sm.OLS, add_constant, patsy, dmatrices",
    "code": "import statsmodels.formula.api as smf\nm = smf.ols(\"tip ~ total_bill + size\", data=tips).fit()\nm.params.round(4)\n#> Intercept     0.6689\n#> total_bill    0.0927\n#> size          0.1926\n#> dtype: float64\nm.rsquared.round(3), m.pvalues[\"size\"].round(4)\n#> (np.float64(0.468), np.float64(0.0249))\nm.predict(pd.DataFrame({\"total_bill\": [30], \"size\": [2]}))\n#> 0    3.83554\n#> dtype: float64",
    "comment": "**Why / when:** formula + DataFrame + `.fit()` = R's `lm()`, intercept included. `.params` (`coef`), `.summary()`, `.conf_int()` (`confint`), `.pvalues`, `.rsquared`, `.fittedvalues` / `.predict()` (`fitted`), `.predict(new_df)` (`predict(newdata=)`), `.resid`. `C(g)` in a formula = `factor(g)`. The matrix version `sm.OLS(y, X)` has **no intercept** unless X has one (`sm.add_constant(X)`, or build X with `patsy.dmatrices`).\n\n**R version:** `lm(tip ~ total_bill + size, data = tips)`\n\n**From:** Py 23",
    "key": false,
    "lang": "python"
   },
   {
    "id": "kit-04-st4",
    "label": "AutoReg(y, lags=[1]).fit() / y.shift(1) · AR(1) time-series model, lagged values",
    "question": "Use it when: Each value depends on the previous one (yearly, monthly data) and you want the AR(1) coefficient, or a lagged column.\n\nSearch words: ar, arima, autoregressive, AR(1), lag, lagged, shift, time series, sunspots, autoreg, forecast",
    "code": "import statsmodels.api as sm\nfrom statsmodels.tsa.ar_model import AutoReg\ny = sm.datasets.sunspots.load_pandas().data[\"SUNACTIVITY\"]\nres = AutoReg(y, lags=[1]).fit()\nres.params\n#> const             8.786942\n#> SUNACTIVITY.L1    0.823787\n#> dtype: float64\ny.shift(1).head(3)                    # last year's value on this year's row\n#> 0     NaN\n#> 1     5.0\n#> 2    11.0\n#> Name: SUNACTIVITY, dtype: float64",
    "comment": "**Why / when:** AR(1): Yₜ = α + ρ·Yₜ₋₁ + εₜ. `L1` = ρ̂ (how much carries over); long-run mean = α / (1 − ρ). `.conf_int()`, `.summary()`, `.predict(start=, end=)` on the fit. It equals OLS of `y` on `y.shift(1)`.\n\n**R version:** `arima(y, order = c(1, 0, 0))`; `dplyr::lag(y)`\n\n**From:** Py 23",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "test-03": {
  "type": "test",
  "num": "03",
  "title": "Python Quiz drill: HW 4 Q3-style pandas problems (with answers)",
  "date": "2026-11-16",
  "exams": [
   "Python Quiz"
  ],
  "topics": [
   "practice test",
   "answer key",
   "read_csv",
   "names",
   "parse_dates",
   "index_col",
   "shape",
   "date range",
   "isna",
   "corr",
   "new column",
   "mean axis",
   "idxmin",
   "idxmax",
   "boolean mask",
   "groupby",
   "value_counts",
   "timedelta",
   "describe"
  ],
  "pdfs": [
   {
    "name": "two_surveys.csv",
    "size": 2756,
    "type": "text/csv"
   },
   {
    "name": "taxis.csv",
    "size": 869349,
    "type": "text/csv"
   }
  ],
  "notes": "**Python quiz drill, built like HW 4 Q3 (the pandas part).** Professor Goodrich said much of the Wednesday quiz will look like Q3: `read_csv` with `names` / `parse_dates` / `index_col`, then observations and date range, missing values, a correlation, and a new column. **These are new problems on different data, not HW 4 answers.**\n\n- **Set A** (`two_surveys.csv`, **simulated** to look like a FRED download): the same steps as Q3, plus *which quarter*, *how many rows meet a condition* and a plot.\n- **Set B** (`taxis.csv`, **real** NYC taxi trips): the same skills when the dates are **columns**, not the index.\n\n**How to use it:** do each problem in a `{python}` chunk **before** opening the answer. Time yourself: the real quiz is 45 minutes. Every answer below was run (pandas 3.0); `#>` lines are output.\n\n**The Q3 pattern in one table:**\n\n| Question | Code | Trap |\n|---|---|---|\n| how many observations | `df.shape[0]` / `len(df)` | `.size` counts cells |\n| date range (dates = index) | `df.index.min()`, `df.index.max()` | `df[\"date\"]` → KeyError after `index_col` |\n| date range (dates = column) | `df[\"date\"].min()` | needs `parse_dates` or it's text |\n| missing per variable | `df.isna().sum()` | `== np.nan` is always False |\n| correlation | `df[\"a\"].corr(df[\"b\"])` | already skips missing pairs |\n| new column = average | `df[\"new\"] = (df[\"a\"] + df[\"b\"]) / 2` | vs `.mean(axis=\"columns\")`: differs where one is NaN |\n| which row is max/min | `.idxmax()` / `.idxmin()` | `.argmax()` gives a position |\n| how many rows meet a condition | `(df[\"a\"] < 0).sum()` | `&` + parentheses, never `and` |",
  "takeaways": [
   "After index_col=\"quarter\", the dates are surveys.index, NOT a column: use .index.min() / .index.max().",
   "Observations = .shape[0] or len(df); .size is rows × columns.",
   "df.isna().sum() = missing per column; .corr() already uses only rows where both values exist.",
   "(a + b) / 2 is NaN if either is missing; df[[\"a\", \"b\"]].mean(axis=\"columns\") skips the missing one. Say which you used.",
   "New column: df[\"new\"] = ... with brackets; df.new = ... does not add a column.",
   ".idxmax() / .idxmin() give the label (the date); .argmax() gives a position.",
   "Count rows meeting a condition: (condition).sum(); combine with & and parentheses.",
   "Subtracting two date columns gives a Timedelta: .dt.total_seconds() / 60 for minutes.",
   "Write the answer in a sentence under each chunk, not just the output."
  ],
  "updatedAt": "2026-11-16T20:30:00Z",
  "chunks": [
   {
    "id": "test-03-a0",
    "label": "Setup A · read the file exactly like HW 4",
    "question": "Download two_surveys.csv (Files, above) into your Python project folder. Read it so the columns are called quarter, a_growth and b_growth, the quarter column is read as dates, and the dates are the row labels.",
    "code": "import pandas as pd\nsurveys = pd.read_csv(\"two_surveys.csv\",\n                      header=0,\n                      names=[\"quarter\", \"a_growth\", \"b_growth\"],\n                      parse_dates=[\"quarter\"],\n                      index_col=\"quarter\")\nsurveys.head()\n#>             a_growth  b_growth\n#> quarter                       \n#> 1990-01-01       1.5       NaN\n#> 1990-04-01       2.2       NaN\n#> 1990-07-01       6.8       NaN\n#> 1990-10-01       0.4       NaN\n#> 1991-01-01       5.8       NaN",
    "comment": "Same `read_csv` call as HW 4 Q3, on a **simulated** file built to look like a FRED download (real FRED isn't reachable from here, and this keeps the answers checkable). The raw file's header is `observation_date,SURVEYA_GR,SURVEYB_GR`:\n\n| Argument | Does |\n|---|---|\n| `header=0` | line 1 is the header… |\n| `names=[...]` | …and gets **replaced** by these three names |\n| `parse_dates=[\"quarter\"]` | read that column as **dates** (`Timestamp`), not text |\n| `index_col=\"quarter\"` | make the dates the **row labels**, so there are only **2 columns** |\n\n**Watch out:** `names=` must have **one name per column in the file** (3 here, counting the date column), and the names in `parse_dates` / `index_col` are the **new** names, not the file's.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "test-03-a1",
    "label": "Problem A.1 · Observations and date range",
    "question": "How many observations are there and what is the date range that they span?",
    "code": "surveys.shape[0]          # number of rows = observations\n#> 143\nlen(surveys)              # same thing\n#> 143\nsurveys.index.min(), surveys.index.max()\n#> (Timestamp('1990-01-01 00:00:00'), Timestamp('2025-07-01 00:00:00'))",
    "comment": "**143 quarters, from 1990-01-01 (1990 Q1) to 2025-07-01 (2025 Q3).**\n\n- Rows: `.shape[0]` or `len()`. **Not** `.size` (that's 143 × 2 = 286 cells).\n- Dates: they're the **index**, so it's `surveys.index.min()` / `.max()`. `surveys[\"quarter\"]` gives `KeyError`, because `index_col` moved it out of the columns.\n\n**On the quiz, write the answer in a sentence** below the chunk too, not just the output.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "test-03-a2",
    "label": "Problem A.2 · Missing values per variable",
    "question": "How many values are missing on each of the variables in surveys?",
    "code": "surveys.isna().sum()\n#> a_growth     2\n#> b_growth    10\n#> dtype: int64",
    "comment": "`.isna()` makes True/False for every cell; `.sum()` adds the Trues **down each column** (True = 1). R: `colSums(is.na(surveys))`.\n\n`b_growth` is missing at the **start and end** (the series starts later and isn't released yet), like GDI in HW 4.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "test-03-a3",
    "label": "Problem A.3 · Correlation of the observed values",
    "question": "What is the correlation between the observed values of a_growth and b_growth? How many quarters does it use?",
    "code": "surveys[\"a_growth\"].corr(surveys[\"b_growth\"])\n#> np.float64(0.9616179176916864)\nsurveys.corr()                          # the whole 2 x 2 matrix\n#>           a_growth  b_growth\n#> a_growth  1.000000  0.961618\n#> b_growth  0.961618  1.000000\nsurveys.notna().all(axis=\"columns\").sum()   # quarters where BOTH are observed\n#> np.int64(131)",
    "comment": "**r ≈ 0.96.** `.corr()` uses only the **131 quarters where both are observed** (pairwise deletion), which is what \"observed values\" means. No `dropna()` needed first.\n\n`notna().all(axis=\"columns\")` is True for a row only if **every** column is present; summing counts those rows.\n\n**Two ways to ask:** `col1.corr(col2)` gives one number; `df.corr()` gives the matrix (read the off-diagonal).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "test-03-a4",
    "label": "Problem A.4 · New column: the average of the two",
    "question": "Create a new column avg_growth that is the average of a_growth and b_growth. How many missing values does it have?",
    "code": "surveys[\"avg_growth\"] = (surveys[\"a_growth\"] + surveys[\"b_growth\"]) / 2\nsurveys[\"avg_growth\"].isna().sum()\n#> np.int64(12)\nsurveys[\"avg_growth2\"] = surveys[[\"a_growth\", \"b_growth\"]].mean(axis=\"columns\")\nsurveys[\"avg_growth2\"].isna().sum()\n#> np.int64(0)\nsurveys.head(3)\n#>             a_growth  b_growth  avg_growth  avg_growth2\n#> quarter                                                \n#> 1990-01-01       1.5       NaN         NaN          1.5\n#> 1990-04-01       2.2       NaN         NaN          2.2\n#> 1990-07-01       6.8       NaN         NaN          6.8",
    "comment": "The two ways **only differ where one value is missing**:\n\n| | Formula | Missing quarters |\n|---|---|---|\n| Way 1 | `(a + b) / 2` | **12**: NaN whenever either is NaN |\n| Way 2 | `df[[\"a\", \"b\"]].mean(axis=\"columns\")` | **0**: falls back to the one that exists |\n\nFor \"the average of the two measures\", **Way 1 is the honest one**: a quarter with only `a_growth` isn't an average of two measures. Way 2 quietly mixes one-measure and two-measure quarters. Either can get credit if you **say which you chose and why**.\n\n**Watch out:** `surveys.avg_growth = ...` (dot) does **not** create a column. Use brackets.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "test-03-a5",
    "label": "Problem A.5 · Which quarter was the worst?",
    "question": "In which quarter was avg_growth lowest, and what was its value? Same for the highest.",
    "code": "surveys[\"avg_growth\"].idxmin()\n#> Timestamp('2020-04-01 00:00:00')\nsurveys[\"avg_growth\"].min()\n#> np.float64(-24.25)\nsurveys[\"avg_growth\"].idxmax(), surveys[\"avg_growth\"].max()\n#> (Timestamp('2020-07-01 00:00:00'), np.float64(33.1))",
    "comment": "`.idxmin()` / `.idxmax()` return the **index label**: here a date, because the dates are the index. `.argmin()` would give a **position** (a number), not the quarter.\n\nThe worst quarter is **2020 Q2 (−24.25)**, the best the bounce right after, **2020 Q3 (33.1)**. NaN rows are skipped automatically.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "test-03-a6",
    "label": "Problem A.6 · Rows that meet a condition",
    "question": "How many quarters had negative avg_growth? Show the quarters since 2008 where it was below -2.",
    "code": "(surveys[\"avg_growth\"] < 0).sum()\n#> np.int64(16)\nsurveys.loc[(surveys.index >= \"2008-01-01\") & (surveys[\"avg_growth\"] < -2),\n            [\"a_growth\", \"b_growth\", \"avg_growth\"]]\n#>             a_growth  b_growth  avg_growth\n#> quarter                                   \n#> 2008-01-01      -2.7      -2.7       -2.70\n#> 2008-07-01      -6.0      -5.9       -5.95\n#> 2008-10-01      -6.7      -4.6       -5.65\n#> 2009-01-01      -2.2      -2.6       -2.40\n#> 2020-04-01     -24.9     -23.6      -24.25",
    "comment": "- **Count rows meeting a condition:** build the True/False Series and `.sum()` it. `NaN < 0` is **False**, so missing quarters aren't counted.\n- **Two conditions:** `&`, with **each condition in parentheses**. `and` gives `ValueError: The truth value of a Series is ambiguous`.\n- **Dates compare to strings:** `surveys.index >= \"2008-01-01\"` works because the index is real dates (that's what `parse_dates` bought you).\n- `.loc[rows, [columns]]`: rows by condition, columns by name (Py 18).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "test-03-a7",
    "label": "Problem A.7 · Summary and a plot",
    "question": "Summarize the three growth columns, then plot a_growth and b_growth over time on one graph.",
    "code": "surveys[[\"a_growth\", \"b_growth\", \"avg_growth\"]].describe().round(2)\n#>        a_growth  b_growth  avg_growth\n#> count    141.00    133.00      131.00\n#> mean       2.19      2.33        2.23\n#> std        4.18      4.10        4.15\n#> min      -24.90    -23.60      -24.25\n#> 25%        0.70      1.00        0.95\n#> 50%        2.20      2.50        2.40\n#> 75%        3.50      3.50        3.38\n#> max       33.10     33.10       33.10\nsurveys[[\"a_growth\", \"b_growth\"]].plot();",
    "comment": "`.describe()` is R's `summary()`: `count` is the number **not** missing, so 141 + 2 missing = 143 ✓.\n\n`df.plot()` draws one line per column with the **dates on the x-axis** (Lecture 19). NaN makes a gap in the line.\n\n![a_growth and b_growth over time](files/plots/q3drill-lines.png)",
    "key": true,
    "lang": "python"
   },
   {
    "id": "test-03-b0",
    "label": "Setup B · real NYC taxi trips, two date columns",
    "question": "Read the seaborn taxis data from https://raw.githubusercontent.com/mwaskom/seaborn-data/master/taxis.csv (or the copy under Files) so that pickup and dropoff are dates. Assign it to taxis.",
    "code": "url = \"https://raw.githubusercontent.com/mwaskom/seaborn-data/master/taxis.csv\"\ntaxis = pd.read_csv(url, parse_dates=[\"pickup\", \"dropoff\"])\ntaxis.dtypes\n#> pickup             datetime64[us]\n#> dropoff            datetime64[us]\n#> passengers                  int64\n#> distance                  float64\n#> fare                      float64\n#> tip                       float64\n#> tolls                     float64\n#> total                     float64\n#> color                         str\n#> payment                       str\n#> pickup_zone                   str\n#> dropoff_zone                  str\n#> pickup_borough                str\n#> dropoff_borough               str\n#> dtype: object",
    "comment": "Real data: 6,433 NYC taxi trips from March 2019 (shipped with seaborn). **No `index_col` here**: the dates stay ordinary columns, and there are **two** of them, so `parse_dates` gets a list of both.\n\n`datetime64` = dates/times. Without `parse_dates` they'd be `str`, and `.min()` would compare text and subtraction (B.4) would fail.\n\nOffline: `pd.read_csv(\"taxis.csv\", parse_dates=[\"pickup\", \"dropoff\"])` with the copy under Files.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "test-03-b1",
    "label": "Problem B.1 · Observations and date range",
    "question": "How many trips are there, and what range of pickup times do they span?",
    "code": "taxis.shape\n#> (6433, 14)\ntaxis[\"pickup\"].min(), taxis[\"pickup\"].max()\n#> (Timestamp('2019-02-28 23:29:03'), Timestamp('2019-03-31 23:43:45'))",
    "comment": "**6,433 trips × 14 columns; pickups from 2019-02-28 23:29 to 2019-03-31 23:43.**\n\nThe dates are a **column** this time, so it's `taxis[\"pickup\"].min()`, not `taxis.index.min()` (the index is just 0–6432). Compare with A.1: **where the dates live decides the code.**",
    "key": true,
    "lang": "python"
   },
   {
    "id": "test-03-b2",
    "label": "Problem B.2 · Missing values",
    "question": "How many values are missing in each column? Which columns have none?",
    "code": "taxis.isna().sum()\n#> pickup              0\n#> dropoff             0\n#> passengers          0\n#> distance            0\n#> fare                0\n#> tip                 0\n#> tolls               0\n#> total               0\n#> color               0\n#> payment            44\n#> pickup_zone        26\n#> dropoff_zone       45\n#> pickup_borough     26\n#> dropoff_borough    45\n#> dtype: int64\ntaxis.columns[taxis.isna().sum() == 0]\n#> Index(['pickup', 'dropoff', 'passengers', 'distance', 'fare', 'tip', 'tolls',\n#>        'total', 'color'],\n#>       dtype='str')",
    "comment": "Text columns can be missing too: `payment` (44), the zones and boroughs. The numbers (`fare`, `tip`, ...) have none.\n\n`taxis.columns[mask]` keeps the column names where the mask is True: the \"which columns\" part.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "test-03-b3",
    "label": "Problem B.3 · Correlations",
    "question": "What is the correlation between distance and fare? Between fare and tip?",
    "code": "taxis[\"distance\"].corr(taxis[\"fare\"])\n#> np.float64(0.920107702789575)\ntaxis[\"fare\"].corr(taxis[\"tip\"])\n#> np.float64(0.4886124004721826)",
    "comment": "**distance–fare ≈ 0.92** (fare is set by the meter); **fare–tip ≈ 0.49**: weaker, because **cash tips are recorded as 0** (see B.5), which breaks the pattern. Correlation ≠ causation, but a mechanical reason like this is worth one sentence in an answer.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "test-03-b4",
    "label": "Problem B.4 · New columns from other columns",
    "question": "Create a column minutes with the length of each trip in minutes, and a column tip_pct with the tip as a percent of the fare. What is the median trip length?",
    "code": "taxis[\"minutes\"] = (taxis[\"dropoff\"] - taxis[\"pickup\"]).dt.total_seconds() / 60\ntaxis[\"tip_pct\"] = 100 * taxis[\"tip\"] / taxis[\"fare\"]\ntaxis[\"minutes\"].median()\n#> np.float64(10.9)\ntaxis[[\"fare\", \"tip\", \"minutes\", \"tip_pct\"]].head(3)\n#>    fare   tip   minutes    tip_pct\n#> 0   7.0  2.15  6.250000  30.714286\n#> 1   5.0  0.00  7.083333   0.000000\n#> 2   7.5  2.36  7.400000  31.466667",
    "comment": "- **Subtracting two date columns** gives a `Timedelta` (\"0 days 00:06:15\"). `.dt.total_seconds()` turns it into seconds, `/ 60` into minutes. R: `difftime(dropoff, pickup, units = \"mins\")`.\n- New columns are **whole-column arithmetic**, no loop (Py 18).\n- **Median 10.9 minutes.** Median is safer than mean here: a few trips have absurd lengths.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "test-03-b5",
    "label": "Problem B.5 · Average by group",
    "question": "What is the average tip_pct by payment type? How many trips used each payment type?",
    "code": "taxis.groupby(\"payment\")[\"tip_pct\"].mean().round(2)\n#> payment\n#> cash            0.00\n#> credit card    23.78\n#> Name: tip_pct, dtype: float64\ntaxis[\"payment\"].value_counts()\n#> payment\n#> credit card    4577\n#> cash           1812\n#> Name: count, dtype: int64",
    "comment": "`groupby(\"payment\")[\"tip_pct\"].mean()` is R's `tapply(tip_pct, payment, mean)`.\n\n**Cash shows 0%: not stingy riders, just unrecorded tips.** If a quiz asks \"do cash riders tip less?\", the honest answer is \"the data can't tell\". Rows with missing `payment` are left out of `groupby`, which is why 4,577 + 1,812 = 6,389, not 6,433.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "test-03-b6",
    "label": "Problem B.6 · Two conditions at once",
    "question": "How many trips were paid by credit card AND had a tip over 25% of the fare? What share of credit-card trips is that?",
    "code": "card = taxis[\"payment\"] == \"credit card\"\nbig = taxis[\"tip_pct\"] > 25\n(card & big).sum()\n#> np.int64(2435)\nround((card & big).sum() / card.sum(), 3)\n#> np.float64(0.532)",
    "comment": "Store each condition in a variable, then combine with `&`. **2,435 trips; 53.2% of credit-card trips.**\n\n`sum(mask) / sum(other mask)` is a share. `(card & big).mean()` would be the share of **all** trips instead: read which denominator the question wants.",
    "key": true,
    "lang": "python"
   }
  ]
 },
 "py-18": {
  "type": "py",
  "num": "18",
  "title": "More pandas: the tips data, .loc / .iloc, summaries, apply and text columns",
  "date": "",
  "exams": [
   "Python Quiz"
  ],
  "topics": [
   "pandas",
   "read_csv",
   "tips",
   "attributes",
   "shape",
   "size",
   "loc",
   "iloc",
   "boolean subsetting",
   "new column",
   "value_counts",
   "argmax",
   "idxmax",
   "corr",
   "describe",
   "apply",
   "axis",
   "str methods",
   "contains",
   "CategoricalDtype",
   "ordered categorical",
   "groupby"
  ],
  "pdfs": [
   {
    "name": "Lecture18 slides - More Pandas.html",
    "size": 3586534,
    "type": "text/html"
   },
   {
    "name": "tips.csv",
    "size": 6545,
    "type": "text/csv"
   }
  ],
  "notes": "Professor Goodrich's slides **Lecture18.html** (\"More Pandas\"). Lecture 17 introduced the Series and the DataFrame; this lecture *uses* a real DataFrame: the **restaurant tips** data (244 bills). Every output below came from running the code (pandas 3.1, NumPy 2.5).\n\n**Quiz:** 45-minute in-class quiz on **Python only**, Wednesday, November 18, after ~25 minutes of review. HW 4 (Python) is due Tuesday, November 17.\n\n**What's new here, in one table:**\n\n| Task | pandas | R |\n|---|---|---|\n| read a CSV | `pd.read_csv(\"file.csv\")` | `read.csv(\"file.csv\")` |\n| first rows | `tips.head()` | `head(tips)` |\n| rows by condition | `tips.loc[tips.tip > 5]` | `tips[tips$tip > 5, ]` |\n| rows/cols by position | `tips.iloc[:3, :3]` | `tips[1:3, 1:3]` |\n| some columns | `tips[[\"tip\", \"day\"]]` | `tips[, c(\"tip\", \"day\")]` |\n| one column | `tips[\"tip\"]` or `tips.tip` | `tips$tip` |\n| new column | `tips[\"pct\"] = ...` | `tips$pct <- ...` |\n| summary | `tips.describe()` | `summary(tips)` |\n| per column / row | `tips.apply(f, axis=0 / 1)` | `apply(tips, 2 / 1, f)` |\n| text test | `tips.day.str.contains(\"S\")` | `grepl(\"S\", tips$day)` |\n| ordered factor | `.astype(CategoricalDtype([...], ordered=True))` | `factor(x, levels=..., ordered=TRUE)` |\n\n**Offline:** the slides read the data from `https://tinyurl.com/5206tips`. A copy is attached above as **tips.csv**; if the internet is down use `pd.read_csv(\"tips.csv\")` after saving it next to your file.\n\n**Textbook:** [Chapter 5, Getting Started with pandas](https://wesmckinney.com/book/pandas-basics.html) (selection with loc/iloc, apply, summaries) and [Chapter 7.4, String Manipulation](https://wesmckinney.com/book/data-cleaning.html) of *Python for Data Analysis*.",
  "takeaways": [
   "pd.read_csv(url or file) reads a CSV into a DataFrame; tips has 244 rows × 6 columns.",
   ".shape is (rows, cols); .size is rows × cols (1464); .axes is [index, columns].",
   "tips.size is the ATTRIBUTE, not the size column: use tips[\"size\"] for that column.",
   "Dot access tips.tip only works when the column name is a valid Python name and not a DataFrame attribute.",
   ".loc[rows, cols] uses conditions and labels; .iloc[rows, cols] uses positions from 0, stop excluded.",
   "tips[\"tip\"] is a Series; tips[[\"tip\"]] (a list inside) is a DataFrame.",
   "Combine conditions with & and | and wrap each in parentheses; not 'and' / 'or'.",
   "New column: tips[\"tip_pct\"] = 100 * tips.tip / (tips.total_bill - tips.tip); no loop needed.",
   ".argmax() gives a POSITION, .idxmax() gives a LABEL (same here because the index is 0, 1, 2, ...).",
   ".isna().sum() counts missing values; .value_counts() is table(); .corr() is cor().",
   ".describe() summarizes numeric columns only (count, mean, std, min, quartiles, max).",
   "apply(f, axis=0) runs f on each column; axis=1 on each row (axis=1 gives one value per row).",
   "max() on a text column is alphabetical: the 'max' day is Thur and the 'max' smoker value is Yes.",
   ".str.contains(), .str.upper(), .str.len() work on every value of a text Series; .any() asks 'is at least one True?'",
   "Ordered days: CategoricalDtype(categories=[...], ordered=True) then .astype(); now tips.day >= \"Sat\" works."
  ],
  "updatedAt": "2026-11-14T20:00:00Z",
  "chunks": [
   {
    "id": "py-18-read",
    "label": "pd.read_csv(): load the tips data",
    "question": "",
    "code": "import pandas as pd\nimport numpy as np\ntips = pd.read_csv(\"https://tinyurl.com/5206tips\")\ntips\n#>      total_bill   tip smoker   day    time  size\n#> 0         16.99  1.01     No   Sun  Dinner     2\n#> 1         10.34  1.66     No   Sun  Dinner     3\n#> 2         21.01  3.50     No   Sun  Dinner     3\n#> 3         23.68  3.31     No   Sun  Dinner     2\n#> 4         24.59  3.61     No   Sun  Dinner     4\n#> ..          ...   ...    ...   ...     ...   ...\n#> 239       29.03  5.92     No   Sat  Dinner     3\n#> 240       27.18  2.00    Yes   Sat  Dinner     2\n#> 241       22.67  2.00    Yes   Sat  Dinner     2\n#> 242       17.82  1.75     No   Sat  Dinner     2\n#> 243       18.78  3.00     No  Thur  Dinner     2\n#>\n#> [244 rows x 6 columns]",
    "comment": "`pd.read_csv()` reads a CSV file, from a web address or a file name, and returns a **DataFrame**. It's R's `read.csv()`.\n\nThe printout shows the first 5 and last 5 rows, with `...` in between, then the size: **244 rows × 6 columns**. Each row is one restaurant bill: the bill, the tip, whether the party smoked, the day, lunch or dinner, and the party size.\n\nThe numbers on the left (0, 1, 2, ..., 243) are the **index**: row labels. `read_csv` makes them 0, 1, 2, ... unless you pass `index_col=`.\n\n**Watch out:** in a `.qmd` / `.Rmd` file, just writing `tips` on the last line shows it. In a `.py` script you need `print(tips)`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-18-attrs",
    "label": "Attributes: .shape vs .size, .index, .columns, .axes, .dtypes",
    "question": "",
    "code": "tips.shape\n#> (244, 6)\ntips.size        # How does this differ from .shape?\n#> 1464\ntips.index\n#> RangeIndex(start=0, stop=244, step=1)\ntips.columns\n#> Index(['total_bill', 'tip', 'smoker', 'day', 'time', 'size'], dtype='str')\ntips.axes        # How does this differ from the previous two?\n#> [RangeIndex(start=0, stop=244, step=1), Index(['total_bill', 'tip', 'smoker', 'day', 'time', 'size'], dtype='str')]\ntips.dtypes\n#> total_bill    float64\n#> tip           float64\n#> smoker            str\n#> day               str\n#> time              str\n#> size            int64\n#> dtype: object\ntips.attrs\n#> {}\ntips.flags\n#> <Flags(allows_duplicate_labels=True)>",
    "comment": "The slide's two questions, answered:\n\n- **`.size` vs `.shape`:** `.shape` is the pair `(rows, columns)` = `(244, 6)`. `.size` is **one number**, the count of cells: 244 × 6 = **1464**. For the number of rows use `tips.shape[0]` (R: `nrow(tips)`).\n- **`.axes` vs `.index` / `.columns`:** `.axes` is a **list of both**: `[tips.index, tips.columns]`, row labels first. So `tips.axes[0]` is the index and `tips.axes[1]` the column names.\n\n| pandas | Gives | R |\n|---|---|---|\n| `tips.shape` | `(244, 6)` | `dim(tips)` |\n| `tips.shape[0]` | 244 rows | `nrow(tips)` |\n| `tips.size` | 1464 cells | `length(as.matrix(tips))` |\n| `tips.columns` | column names | `names(tips)` |\n| `tips.index` | row labels | `rownames(tips)` |\n| `tips.dtypes` | type of each column | `sapply(tips, class)` |\n\n`RangeIndex(start=0, stop=244, step=1)` means the labels are 0 to 243 (stop is excluded). `str` columns hold text (pandas 2 shows `object`). `.attrs` (an empty dict) and `.flags` are rarely used; just know they exist.\n\n**Watch out:** attributes take **no parentheses**. `tips.shape()` is an error: `'tuple' object is not callable`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-18-dot",
    "label": "tips.size is not the size column: when dot access fails",
    "question": "",
    "code": "tips.size          # the DataFrame attribute: number of cells\n#> 1464\ntips[\"size\"]       # the column named size\n#> 0      2\n#> 1      3\n#> 2      3\n#> 3      2\n#> 4      4\n#>       ..\n#> 239    3\n#> 240    2\n#> 241    2\n#> 242    2\n#> 243    2\n#> Name: size, Length: 244, dtype: int64\ntips[\"size\"].mean()\n#> np.float64(2.569672131147541)\ntips.tip.mean()    # dot access is fine for a normal name\n#> np.float64(2.99827868852459)",
    "comment": "The slide says `tips.total_bill` works \"only if the column name is also a valid Python symbol\". There's a second trap in this very data set: a column **named like a DataFrame attribute**. `size` is both a column and the `.size` attribute, and **the attribute wins**, so `tips.size` is 1464, not the party sizes.\n\n| You want | Always works | Dot works? |\n|---|---|---|\n| tip column | `tips[\"tip\"]` | `tips.tip` ✓ |\n| size column | `tips[\"size\"]` | `tips.size` ✗ gives 1464 |\n| a column called `total bill` (space) | `tips[\"total bill\"]` | ✗ syntax error |\n\n**Rule for the quiz:** use brackets `tips[\"col\"]` whenever you're unsure. They always mean the column. Dot access is a shortcut for reading, and you **can't create a new column with it** (`tips.new = 1` doesn't add a column).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-18-loc",
    "label": ".head() and .loc[condition]: rows that meet a condition",
    "question": "",
    "code": "tips.head()                              # first 5 rows (tips.head(10) for 10)\n#>    total_bill   tip smoker  day    time  size\n#> 0       16.99  1.01     No  Sun  Dinner     2\n#> 1       10.34  1.66     No  Sun  Dinner     3\n#> 2       21.01  3.50     No  Sun  Dinner     3\n#> 3       23.68  3.31     No  Sun  Dinner     2\n#> 4       24.59  3.61     No  Sun  Dinner     4\ntips.loc[tips.total_bill > 50, ]         # the slide's version\n#>      total_bill   tip smoker  day    time  size\n#> 170       50.81  10.0    Yes  Sat  Dinner     3\ntips.loc[tips[\"total_bill\"] > 50]        # same thing, no trailing comma needed\n#>      total_bill   tip smoker  day    time  size\n#> 170       50.81  10.0    Yes  Sat  Dinner     3\ntips.loc[tips['total_bill'] > 50, ].shape\n#> (1, 6)\ntips.loc[tips.tip >= 7, [\"total_bill\", \"tip\", \"day\"]]   # rows AND columns\n#>      total_bill    tip  day\n#> 23        39.42   7.58  Sat\n#> 170       50.81  10.00  Sat\n#> 212       48.33   9.00  Sat",
    "comment": "`.loc[rows, columns]` selects by **condition or label**. `tips.total_bill > 50` is a True/False Series (one per row); `.loc` keeps the True rows. It's R's `tips[tips$total_bill > 50, ]`.\n\nOnly one bill is over $50: row **170**, $50.81 with a $10 tip. `.shape` confirms `(1, 6)`. The row keeps its original label 170; pandas does **not** renumber rows after filtering.\n\n| pandas | R |\n|---|---|\n| `tips.head()` | `head(tips)` |\n| `tips.loc[cond]` | `tips[cond, ]` |\n| `tips.loc[cond, [\"tip\", \"day\"]]` | `tips[cond, c(\"tip\", \"day\")]` |\n| `tips.loc[cond].shape[0]` | `sum(cond)` / `nrow(tips[cond, ])` |\n\nThe slide's trailing comma `tips.loc[cond, ]` is an R habit; Python allows it, but `tips.loc[cond]` is the normal way. To pick columns too, put a **list** of names after the comma.\n\n**Watch out:** two conditions need `&` (and) or `|` (or), with **each condition in parentheses**: `tips.loc[(tips.tip > 5) & (tips.day == \"Sat\")]`. Python's `and`/`or` give `ValueError: The truth value of a Series is ambiguous`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-18-iloc",
    "label": ".iloc[rows, cols]: subset by position",
    "question": "",
    "code": "tips.iloc[:3, :3]        # first 3 rows, first 3 columns\n#>    total_bill   tip smoker\n#> 0       16.99  1.01     No\n#> 1       10.34  1.66     No\n#> 2       21.01  3.50     No\ntips.iloc[0]             # first row, as a Series\n#> total_bill     16.99\n#> tip             1.01\n#> smoker            No\n#> day              Sun\n#> time          Dinner\n#> size               2\n#> Name: 0, dtype: object\ntips.iloc[-1, 1]         # last row, second column (tip)\n#> np.float64(3.0)\ntips.iloc[[0, 5, 10], [0, 1]]\n#>     total_bill   tip\n#> 0        16.99  1.01\n#> 5        25.29  4.71\n#> 10       10.27  1.71",
    "comment": "`.iloc[rows, columns]` uses **positions**, counted from **0**, and a slice `a:b` **stops before b**: `:3` is positions 0, 1, 2. It's R's `tips[1:3, 1:3]`.\n\n| pandas | Means | R |\n|---|---|---|\n| `tips.iloc[:3, :3]` | rows 1-3, cols 1-3 | `tips[1:3, 1:3]` |\n| `tips.iloc[0]` | first row | `tips[1, ]` |\n| `tips.iloc[-1, 1]` | last row, 2nd column | `tips[nrow(tips), 2]` |\n| `tips.iloc[[0, 5, 10], [0, 1]]` | chosen rows/cols | `tips[c(1, 6, 11), 1:2]` |\n\n**`.loc` vs `.iloc`:** `.loc` = labels and conditions, and a label slice **includes** the end (`tips.loc[0:2]` gives 3 rows). `.iloc` = positions, end **excluded** (`tips.iloc[0:2]` gives 2 rows).\n\n**Watch out:** `.iloc` doesn't accept column names, and `.loc` doesn't accept column positions. `tips.iloc[:3, \"tip\"]` is an error.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-18-cols",
    "label": "Columns by name: tips[\"tip\"] vs tips[[\"total_bill\", \"smoker\"]]",
    "question": "",
    "code": "tips[[\"total_bill\", \"smoker\"]].shape\n#> (244, 2)\ntips[[\"total_bill\", \"smoker\"]].head(3)\n#>    total_bill smoker\n#> 0       16.99     No\n#> 1       10.34     No\n#> 2       21.01     No\ntype(tips[\"tip\"])          # one name: a Series\n#> <class 'pandas.Series'>\ntype(tips[[\"tip\"]])        # a list of names: a DataFrame\n#> <class 'pandas.DataFrame'>",
    "comment": "Square brackets with **column names** select columns:\n\n- **one name** `tips[\"tip\"]` gives a **Series** (one column, like R's `tips$tip`),\n- **a list of names** `tips[[\"total_bill\", \"smoker\"]]` gives a **DataFrame** (R's `tips[, c(\"total_bill\", \"smoker\")]`). The inner `[ ]` is the Python list (R's `c()`), the outer `[ ]` does the selecting.\n\n`(244, 2)`: all 244 rows, 2 columns.\n\n**Watch out:** `tips[\"total_bill\", \"smoker\"]` (one set of brackets, two names) is a **KeyError**. Two columns always need the double brackets.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-18-newcol",
    "label": "A new column: tips['tip_pct'] = 100 * tips.tip / (tips.total_bill - tips.tip)",
    "question": "",
    "code": "tips['tip_pct'] = 100 * tips.tip / (tips.total_bill - tips.tip)\ntips.head(3)\n#>    total_bill   tip smoker  day    time  size    tip_pct\n#> 0       16.99  1.01     No  Sun  Dinner     2   6.320401\n#> 1       10.34  1.66     No  Sun  Dinner     3  19.124424\n#> 2       21.01  3.50     No  Sun  Dinner     3  19.988578\ntips.tip_pct.max()\n#> np.float64(245.23809523809527)",
    "comment": "Assigning to a **new name in brackets** adds a column; math on whole columns works on every row at once, no loop. It's R's `tips$tip_pct <- 100 * tips$tip / (tips$total_bill - tips$tip)`.\n\nThe formula divides by `total_bill - tip`, the bill **before** the tip, so `tip_pct` is the tip as a percent of the pre-tip bill. Row 0: 100 × 1.01 / (16.99 − 1.01) = **6.32%**.\n\nThe max is **245%**: some bill has a tip bigger than the rest of the bill. Worth a look with `tips.loc[tips.tip_pct > 100]` before trusting averages.\n\n**Watch out:** create columns with brackets. `tips.tip_pct2 = ...` does **not** add a column (pandas warns), even though reading with `tips.tip_pct` works afterwards.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-18-series",
    "label": "Functions on a column: .mean(), .isna().sum(), .value_counts(), .argmax(), .max(), .corr()",
    "question": "",
    "code": "tips.tip.mean()\n#> np.float64(2.99827868852459)\ntips.total_bill.isna().sum()      # how many missing\n#> np.int64(0)\ntips.smoker.value_counts()\n#> smoker\n#> No     151\n#> Yes     93\n#> Name: count, dtype: int64\ntips.total_bill.argmax()          # POSITION of the largest bill\n#> np.int64(170)\ntips.total_bill.idxmax()          # LABEL of the largest bill\n#> 170\ntips.total_bill.max()\n#> np.float64(50.81)\ntips.total_bill.corr(tips.tip)\n#> np.float64(0.6757341092113647)",
    "comment": "A column is a Series, and a Series works like a 1-D NumPy array with extra methods:\n\n| pandas | Gives | R |\n|---|---|---|\n| `tips.tip.mean()` | average tip, $3.00 | `mean(tips$tip)` |\n| `tips.total_bill.isna().sum()` | number missing (0) | `sum(is.na(tips$total_bill))` |\n| `tips.smoker.value_counts()` | 151 No, 93 Yes | `table(tips$smoker)` |\n| `tips.total_bill.argmax()` | **position** of the max (170) | `which.max(tips$total_bill)` (but from 1) |\n| `tips.total_bill.idxmax()` | **label** of the max (170) | `names(which.max(...))` |\n| `tips.total_bill.max()` | $50.81 | `max(tips$total_bill)` |\n| `tips.total_bill.corr(tips.tip)` | 0.676 | `cor(tips$total_bill, tips$tip)` |\n\n`.isna()` gives True/False for each value; `.sum()` counts the Trues (True = 1). `.value_counts()` sorts **most common first**.\n\n**argmax vs idxmax:** they agree here only because the labels are 0, 1, 2, ... After filtering or sorting they differ; use `idxmax()` with `.loc`: `tips.loc[tips.total_bill.idxmax()]` is the whole row of the biggest bill.\n\nThe `np.float64(...)` wrapper is just how NumPy numbers print; treat it as a regular number. `print()` hides it.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-18-describe",
    "label": ".describe(): summary of every numeric column",
    "question": "",
    "code": "tips.describe()\n#>        total_bill         tip        size     tip_pct\n#> count  244.000000  244.000000  244.000000  244.000000\n#> mean    19.785943    2.998279    2.569672   20.212349\n#> std      8.902412    1.383638    0.951100   16.338471\n#> min      3.070000    1.000000    1.000000    3.695515\n#> 25%     13.347500    2.000000    2.000000   14.827393\n#> 50%     17.795000    2.900000    2.000000   18.310994\n#> 75%     24.127500    3.562500    3.000000   23.682130\n#> max     50.810000   10.000000    6.000000  245.238095\ntips.describe().loc[\"mean\", \"tip\"]\n#> np.float64(2.99827868852459)\ntips.describe(include=\"all\").loc[[\"count\", \"unique\", \"top\", \"freq\"], [\"smoker\", \"day\", \"time\"]]\n#>        smoker  day    time\n#> count     244  244     244\n#> unique      2    4       2\n#> top        No  Sat  Dinner\n#> freq      151   87     176",
    "comment": "`.describe()` is R's `summary()`: for each **numeric** column it gives count, mean, standard deviation, min, 25% / 50% (median) / 75% quartiles and max. Text columns (smoker, day, time) are skipped.\n\nThe result is itself a DataFrame, so you can pull out one number with `.loc[row, column]`: the mean tip is 2.998.\n\n`include=\"all\"` adds the text columns, with `unique` (how many different values), `top` (most common) and `freq` (how often). The busiest day is **Sat** (87 bills).\n\n**Watch out:** `std` here is the **sample** standard deviation (divides by n − 1), the same as R's `sd()`. NumPy's `np.std()` divides by n unless you pass `ddof=1`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-18-apply",
    "label": "apply(f, axis=0) for each column, axis=1 for each row",
    "question": "",
    "code": "tips.apply(max, axis=0)          # max of each column\n#> total_bill         50.81\n#> tip                 10.0\n#> smoker               Yes\n#> day                 Thur\n#> time               Lunch\n#> size                   6\n#> tip_pct       245.238095\n#> dtype: object\ntips[[\"total_bill\", \"tip\", \"size\"]].apply(max, axis=1).shape\n#> (244,)\ntips[[\"total_bill\", \"tip\", \"size\"]].apply(max, axis=1).head(3)\n#> 0    16.99\n#> 1    10.34\n#> 2    21.01\n#> dtype: float64\ntips[[\"total_bill\", \"tip\"]].apply(np.mean, axis=0)\n#> total_bill    19.785943\n#> tip            2.998279\n#> dtype: float64",
    "comment": "`.apply(f, axis=)` runs a function along one direction, like NumPy's `apply_along_axis` and R's `apply()`:\n\n| axis | f gets | result | R |\n|---|---|---|---|\n| `axis=0` (default) | each **column** | one value per column | `apply(tips, 2, max)` |\n| `axis=1` | each **row** | one value per row (244) | `apply(tips, 1, max)` |\n\nSo `.apply(max, axis=1).shape` is `(244,)`: one max per bill.\n\n**Why is the max day \"Thur\" and the max smoker \"Yes\"?** On text, `max` is **alphabetical**: T comes after S, so \"Thur\" beats \"Sat\" and \"Sun\"; \"Yes\" beats \"No\"; \"Lunch\" beats \"Dinner\". It isn't the busiest day. (After the day column becomes an ordered category, the max is \"Sun\".)\n\n**Watch out:** only use `axis=1` on columns of the same kind (all numbers). Mixing text and numbers in one row gives an error or nonsense. For simple column math, `tips.tip / tips.total_bill` is faster and clearer than `apply`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-18-str",
    "label": "Text columns: .str.contains(\"Mon\").any(), .str.upper(), .str.len()",
    "question": "",
    "code": "tips.day.value_counts()\n#> day\n#> Sat     87\n#> Sun     76\n#> Thur    62\n#> Fri     19\n#> Name: count, dtype: int64\ntips.day.str.contains(\"Mon\").any()     # is any day Monday?\n#> np.False_\ntips.day.str.contains(\"S\").sum()      # how many days contain S\n#> np.int64(163)\ntips.time.str.upper().head(3)\n#> 0    DINNER\n#> 1    DINNER\n#> 2    DINNER\n#> Name: time, dtype: str\ntips.day.str.len().head(3)\n#> 0    3\n#> 1    3\n#> 2    3\n#> Name: day, dtype: int64",
    "comment": "`.str` unlocks **string methods** that run on every value in a text column at once (R's `stringr` / `grepl`):\n\n| pandas | Gives | R |\n|---|---|---|\n| `s.str.contains(\"S\")` | True/False per value | `grepl(\"S\", s)` |\n| `.any()` | is at least one True? | `any(...)` |\n| `.sum()` | how many True | `sum(...)` |\n| `s.str.upper()` / `.lower()` | change case | `toupper(s)` |\n| `s.str.len()` | characters per value | `nchar(s)` |\n| `s.str.startswith(\"S\")` | starts with | `startsWith(s, \"S\")` |\n| `s.str.replace(\"a\", \"b\")` | replace text | `gsub(\"a\", \"b\", s)` |\n\nThe data has no Monday (`np.False_` means False), and 163 bills (Sat 87 + Sun 76) are on a day containing \"S\".\n\n**Watch out:** `.str.contains` is **case-sensitive**: `\"s\"` would miss \"Sat\" and \"Sun\". Use `case=False` to ignore case. Without `.str`, `tips.day.contains(...)` is an AttributeError.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-18-cat",
    "label": "Ordered days: CategoricalDtype(..., ordered=True) and .astype()",
    "question": "",
    "code": "cat_type = pd.api.types.CategoricalDtype(categories=\n                                         [\"Thur\", \"Fri\", \"Sat\", \"Sun\"],\n                                         ordered=True)\ntips[\"day\"] = tips.day.astype(cat_type)\ntips.day.head(3)\n#> 0    Sun\n#> 1    Sun\n#> 2    Sun\n#> Name: day, dtype: category\n#> Categories (4, str): ['Thur' < 'Fri' < 'Sat' < 'Sun']\ntips.day.value_counts(sort=False)     # in day order, not by count\n#> day\n#> Thur    62\n#> Fri     19\n#> Sat     87\n#> Sun     76\n#> Name: count, dtype: int64\n(tips.day >= \"Sat\").sum()              # weekend bills\n#> np.int64(163)\ntips.day.max()\n#> 'Sun'",
    "comment": "This turns the text column `day` into an **ordered categorical**, R's `factor(tips$day, levels = c(\"Thur\", \"Fri\", \"Sat\", \"Sun\"), ordered = TRUE)`. Two steps:\n\n1. `CategoricalDtype(categories=[...], ordered=True)` describes the type: these four values, in this order.\n2. `.astype(cat_type)` converts the column, and assigning back with `tips[\"day\"] = ...` replaces it.\n\nWhat changes:\n- the printout says `dtype: category` and lists `'Thur' < 'Fri' < 'Sat' < 'Sun'`,\n- `value_counts(sort=False)` lists days **in the category order**,\n- comparisons follow the order: `tips.day >= \"Sat\"` is the weekend (163 bills),\n- `max()` is now **Sun**, the last category, not the alphabetical last.\n\nCompare with Py 17: `pd.Categorical(...)` makes a standalone factor; `.astype(...)` converts a column that's already in a DataFrame.\n\n**Watch out:** a value not in `categories` becomes `NaN` silently (e.g. if the data said \"Thu\"). Check with `tips.day.isna().sum()` after converting.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-18-groupby",
    "label": "Beyond the slides: an average by group with .groupby()",
    "question": "",
    "code": "tips.groupby(\"day\", observed=True)[\"tip\"].mean()\n#> day\n#> Thur    2.771452\n#> Fri     2.734737\n#> Sat     2.993103\n#> Sun     3.255132\n#> Name: tip, dtype: float64\ntips.groupby(\"smoker\")[\"tip_pct\"].median()\n#> smoker\n#> No     18.430753\n#> Yes    18.181818\n#> Name: tip_pct, dtype: float64",
    "comment": "*Not on the slides, but it's the obvious next question (\"average tip by day\") and it's R's `tapply(tips$tip, tips$day, mean)` or `group_by(day) |> summarise(mean(tip))`.*\n\n`.groupby(\"day\")` splits the rows by day, `[\"tip\"]` picks the column, `.mean()` summarizes each group. Because `day` is now an ordered category, results come out Thur → Sun. `observed=True` lists only categories that appear (and avoids a warning).\n\nSunday diners leave the biggest average tip ($3.26).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-18-prac1",
    "label": "Practice 1 · Big parties",
    "question": "Using tips, how many bills are for parties of 4 or more, what share of all bills is that, and what is the average tip for those parties?",
    "code": "big = tips.loc[tips[\"size\"] >= 4]\nbig.shape[0]\n#> 46\nround(big.shape[0] / tips.shape[0], 3)\n#> 0.189\nround(big[\"tip\"].mean(), 2)\n#> np.float64(4.22)",
    "comment": "Matches **.loc[condition]**, **tips[\"size\"] not tips.size**, and **.mean()**. `big.shape[0]` counts the rows that passed the filter; dividing by `tips.shape[0]` gives the share. Shortcut for the count: `(tips[\"size\"] >= 4).sum()`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-18-prac2",
    "label": "Practice 2 · The most generous bill",
    "question": "Add a column tip_rate = tip / total_bill. Which bill has the highest tip_rate? Show its whole row, and the day and time of that bill.",
    "code": "tips[\"tip_rate\"] = tips[\"tip\"] / tips[\"total_bill\"]\nbest = tips[\"tip_rate\"].idxmax()\nbest\n#> 172\ntips.loc[best]\n#> total_bill          7.25\n#> tip                 5.15\n#> smoker               Yes\n#> day                  Sun\n#> time              Dinner\n#> size                   2\n#> tip_pct       245.238095\n#> tip_rate        0.710345\n#> Name: 172, dtype: object\ntips.loc[best, [\"day\", \"time\"]]\n#> day        Sun\n#> time    Dinner\n#> Name: 172, dtype: str",
    "comment": "Matches **new column**, **idxmax()** and **.loc[label]**. `idxmax()` returns the row **label**, which `.loc` takes directly. A tip of $5.15 on a $7.25 bill: 71%.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-18-prac3",
    "label": "Practice 3 · Lunch vs dinner",
    "question": "How many bills are lunch and how many dinner? What is the mean total bill at dinner, and what share of lunch parties are smokers?",
    "code": "tips[\"time\"].value_counts()\n#> time\n#> Dinner    176\n#> Lunch      68\n#> Name: count, dtype: int64\ntips.loc[tips[\"time\"] == \"Dinner\", \"total_bill\"].mean()\n#> np.float64(20.79715909090909)\nlunch = tips.loc[tips[\"time\"] == \"Lunch\"]\n(lunch[\"smoker\"] == \"Yes\").mean()\n#> np.float64(0.3382352941176471)",
    "comment": "Matches **value_counts()**, **.loc[cond, \"col\"]** and the True = 1 trick: the **mean of a True/False column is the share that's True** (R: `mean(lunch$smoker == \"Yes\")`).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-18-prac4",
    "label": "Practice 4 · loc vs iloc on the same rows",
    "question": "Show the day and tip of rows 10 to 14 twice: once with .iloc (positions) and once with .loc (labels). Why do the slices look different?",
    "code": "tips.iloc[10:15, [3, 1]]\n#>     day   tip\n#> 10  Sun  1.71\n#> 11  Sun  5.00\n#> 12  Sun  1.57\n#> 13  Sun  3.00\n#> 14  Sun  3.02\ntips.loc[10:14, [\"day\", \"tip\"]]\n#>     day   tip\n#> 10  Sun  1.71\n#> 11  Sun  5.00\n#> 12  Sun  1.57\n#> 13  Sun  3.00\n#> 14  Sun  3.02",
    "comment": "Matches **.iloc** and **.loc**. `.iloc` stops **before** 15 and needs column positions (day is position 3, tip 1). `.loc` **includes** 14 and needs column names. With the default 0, 1, 2, ... index both give the same 5 rows.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-18-prac5",
    "label": "Practice 5 · Weekend text checks",
    "question": "Using string methods on the original text day values, count the bills on days that start with S. Then, using the ordered day category, count the bills from Friday on.",
    "code": "tips[\"day\"].astype(str).str.startswith(\"S\").sum()\n#> np.int64(163)\n(tips[\"day\"] >= \"Fri\").sum()\n#> np.int64(182)",
    "comment": "Matches **.str methods** and **ordered categories**. `.astype(str)` turns the category back into text so `.str` works on it in every pandas version. `>= \"Fri\"` uses the category order Thur < Fri < Sat < Sun: 19 + 87 + 76 = 182.",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "py-19": {
  "type": "py",
  "num": "19",
  "title": "Visualization in Python: plotnine, seaborn + matplotlib and pandas plots",
  "date": "",
  "exams": [
   "Python Quiz"
  ],
  "topics": [
   "plotnine",
   "ggplot",
   "aes",
   "geom_point",
   "geom_histogram",
   "facet_wrap",
   "fill",
   "seaborn",
   "matplotlib",
   "plt.subplots",
   "ax=",
   "hue",
   "scatterplot",
   "histplot",
   "boxplot",
   "savefig",
   "plt.show",
   "plt.close",
   "pandas plot",
   "density",
   "Categorical.from_codes",
   "replace",
   "recode",
   "Proctorio"
  ],
  "pdfs": [
   {
    "name": "Lecture19 slides - Visualization in Python.html",
    "size": 3651780,
    "type": "text/html"
   }
  ],
  "notes": "Professor Goodrich's slides **Lecture19.html** (\"Visualization in Python\"). Three ways to plot in Python: **plotnine** (ggplot2 with a Python accent), **seaborn + matplotlib** (what most Python users actually use) and **pandas' own `.plot` methods**. Every plot below came from running the code (plotnine 0.15, seaborn 0.13, matplotlib 3.11, pandas 3.0), except the drunk-driving histogram, which is the professor's image: the `nhtsa2010fars.csv` data is on Canvas only.\n\n**Logistics from the slides:**\n- **HW 4** due **Tuesday, Nov 17, 11:59 PM**. Upload **only the PDF**, not the .Rmd, and replace the whole YAML block with the one on the HW 4 page.\n- **Python quiz Wednesday, Nov 18:** ~30 min review, then a **45-minute quiz on Python only**, recorded with **Proctorio**. Clear your screen of anything you don't want recorded. Before Wednesday: in an up-to-date Chrome, on Columbia Wi-Fi, run **Canvas → Quizzes → Proctorio Diagnostic** to install and test the extension.\n\n**Which library does what:**\n\n| Want | plotnine | seaborn / matplotlib | pandas | R (ggplot2) |\n|---|---|---|---|---|\n| import | `import plotnine as p9` | `import seaborn as sns` · `import matplotlib.pyplot as plt` | (built in) | `library(ggplot2)` |\n| scatter | `p9.ggplot(df) + p9.geom_point(p9.aes(x=\"a\", y=\"b\"))` | `sns.scatterplot(data=df, x=\"a\", y=\"b\")` | `df.plot.scatter(x=\"a\", y=\"b\")` | `ggplot(df) + geom_point(aes(a, b))` |\n| histogram | `p9.geom_histogram(p9.aes(\"a\"), bins=20)` | `sns.histplot(data=df, x=\"a\")` | `df.a.plot.hist(bins=20)` | `geom_histogram(aes(a))` |\n| color by group | `aes(..., color=\"g\")` / `fill=\"g\"` | `hue=\"g\"` | (one line per column) | `aes(..., color = g)` |\n| panels by group | `p9.facet_wrap(\"g\")` | `sns.displot(..., col=\"g\")` | n/a | `facet_wrap(~ g)` |\n| two plots side by side | n/a | `f, axs = plt.subplots(1, 2)` then `ax=axs[0]` | `ax=axs[0]` | `par(mfrow = c(1, 2))` (base R) |\n| save | `g.save(\"p.png\")` | `plt.savefig(\"p.png\")` then `plt.close()` | same as seaborn | `ggsave(\"p.png\")` |\n\n**The one rule that trips everyone from R:** column names go **in quotation marks** in Python (`x=\"tip\"`), never bare (`x = tip` is an R habit and gives `NameError`).\n\n**Textbook:** [Chapter 9, Plotting and Visualization](https://wesmckinney.com/book/plotting-and-visualization.html) of *Python for Data Analysis*. Also the [seaborn tutorial](https://seaborn.pydata.org/tutorial.html) (read \"Data structures accepted by seaborn\" first, then \"Overview of seaborn plotting functions\"), [plotnine.org](https://plotnine.org/) and [jeroenjanssens.com/plotnine](https://jeroenjanssens.com/plotnine/).",
  "takeaways": [
   "plotnine = ggplot2 in Python: import plotnine as p9, then p9.ggplot(df) + p9.geom_point(mapping=p9.aes(x=\"a\", y=\"b\")).",
   "In Python every column name inside aes() is a STRING in quotes: aes(x=\"total_bill\"), not aes(x = total_bill).",
   "Every plotnine function needs the p9. prefix (p9.geom_histogram, p9.facet_wrap) because of import plotnine as p9.",
   "p9.facet_wrap(\"g\", nrow=2) makes one panel per group, like facet_wrap(~ g) in R.",
   "Recode before plotting: df[\"DRUNK\"] = df.DRUNK_DR > 0 makes a True/False column; .replace({old: new}) renumbers codes.",
   "pd.Categorical.from_codes(codes, categories=[...]) turns 0, 1, 2, ... into labels in that order (0 = first label).",
   "df.loc[df.HOUR > 24, \"HOUR\"] = None marks impossible codes (99 = unknown) as missing; the column becomes float.",
   "matplotlib.pyplot (plt) is like base R graphics and controls the figure; seaborn (sns) makes the nice-looking plot on top.",
   "f, axs = plt.subplots(1, 2) makes 1 row × 2 columns of plots; send each seaborn plot to one with ax=axs[0] / ax=axs[1].",
   "seaborn uses hue=\"col\" to color by group (ggplot's color/fill).",
   "plt.savefig(\"name.png\") saves to the working directory and silently OVERWRITES a file with the same name; then plt.close().",
   "plt.show() opens a window and blocks the console until you close it; in a knitted .Rmd/.qmd you don't need it.",
   "pandas plots directly: df.col.plot.density(), df.col.plot.hist(), df.plot() (one line per column, index on the x-axis).",
   "A trailing ; after a plot command hides the text printout of the plot object (e.g. <Axes: ...>).",
   "plt.style.use(\"grayscale\") changes EVERY plot after it in the session; plt.style.use(\"default\") undoes it."
  ],
  "updatedAt": "2026-11-16T20:00:00Z",
  "chunks": [
   {
    "id": "py-19-p9",
    "label": "plotnine: ggplot2 syntax in Python",
    "question": "",
    "code": "import plotnine as p9\nimport pandas as pd\n\ntips = pd.read_csv(\"https://tinyurl.com/5206tips\")\n# This is Python!\np9.ggplot(tips) + p9.geom_point(mapping=p9.aes(x=\"total_bill\", y=\"tip\"))",
    "comment": "**plotnine** copies R's ggplot2 \"grammar of graphics\" almost word for word: start with the data, then **add layers with `+`**. The tips data is the same 244 bills from Py 18.\n\n![plotnine scatter of tip vs total bill](files/plots/lec19-p9-scatter.png)\n\nLine by line, compared with R:\n\n| Python (plotnine) | R (ggplot2) |\n|---|---|\n| `import plotnine as p9` | `library(ggplot2)` |\n| `p9.ggplot(tips)` | `ggplot(tips)` |\n| `p9.geom_point(mapping=p9.aes(x=\"total_bill\", y=\"tip\"))` | `geom_point(mapping = aes(x = total_bill, y = tip))` |\n\nTwo differences, both about Python rules rather than plotting:\n\n1. **Quotes around column names.** In R, `aes(x = total_bill)` works because ggplot looks the name up inside the data. In Python, a bare `total_bill` means \"a Python variable called total_bill\", which doesn't exist, so you get `NameError: name 'total_bill' is not defined`. Write `\"total_bill\"`.\n2. **The `p9.` prefix** on every function, because the import was `import plotnine as p9` (same idea as `pd.` and `np.`). Writing `ggplot(...)` alone gives `NameError`.\n\n**Watch out:** a multi-line plotnine command must be wrapped in **parentheses** so Python knows the `+` continues on the next line (see the next card). In R the trailing `+` is enough; in Python it isn't.\n\n**Offline:** `pd.read_csv(\"tips.csv\")` with the copy attached to Py 18.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-19-p9-more",
    "label": "Beyond the slides · color, labels and multi-line plotnine",
    "question": "",
    "code": "g = (p9.ggplot(tips, p9.aes(x=\"total_bill\", y=\"tip\", color=\"time\"))\n     + p9.geom_point()\n     + p9.labs(title=\"Tips vs total bill\", x=\"Total bill ($)\", y=\"Tip ($)\"))\ng\ng.save(\"tips_scatter.png\")   # like ggsave()",
    "comment": "Not on the slides, but you'll want it the first time you make a real plot.\n\n![plotnine scatter colored by lunch vs dinner](files/plots/lec19-p9-color.png)\n\n- **`aes()` in `p9.ggplot()`** applies to every layer, exactly like R.\n- **`color=\"time\"`** colors points by a column (quoted). `fill=` is for bars and histograms.\n- **`p9.labs(...)`** sets the title and axis labels, same arguments as R's `labs()`.\n- **The outer parentheses** let the command run over several lines. Without them, Python stops at the end of the first line and the next line starting with `+` is an error.\n- **`g.save()`** writes a file (R: `ggsave()`); writing `g` on its own line shows it.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-19-recode",
    "label": "Drunk driving (slide practice), step 1: recode the data",
    "question": "",
    "code": "import pandas as pd\nfatalities = pd.read_csv(\"nhtsa2010fars.csv\") # Canvas -> Files\n\nfatalities['DRUNK'] = fatalities.DRUNK_DR > 0\nmapping = {\n    1: 6, # Sunday\n    2: 0, # Monday\n    3: 1, # Tuesday\n    4: 2, # Wednesday\n    5: 3, # Thursday\n    6: 4, # Friday\n    7: 5  # Saturday\n}\nfatalities['DAY_WEEK'] = fatalities.DAY_WEEK.replace(mapping)\nfatalities['DAY_WEEK'] = pd.Categorical.from_codes(fatalities.DAY_WEEK,\n  categories = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'])\nfatalities.loc[fatalities.HOUR > 24, 'HOUR'] = None\nfatalities['TIME'] = fatalities.HOUR + fatalities.MINUTE / 60\n\n# What it does, on 5 made-up rows (the real file is on Canvas):\n#> BEFORE                               AFTER\n#>    DRUNK_DR  DAY_WEEK  HOUR  MINUTE     DRUNK_DR DAY_WEEK  HOUR  MINUTE  DRUNK   TIME\n#> 0         0         1     2      30  0         0      Sun   2.0      30  False   2.50\n#> 1         1         2    23      15  1         1      Mon  23.0      15   True  23.25\n#> 2         2         7    99      99  2         2      Sat   NaN      99   True    NaN\n#> 3         0         6    14       0  3         0      Fri  14.0       0  False  14.00\n#> 4         0         3     0      45  4         0      Tue   0.0      45  False   0.75",
    "comment": "The practice question: *how can we show the relationship between drinking and highway fatalities?* Each row of the NHTSA 2010 file is one fatal crash. Before plotting, the raw codes have to become things a plot can use. Every line uses a Py 17/18 tool:\n\n1. **`fatalities.DRUNK_DR > 0`**: `DRUNK_DR` counts drunk drivers in the crash. Comparing to 0 gives a **True/False** column: \"was at least one driver drunk?\" That's the variable we'll color by.\n2. **`mapping` + `.replace(mapping)`**: the file codes days **1 = Sunday … 7 = Saturday**. We want **Monday first** and the codes to start at **0** (the next step needs 0, 1, 2, ...). The dict says \"replace 1 with 6, 2 with 0, ...\". R: `recode()` or a named-vector lookup.\n3. **`pd.Categorical.from_codes(codes, categories=[...])`**: turns the numbers into **labels, in that order**: code 0 → `'Mon'`, 1 → `'Tue'`, ..., 6 → `'Sun'`. The result is a categorical (R: `factor(x, levels = 0:6, labels = c(\"Mon\", ...))`), so plots keep Monday-to-Sunday order instead of alphabetical.\n4. **`.loc[fatalities.HOUR > 24, 'HOUR'] = None`**: hour **99 means unknown**. `.loc[rows, column] = value` changes only those cells (R: `df$HOUR[df$HOUR > 24] <- NA`). The column turns into floats with `NaN`.\n5. **`HOUR + MINUTE / 60`**: one decimal clock time, e.g. 23:15 → 23.25. If `HOUR` is missing, `TIME` is missing too (NaN + anything = NaN), so unknown times drop out of the histogram.\n\n**Watch out:** `from_codes` needs codes **0 to (number of labels − 1)**. Using the original 1–7 would put Sunday's code 7 out of range: `ValueError`. That's why `mapping` comes first.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-19-facet",
    "label": "Drunk driving (slide practice), step 2: faceted histogram by hour and day",
    "question": "",
    "code": "gg = p9.ggplot(fatalities) + p9.facet_wrap(\"DAY_WEEK\", nrow = 2)\ngg + p9.geom_histogram(mapping = p9.aes(\"TIME\", fill = \"DRUNK\"), bins = 24)",
    "comment": "![Histogram of crash time by day, filled by drunk driver involvement](files/plots/lec19-fars-facet.png)\n*(The professor's output: the data is on Canvas.)*\n\n- **`gg = ...`** stores the base plot so you can add layers to it later, like R.\n- **`p9.facet_wrap(\"DAY_WEEK\", nrow = 2)`**: one panel per day, on 2 rows. R: `facet_wrap(~ DAY_WEEK, nrow = 2)`. No `~` in Python: just the column name as a string.\n- **`p9.aes(\"TIME\", fill = \"DRUNK\")`**: the first unnamed argument is `x`. `fill` colors the bars, so each bar is split into crashes **with** (True) and **without** (False) a drunk driver, stacked.\n- **`bins = 24`**: one bar per hour of the day.\n\n**How to read it:** on weekdays most deaths happen in the afternoon commute and are mostly not drunk-driving. On **Saturday and Sunday, around 1–3 AM**, the tallest bars of the week appear, and most of those bars are drunk-driving crashes (the Friday and Saturday nights out).\n\n**Quiz-style point:** `DAY_WEEK` panels appear Mon → Sun *because* it's a categorical with that order. With the original numbers they'd be 1–7; with plain text they'd be alphabetical (Fri, Mon, Sat, ...).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-19-libs",
    "label": "matplotlib.pyplot vs seaborn: who does what",
    "question": "",
    "code": "import matplotlib.pyplot as plt   # \"plt\": the figure, axes, saving, showing\nimport seaborn as sns             # \"sns\": good-looking statistical plots\n\n# look at a plot:\nplt.show()                 # opens a window; the console waits until you close it\n# or save it:\nplt.savefig('MYPLOTNAME.png')   # into the working directory (overwrites!)\nplt.close()                     # start fresh for the next plot",
    "comment": "plotnine is nice but rare in the Python world. Most Python plots are made with two packages that **work together**:\n\n| | matplotlib.pyplot (`plt`) | seaborn (`sns`) |\n|---|---|---|\n| Like in R | base graphics (`plot`, `par`) | ggplot2's look, with less code |\n| Its job | the **figure and its layout**: subplots, titles, saving | the **plot itself**: scatter, histogram, box, colored by group |\n| Example | `plt.subplots(1, 2)`, `plt.savefig()` | `sns.scatterplot()`, `sns.histplot()` |\n\nseaborn is built **on top of** matplotlib: every seaborn plot is drawn on a matplotlib \"Axes\". So when you need two plots side by side, `plt` makes the grid and seaborn fills each cell (next card).\n\n**Viewing vs saving (from the slides):**\n- **`plt.show()`** opens a separate window. Your console is **frozen** until you close it, so don't be confused when typing does nothing.\n- **`plt.savefig('name.png')`** writes the file to the **working directory** and **overwrites** a file with the same name without asking.\n- **`plt.close()`** (best practice) clears the figure; otherwise the next plot can draw **on top of** the old one.\n\n**In a knitted .Rmd / .qmd** (HW and the quiz), a `{python}` chunk shows the plot under the chunk on its own; you don't need `plt.show()`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-19-subplots",
    "label": "Two seaborn plots side by side with plt.subplots",
    "question": "",
    "code": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\npenguins = sns.load_dataset(\"penguins\")\nf, axs = plt.subplots(1, 2)  # 1 row and 2 columns for the subplots\nsns.scatterplot(data=penguins,\n                x=\"flipper_length_mm\",\n                y=\"bill_length_mm\",\n                hue=\"species\",\n                ax=axs[0]) # This places this graph on the first subplot\nsns.histplot(data=penguins,\n             x=\"species\",\n             hue=\"species\",\n             legend=False, # This is supresses bc the first subplot has it\n             ax=axs[1])    # This places this graph on the second subplot\nplt.savefig('test_seaborn.png') # create a file at your working directory\nplt.close() # best practice",
    "comment": "![Scatter of bill vs flipper length by species, and a bar count of species](files/plots/lec19-sns-two.png)\n\n- **`sns.load_dataset(\"penguins\")`**: a built-in example data set (344 penguins × 7 columns; it downloads, so be online).\n- **`f, axs = plt.subplots(1, 2)`** returns **two things** at once: `f`, the whole figure, and `axs`, an array of the 2 plot areas. R: `par(mfrow = c(1, 2))`.\n- **`ax=axs[0]`** says \"draw here\". Python counts from 0, so `axs[0]` is the **left** plot and `axs[1]` the **right** one. Without `ax=`, both plots land on top of each other in the last area.\n- **`data=`, `x=`, `y=`** take the data frame and **quoted** column names, like plotnine.\n- **`hue=\"species\"`** colors by group (ggplot's `color` / `fill`), and adds a legend.\n- **`legend=False`** on the right plot: the left one already explains the colors.\n- **`histplot` of a text column** counts each category, so it acts as a **bar chart** of counts.\n\n**Too cramped?** Add `figsize=(10, 4)` (width, height in inches) and `plt.tight_layout()` before saving:\n\n```python\nf, axs = plt.subplots(1, 2, figsize=(10, 4))\n...\nplt.tight_layout()\n```\n\n![The same two plots, wider, with titles set by axs[0].set_title](files/plots/lec19-sns-two-wide.png)\n\nTitles per panel: `axs[0].set_title(\"...\")`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-19-pd-plot",
    "label": "pandas' own plots: .plot.density(), .plot()",
    "question": "",
    "code": "penguins.bill_depth_mm.plot.density();\n\nimport numpy as np\n\nnp.random.seed(2102)   # added so the lines are reproducible (the slides don't)\ndf = pd.DataFrame(np.random.standard_normal((10, 4)).cumsum(0),\n                  columns=[\"A\", \"B\", \"C\", \"D\"],\n                  index=np.arange(0, 100, 10))\nplt.style.use('grayscale')\ndf.plot();",
    "comment": "The professor's advice: decide what you want, find an example online that looks similar, and tweak the code. The quickest place to start is often **pandas itself**: a Series or DataFrame has a `.plot` method (matplotlib underneath).\n\n**`penguins.bill_depth_mm.plot.density()`**: a smooth density curve of one column (R: `plot(density(x, na.rm = TRUE))`). Missing values are skipped.\n\n![Density of penguin bill depth with two humps](files/plots/lec19-pd-density.png)\n\nTwo humps = two groups of penguins (Gentoo have shallower bills).\n\n**`df.plot()`** on a whole DataFrame draws **one line per column**, with the **index on the x-axis**:\n\n- `np.random.standard_normal((10, 4))` is a 10 × 4 array of N(0, 1) draws (Py 16).\n- `.cumsum(0)` adds them up **down each column** (axis 0), so each column is a **random walk**.\n- `index=np.arange(0, 100, 10)` labels the rows 0, 10, ..., 90: that's the x-axis.\n\n![Four random-walk lines A to D in grayscale](files/plots/lec19-pd-lines.png)\n\n**Watch out:**\n- **`plt.style.use('grayscale')` sticks** for every later plot in the session (or knitted file). Undo with `plt.style.use('default')`.\n- **The trailing `;`** only hides the text line `<Axes: ...>` that Python prints for the plot object. The plot is the same with or without it.\n- Other kinds: `.plot.hist(bins=20)`, `.plot.box()`, `.plot.bar()`, `.plot.scatter(x=\"a\", y=\"b\")`, `.plot.line()`.\n\nMore examples in [P4DA Chapter 9.2](https://wesmckinney.com/book/plotting-and-visualization.html#vis_pandas): practice them on `penguins`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-19-prac1",
    "label": "Practice 1 · seaborn scatter colored by group",
    "question": "Using seaborn, plot tip against total_bill for the tips data, with lunch and dinner bills in different colors.",
    "code": "import seaborn as sns\nsns.scatterplot(data=tips, x=\"total_bill\", y=\"tip\", hue=\"time\")",
    "comment": "Matches **seaborn `hue=`**. Same plot as the plotnine color card, with seaborn's look.\n\n![seaborn scatter of tips colored by lunch and dinner](files/plots/lec19-prac1.png)",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-19-prac2",
    "label": "Practice 2 · boxplot by an ordered group",
    "question": "Make the Py 18 tip_pct column, then draw a boxplot of tip_pct by day with the days in order Thur, Fri, Sat, Sun. Do the medians differ much?",
    "code": "tips[\"tip_pct\"] = 100 * tips.tip / (tips.total_bill - tips.tip)   # Py 18\nax = sns.boxplot(data=tips, x=\"day\", y=\"tip_pct\",\n                 order=[\"Thur\", \"Fri\", \"Sat\", \"Sun\"])\nax.set(ylim=(0, 60), ylabel=\"Tip (% of pre-tip bill)\")\ntips.groupby(\"day\")[\"tip_pct\"].median().round(2)\n#> day\n#> Fri     18.43\n#> Sat     17.90\n#> Sun     19.20\n#> Thur    18.18\n#> Name: tip_pct, dtype: float64",
    "comment": "Matches **new column** (Py 18), **sns.boxplot** and **ordering the categories**. `order=` puts the days in calendar order (otherwise they follow the data). seaborn returns the Axes, so `ax.set(...)` changes limits and labels.\n\n![Boxplots of tip percentage by day](files/plots/lec19-prac2.png)\n\n`ylim=(0, 60)` cuts off **2 extreme bills** (one tip over 200% on Sunday) that squash every box. The medians are all about 18–19%: day barely matters.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-19-prac3",
    "label": "Practice 3 · two pandas plots side by side",
    "question": "In one figure, put a histogram of tip (20 bins) on the left and a bar chart of the number of bills per day on the right, then save it as tips_two.png.",
    "code": "f, axs = plt.subplots(1, 2, figsize=(10, 4))\ntips.tip.plot.hist(bins=20, ax=axs[0], title=\"Tips\")\ntips.day.value_counts().plot.bar(ax=axs[1], title=\"Bills per day\")\nplt.tight_layout()\nplt.savefig(\"tips_two.png\")\nplt.close()",
    "comment": "Matches **plt.subplots + ax=** and **pandas .plot**. pandas plots take `ax=` exactly like seaborn. `.value_counts()` (Py 18) makes the counts first, then `.plot.bar()` draws them: Sat 87, Sun 76, Thur 62, Fri 19.\n\n![Histogram of tips and bar chart of bills per day](files/plots/lec19-prac3.png)",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-19-prac4",
    "label": "Practice 4 · plotnine histogram with fill and facets",
    "question": "With plotnine, draw a 20-bin histogram of tip, with bars split by lunch/dinner, in one panel per smoker value.",
    "code": "(p9.ggplot(tips)\n + p9.geom_histogram(p9.aes(\"tip\", fill=\"time\"), bins=20)\n + p9.facet_wrap(\"smoker\"))",
    "comment": "Matches **the fatalities plot**, on the tips data: x first in `aes`, `fill=` splits each bar, `facet_wrap` makes panels (No / Yes smoker).\n\n![Histograms of tip by smoker, filled by lunch vs dinner](files/plots/lec19-prac4.png)",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "py-20": {
  "type": "py",
  "num": "20",
  "title": "Control flow in Python: for loops, if / elif / else, break / continue, try / except and functions",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "for loop",
   "range",
   "len",
   "enumerate",
   "zip",
   "dict.items",
   "keys",
   "append",
   "accumulator",
   "assert",
   "if",
   "elif",
   "else",
   "truthy",
   "conditional expression",
   "continue",
   "break",
   "try",
   "except",
   "TypeError",
   "raise",
   "isinstance",
   "def",
   "return",
   "scope",
   "DRY",
   "error: true"
  ],
  "pdfs": [
   {
    "name": "Lecture20 slides - Control Flow in Python.html",
    "size": 3505258,
    "type": "text/html"
   }
  ],
  "notes": "Professor Goodrich's slides **Lecture20.html** (\"Control Flow in Python\"). This is the Python version of what you already did in R in **Lec 5** (if-else, loops) and **Lec 6** (functions): same ideas, new spelling. The big change from R: **no `{ }` and no `( )` around conditions. A colon `:` opens a block and indentation (4 spaces) is what's inside it.** Every output below came from running the code (Python 3.13).\n\n**R → Python, everything in this lecture:**\n\n| Task | R | Python |\n|---|---|---|\n| loop over values | `for (x in v) { ... }` | `for x in v:` + indented body |\n| loop over positions | `for (i in seq_along(v))` (1, 2, …) | `for i in range(len(v)):` (0, 1, …) |\n| position and value | `v[i]` inside a `seq_along` loop | `for i, x in enumerate(v):` |\n| two vectors together | `for (i in seq_along(a)) a[i]; b[i]` | `for x, y in zip(a, b):` |\n| names and values | `for (nm in names(l)) l[[nm]]` | `for k, v in d.items():` |\n| grow a result | `out <- c(out, x)` | `out.append(x)` |\n| if / else if / else | `if (c) {} else if (c2) {} else {}` | `if c:` / `elif c2:` / `else:` |\n| one-line if-else | `ifelse(c, a, b)` (vectorized) | `a if c else b` (one value) |\n| and / or / not | `&&` `\\|\\|` `!` | `and` `or` `not` |\n| skip to next pass | `next` | `continue` |\n| stop the loop | `break` | `break` |\n| catch an error | `tryCatch(expr, error = function(e) ...)` | `try:` / `except TypeError as e:` |\n| throw an error | `stop(\"message\")` | `raise TypeError(\"message\")` |\n| check type | `is.character(x)` | `isinstance(x, str)` |\n| write a function | `f <- function(a, b) { ... }` | `def f(a, b):` + indented body |\n| return | last line, or `return(x)` | **only** `return x` (no `return` → `None`) |\n\n**Four places the slides are wrong or misleading** (each one is explained in its card below):\n1. **Slide 21 (defaults):** `x = 2 if y else 1` is **not** the same as the `if y: x = 1 / else: x = 2` block above it. It's backwards: with `y = True` the block gives 1, the one-liner gives 2. The matching one-liner is `x = 1 if y else 2`.\n2. **Slide 13 (dictionaries):** \"dictionaries are not ordered\" was true before Python 3.7. Now a dict loops in the order you **inserted** the keys, every time.\n3. **Slide 20 (elif):** \"with `x = -2`, it is unclear which line will be printed.\" It is clear: `x < 0` is checked first and is True, so it prints `x is bad` and never looks at the `elif`. The point he's making is that the **overlapping conditions** are bad style, not that Python is unpredictable.\n4. **Slide 7** mentions `n`, but the code uses `len(nums)` directly. Same thing: `n = len(nums)`.\n\n**For homework in Quarto (.qmd):** a chunk that throws an error stops the whole render. When you *want* to show an error (like slide 27), put `#| error: true` as the first line of the chunk; that's what the comment in his code is about.\n\n**Textbook:** *Python for Data Analysis*, [Chapter 2, Python Language Basics](https://wesmckinney.com/book/python-basics.html) (the \"Control Flow\" section: `if`, `for`, `while`, `range`, ternary expressions) and [Chapter 3, Built-In Data Structures, Functions, and Files](https://wesmckinney.com/book/python-builtin.html) (`enumerate` and `zip` in 3.1; functions, scope, returning multiple values and \"Errors and Exception Handling\" in 3.2).",
  "takeaways": [
   "A for loop: for VARIABLE in COLLECTION: then the body indented 4 spaces. The colon and the indentation are required; there are no { }.",
   "The loop variable keeps its LAST value after the loop ends: after for num in [1, 3, -1, 10], num is 10.",
   "range(n) gives 0, 1, ..., n-1 (starts at 0, stops BEFORE n). range(len(x)) loops over the positions of x, like seq_along(x) in R but 0-based.",
   "enumerate(x) gives (position, value) pairs: for i, val in enumerate(x):",
   "zip(a, b) pairs up two lists element by element: for x, y in zip(a, b):. It stops at the SHORTER list, silently.",
   "Looping over a dict gives its KEYS. Use for k, v in d.items(): for keys and values. Dicts keep insertion order (Python 3.7+).",
   "To keep results, make an empty list BEFORE the loop and .append() inside it. Re-running the loop without resetting the list doubles it.",
   "To total something, set total = 0 before the loop and do total = total + x (or total += x) inside it.",
   "if / elif / else: only the FIRST true branch runs; else catches everything left over, so order matters.",
   "if x: on a non-boolean tests whether it's empty: '', [], {}, 0 and None are False; anything else is True.",
   "Plain Python uses and / or / not. In pandas masks you use & / | / ~ instead (with parentheses).",
   "One-line if-else: value_if_true if condition else value_if_false. The slide's x = 2 if y else 1 is backwards from its own if/else block.",
   "continue skips the rest of THIS pass and goes to the next item; break stops the WHOLE loop.",
   "try: ... except TypeError as e: catches only that error type and e holds the message. A bare except: hides every bug, so name the error.",
   "raise TypeError('message') stops the code with your own error, like stop() in R. isinstance(x, str) checks the type.",
   "def name(args): with an indented body. Without return, a function returns None. return a, b returns a tuple you can unpack: lo, hi = f(x).",
   "Variables made inside a function are local: they don't exist outside it (NameError).",
   "In a .qmd, add #| error: true to a chunk that's supposed to error, or the render stops."
  ],
  "updatedAt": "2026-12-02T17:00:00Z",
  "chunks": [
   {
    "id": "py-20-dry",
    "label": "Why loops: don't repeat yourself (DRY)",
    "question": "",
    "code": "print(1)\n#> 1\nprint(3)\n#> 3\nprint(-1)\n#> -1\nprint(10)\n#> 10\nnums = [1, 3, -1, 10]          # the data lives in ONE place\nfor num in nums:\n    print(num)\n#> 1\n#> 3\n#> -1\n#> 10",
    "comment": "The first four lines do the same thing four times. If you then want `abs()` of each number you'd have to edit **four** lines; with the loop you edit **one** (`print(abs(num))`), and the list can be any length. That's the slide's **DRY** rule (don't repeat yourself), and its second rule: **don't hard-code data**. Keep it in one variable (or a file) so a change shows up everywhere it's used.\n\nSame loop in R: `for (num in nums) { print(num) }`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-for",
    "label": "The for loop: colon, indentation, and the loop variable",
    "question": "",
    "code": "nums = [1, 3, -1, 10]\nfor num in nums:\n    print(num)\n#> 1\n#> 3\n#> -1\n#> 10\nnum                             # still exists after the loop: the LAST value\n#> 10",
    "comment": "The shape is always:\n\n```\nfor VARIABLE in COLLECTION:\n    CODE_THAT_WILL_BE_REPEATED\n    CODE_THAT_WILL_BE_REPEATED\n```\n\n- **`for` and `in`** are keywords; the **colon** ends the first line. Forget it and you get `SyntaxError: expected ':'`.\n- **The body is whatever is indented** under it (4 spaces). The first line that isn't indented is *after* the loop and runs once.\n- **`num` is created by the loop** and changes each pass: 1, then 3, then -1, then 10. The name is your choice; singular `num` for plural `nums` is just a readable habit.\n- **After the loop, `num` is still 10.** Same in R.\n\n**Watch out:** mixing tabs and spaces, or indenting one line 3 spaces and the next 4, gives `IndentationError`. In RStudio, select the lines and use the Tab / Shift+Tab keys to fix them together.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-range",
    "label": "Looping over positions: range(len(x)) and two lists at once",
    "question": "",
    "code": "list(range(4))                  # 0, 1, 2, 3: starts at 0, stops BEFORE 4\n#> [0, 1, 2, 3]\nnums = [1, 3, -1, 10]\nfor index in range(len(nums)):\n    num = nums[index]\n    print(index, num)\n#> 0 1\n#> 1 3\n#> 2 -1\n#> 3 10\n\nheights = [70, 71, 68]\nweights = [180, 172, 160]\nn = len(heights)\nfor i in range(n):\n    print('For person', i, 'their height is', heights[i],\n          'and their weight is', weights[i])\n#> For person 0 their height is 70 and their weight is 180\n#> For person 1 their height is 71 and their weight is 172\n#> For person 2 their height is 68 and their weight is 160",
    "comment": "Loop over **positions** when you need the same position in two lists that are in the same order (his example: midterm and final scores sorted by name). Here person 0 is 70 inches and 180 lbs.\n\n- **`range(n)`** gives 0, 1, …, n−1. It's lazy (it doesn't build the list), so wrap it in `list()` to see it.\n- **`range(len(nums))`** is Python's `seq_along(nums)`, except it starts at **0**, not 1.\n- Everyone calls the position **`i`**.\n\n| R | Python |\n|---|---|\n| `seq_along(x)` → 1 2 3 | `range(len(x))` → 0 1 2 |\n| `1:4` | `range(1, 5)` (stop is **excluded**) |\n| `seq(0, 10, by = 2)` | `range(0, 11, 2)` |\n\n**Watch out:** `range(len(x))` stops at the last position automatically. `range(len(x) + 1)` or `range(1, len(x))` (an R habit) gives `IndexError: list index out of range` or skips the first item.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-enumerate",
    "label": "Position and value together: enumerate()",
    "question": "",
    "code": "nums = [1, 3, -1, 10]\nfor index, num in enumerate(nums):\n    print('index is {}'.format(index), '| num is', num)\n#> index is 0 | num is 1\n#> index is 1 | num is 3\n#> index is 2 | num is -1\n#> index is 3 | num is 10\nlist(enumerate(nums))           # what enumerate actually hands the loop\n#> [(0, 1), (1, 3), (2, -1), (3, 10)]\nindex, num = (0, 1)             # \"unpacking\": two names, one tuple\nindex\n#> 0",
    "comment": "`enumerate(nums)` hands the loop **(position, value) pairs**, so you skip the `num = nums[index]` line. `for index, num in ...` works because Python can assign two names from one tuple at once: `index, num = (0, 1)` sets `index = 0` and `num = 1`.\n\n`'index is {}'.format(index)` puts the value where `{}` is, like `paste()` / `sprintf()` in R. The modern way is an **f-string**: `f'index is {index}'`. Both work.\n\n**Watch out:** the order is **position first, value second**. `for num, index in enumerate(nums)` runs fine but the names are swapped, so every later line is quietly wrong.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-record",
    "label": "Keeping results: start an empty list, .append() inside the loop",
    "question": "",
    "code": "nums = [1, 3, -1, 10]\nrecord_keeper = []                       # 1. empty list OUTSIDE the loop\nfor num in nums:\n    record_keeper.append(42 * num % 13)  # 2. add one result per pass\nprint(record_keeper)\n#> [3, 9, 10, 4]\n\nfor num in nums:                         # run it again WITHOUT resetting...\n    record_keeper.append(42 * num % 13)\nrecord_keeper                            # ...and it has 8 values, not 4\n#> [3, 9, 10, 4, 3, 9, 10, 4]",
    "comment": "Anything you **assign** inside a loop (`result = ...`) is overwritten each pass, so only the last value survives. To keep all of them: make a container **before** the loop and **add to** it inside.\n\n- **`.append(x)`** adds one item to the end of the list (R: `out <- c(out, x)`, or filling `out[i]`).\n- **`42 * num % 13`** is `(42 * num) % 13` (multiply first, then remainder): 42 % 13 = 3, 126 % 13 = 9, −42 % 13 = **10** (Python's remainder takes the sign of 13, same as R's `%%`), 420 % 13 = 4.\n\n**Watch out (the slide's warning):** re-running only the loop, without `record_keeper = []` above it, keeps the old results and adds the new ones. In a .qmd always put the empty list **in the same chunk** as the loop.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-total",
    "label": "Adding things up in a loop (an accumulator)",
    "question": "",
    "code": "nums = [1, 3, -1, 10]\ntotal = 0                     # start at 0 for a sum (1 for a product)\nfor num in nums:\n    total = total + num       # same as: total += num\ntotal\n#> 13\nassert total == sum(nums)     # silent if True, AssertionError if not\nbiggest = nums[0]             # a running max works the same way\nfor num in nums:\n    if num > biggest:\n        biggest = num\nbiggest\n#> 10",
    "comment": "Same pattern as the list, but the \"record\" is one number that each pass **builds on**: new total = old total + this value. Passes: 0 → 1 → 4 → 3 → 13.\n\n- **`total += num`** is shorthand for `total = total + num` (also `-=`, `*=`).\n- **`assert condition`** checks your work: it does nothing when the condition is True and stops with `AssertionError` when it's False. The slide writes `assert(total == sum(nums))`; the parentheses are harmless but `assert` isn't a function.\n- The running max shows you can put an `if` inside the loop body (indent it one more level).\n\nIn practice you'd use `sum(nums)` / `max(nums)` (or `.sum()` / `.max()` on a pandas column). The loop is how you do it when there's **no** built-in for what you need.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-dict",
    "label": "Looping over a dictionary: keys, and .items() for keys + values",
    "question": "",
    "code": "demo = {'a': 1, 'b': 2, 'd': 4}\nfor key in demo:                  # a dict loops over its KEYS\n    print(key)\n#> a\n#> b\n#> d\nfor key, val in demo.items():     # keys AND values\n    print('The key {} maps to the value {}'.format(key, val))\n#> The key a maps to the value 1\n#> The key b maps to the value 2\n#> The key d maps to the value 4\nlist(demo.items())\n#> [('a', 1), ('b', 2), ('d', 4)]",
    "comment": "- **`for key in demo:`** gives the keys. `for key in demo.keys():` is the same thing, spelled out.\n- **`demo.items()`** gives `(key, value)` pairs, unpacked into two names, just like `enumerate`. `demo.values()` gives values only.\n- R version: `for (nm in names(l)) { l[[nm]] }`.\n\n**Slide correction:** the slide says dictionaries \"are not ordered\", so the loop order isn't predictable. That was true in old Python. Since **Python 3.7**, a dict always loops in the order the keys were **inserted** (here a, b, d). What dicts don't have is *positions*: `demo[0]` is a `KeyError`, not the first item.\n\n**Watch out:** changing a dict's keys (adding or deleting) while looping over it gives `RuntimeError: dictionary changed size during iteration`. Loop over `list(demo)` instead if you must.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-zip",
    "label": "Two lists side by side: zip(), and building a dict in a loop",
    "question": "",
    "code": "a = [1, 2, 3]\nb = ['a', 'b', 'c']\nlist(zip(a, b))\n#> [(1, 'a'), (2, 'b'), (3, 'c')]\noutput = {}                        # an empty DICT (an empty set is set())\nfor ai, bi in zip(a, b):\n    output.update({bi: ai})        # or: output[bi] = ai\nprint(output)\n#> {'a': 1, 'b': 2, 'c': 3}\ndict(zip(b, a))                    # same dict, one line\n#> {'a': 1, 'b': 2, 'c': 3}\nlist(zip([1, 2, 3], ['x', 'y']))   # lengths differ: stops at the shorter\n#> [(1, 'x'), (2, 'y')]",
    "comment": "`zip(a, b)` pairs the 1st items, the 2nd items, and so on. It does the job of `range(len(...))` + indexing with less clutter.\n\n**His question, \"What type of object is this?\":** `output = {}` is an empty **dict**. `{}` is never an empty set; for that you need `set()`.\n\nInside the loop, `output.update({bi: ai})` adds one key-value pair. `output[bi] = ai` is the shorter way to do the same, and `dict(zip(keys, values))` builds the whole thing at once.\n\n**Watch out:** when the lists have different lengths, `zip` **silently drops** the extras (the 3 above vanished). R would recycle or warn; Python says nothing. Check `len(a) == len(b)` first when it matters.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-if",
    "label": "if / else, and what counts as True (empty vs. not)",
    "question": "",
    "code": "x = ''\nif x:\n    print('x is not empty')\n    print(x)\nelse:\n    print('x seems to be empty')\n#> x seems to be empty\nbool(''), bool([]), bool({}), bool(0), bool(None)\n#> (False, False, False, False, False)\nbool('hi'), bool([0]), bool(-1)\n#> (True, True, True)\na = [1, 2, 3]\nif len(a) >= 10:                  # a comparison already gives True/False\n    print('big')\nelse:\n    print('small')\n#> small",
    "comment": "```\nif CONDITION:\n    CODE_TO_RUN_IF_CONDITION_IS_TRUE\nelse:\n    CODE_TO_RUN_IF_CONDITION_IS_FALSE\n```\n\nNo parentheses around the condition, a colon after it and after `else`, bodies indented. The `else` part is optional; an `if` alone just does nothing when the condition is False.\n\nThe condition can be:\n- **A comparison** (`len(a) >= 10`), already True or False.\n- **Any object.** Python calls `bool(x)` on it: **empty or zero is False** (`''`, `[]`, `{}`, `0`, `None`); anything else is True, even `[0]` (a list with one item) and `-1`. So `if x:` means \"if x has something in it\".\n\nR is stricter: `if (\"\")` is an error in R. And R's `if` needs **one** True/False; a pandas Series in `if` gives `ValueError: The truth value of a Series is ambiguous` (use `.any()` / `.all()`, or a mask with `.loc`).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-elif",
    "label": "elif: only the first true branch runs, so order matters",
    "question": "",
    "code": "for x in [2, -2, 7]:\n    if x < 0:\n        print(x, 'is bad')\n    elif x >= -3 and x < 5:       # Python also allows: -3 <= x < 5\n        print(x, 'is okay')\n    else:\n        print(x, 'is good')\n#> 2 is okay\n#> -2 is bad\n#> 7 is good",
    "comment": "`elif` is R's `else if`. Python checks the conditions **top to bottom** and runs **only the first one that's True**; the rest are skipped, even if they'd also be True. `else` catches whatever is left.\n\nHis example is \"intentionally bad\": `x < 0` and `x >= -3` **overlap** (−3 to −1 fits both). With **x = −2** the slide says it's \"unclear which line will be printed\", but it isn't: `x < 0` comes first, so **`-2 is bad`**, as the output shows. The real lessons:\n\n1. **Order matters.** Swap the first two branches and −2 becomes \"okay\".\n2. **`else` takes everything left over**, including values you didn't think about (7 lands in \"good\" without any test that says so).\n3. **Python won't warn** you that the logic is odd.\n\n`and` / `or` / `not` are words in plain Python (R: `&&` / `||` / `!`). Python also lets you chain: `-3 <= x < 5`.\n\n**Watch out:** in **pandas** it's the opposite: masks need `&` / `|` / `~` with parentheses; `and` on a Series is an error.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-ternary",
    "label": "Defaults and one-line if-else (the slide's version is backwards)",
    "question": "",
    "code": "y = True\nif y:\n    x = 1\nelse:\n    x = 2\nx                                 # the block gives 1\n#> 1\nx = 2 if y else 1                 # the slide's \"simpler\" version\nx                                 # gives 2: NOT the same\n#> 2\nx = 1 if y else 2                 # the one-liner that matches the block\nx\n#> 1\nx = 2                             # \"default, then overwrite\" style\nif y:\n    x = 1\nx\n#> 1",
    "comment": "The one-line form is **`value_if_true if condition else value_if_false`**. So `2 if y else 1` means \"2 when y is True\", but the block above it gives **1** when y is True. **The slide's two versions disagree**; the output proves it. The matching one-liner is `x = 1 if y else 2`.\n\nThe idea he's describing (\"x is defaulted to 2 and overwritten if y is True\") is the last version: assign a default first, then change it only when the condition holds. Its advantage, and the slide's real point: x always gets a value, so you can't forget to set it in some branch.\n\nR comparison: `x <- if (y) 1 else 2` is the same one-liner. `ifelse(y, 1, 2)` is the **vectorized** version; Python's one-liner works on one value at a time (for a NumPy array or pandas column use `np.where(cond, 1, 2)`).\n\n**Watch out on an exam:** read it as English, left to right: \"x is **1 if** y, **else 2**\". The value next to `if` is the True value.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-continue",
    "label": "continue vs. break inside a loop",
    "question": "",
    "code": "nums = [1, -3, -4, 5]\noutput = []\nfor num in nums:\n    if num <= 0:\n        continue                  # skip the rest of THIS pass\n    output.append(num * 10)\nprint(output)\n#> [10, 50]\n\noutput = []\nfor num in nums:\n    if num <= 0:\n        break                     # stop the WHOLE loop\n    output.append(num * 10)\nprint(output)\n#> [10]",
    "comment": "Same loop, one word different:\n\n- **`continue`** ends the current pass and jumps to the next item. −3 and −4 are skipped, 5 is still processed → `[10, 50]`. R: `next`.\n- **`break`** ends the loop completely. It stops at −3 and never reaches 5 → `[10]`. R: `break`.\n\nWhy bother: `if num <= 0: continue` at the top of the body is a **guard clause**. It saves wrapping the rest of the body in `if num > 0:` and indenting everything one more level, which is what his slide means by \"a lot of code indented due to a single condition\".\n\n**Watch out:** both only affect the **innermost** loop they're in. A `break` in an inner loop doesn't stop the outer one.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-try",
    "label": "Catching errors: try / except, a specific error, and its message",
    "question": "",
    "code": "answer = 1\ntry:\n    print('the answer is ' + answer)\nexcept:\n    print('something went wrong')            # bare except: catches ANYTHING\n#> something went wrong\n\ntry:\n    print('the answer is ' + answer)\nexcept TypeError as e:\n    print('something about types went wrong')\n    print(e)                                  # the original message\n#> something about types went wrong\n#> can only concatenate str (not \"int\") to str\n\nanswer = \"1\"                                  # no error now: except is skipped\ntry:\n    print('the answer is ' + answer)\nexcept TypeError:\n    print('never printed')\n#> the answer is 1\nprint('the answer is ' + str(1))              # the real fix: convert\n#> the answer is 1",
    "comment": "`'text' + 1` is a **TypeError**: Python won't join a string and a number (R's `paste()` would). `try` runs its body; if an error happens, Python jumps to `except` instead of crashing. If nothing goes wrong, `except` is skipped.\n\nThree versions from the slides, from worst to best:\n1. **`except:`** catches *every* error, including typos like a misspelled variable (`NameError`). The bug hides and you get \"something went wrong\" forever.\n2. **`except TypeError:`** catches only the error you expected; anything else still stops the program so you notice it.\n3. **`except TypeError as e:`** also keeps the error in `e`, so `print(e)` shows Python's own message.\n\nCommon error names: `TypeError` (wrong type), `ValueError` (right type, bad value: `float(\"abc\")`), `KeyError` (missing dict key / column), `IndexError` (position too big), `NameError` (no such variable), `ZeroDivisionError`. R version: `tryCatch(expr, error = function(e) print(conditionMessage(e)))`.\n\n**Watch out:** `try` is for errors you can't easily check first. Here the honest fix is `str(answer)`, not a try block.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-raise",
    "label": "Your own error messages: raise and isinstance()",
    "question": "",
    "code": "value = 1                  # the slide calls this `input`; see below\nisinstance(value, str)\n#> False\nisinstance('hi', str), isinstance(3.5, (int, float))\n#> (True, True)\nif not isinstance(value, str):\n    raise TypeError('expecting str input but got non-str values')\n#> TypeError: expecting str input but got non-str values",
    "comment": "`raise ErrorType('message')` stops the code on purpose with **your** message. It's R's `stop(\"message\")`. Use it at the top of a function to reject bad input with a clear explanation instead of a confusing error ten lines later.\n\n- **`isinstance(x, str)`** is True if x is a string. Give a tuple to allow several types: `isinstance(x, (int, float))`. R: `is.character(x)`, `is.numeric(x)`.\n- **`not`** flips True/False (R: `!`).\n\n**In a .qmd:** his chunk has `#| error: true` because otherwise **this error would stop Quarto from rendering** the whole file. Only use it on chunks that are supposed to fail; never to hide real errors in homework.\n\n**Watch out:** the slide names the variable `input`, which **replaces Python's built-in `input()` function** for the rest of your session. Same problem as naming something `list`, `sum`, `str` or `type`. Pick another name.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-def",
    "label": "Writing functions: def, return, and returning several values",
    "question": "",
    "code": "def my_function(a, b):        # def, name, arguments, colon\n    print(\"a is\", a)           # body indented\n    print(\"b is\", b)\n    return None\n\nresult = my_function(1, \"two\")\n#> a is 1\n#> b is two\nprint(result)\n#> None\n\ndef min_max(values):\n    return min(values), max(values)    # really returns ONE tuple\n\nmin_max([4, 9, 1])\n#> (1, 9)\nlo, hi = min_max([4, 9, 1])            # unpack it into two names\nlo, hi\n#> (1, 9)",
    "comment": "| R | Python |\n|---|---|\n| `f <- function(a, b) {` | `def f(a, b):` |\n| body in `{ }` | body indented |\n| last value returned automatically | **must write `return`**; otherwise returns `None` |\n| `return(list(lo = ..., hi = ...))` | `return lo, hi` (a tuple) |\n\n- **`my_function` prints but returns `None`.** Printing shows something on screen; returning hands a value back so you can store it. `result = my_function(...)` → `None`.\n- **\"Functions can return a tuple that can be unpacked\"** (the slide's last line, with no example): `return min(values), max(values)` gives `(1, 9)`, and `lo, hi = min_max(...)` splits it, same trick as `enumerate` and `.items()`.\n\n**Watch out:** forgetting `return` is the #1 function bug coming from R. The function runs, nothing errors, and you get `None` back. Then `None + 1` → `TypeError`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-scope",
    "label": "Function scope: names made inside stay inside",
    "question": "",
    "code": "def make_name(first, last):\n    full_name = []             # local: only exists while the function runs\n    full_name.insert(0, first)\n    full_name.insert(1, last)\n    return full_name\n\nmake_name(\"Jennifer\", \"Mnookin\")\n#> ['Jennifer', 'Mnookin']\nfull_name                      # NameError: it was never created out here\n#> NameError: name 'full_name' is not defined\n\ngreeting = \"Hi\"                # global: made outside every function\ndef say(name):\n    return greeting + \", \" + name   # read from outside: allowed\nsay(\"Emmy\")\n#> 'Hi, Emmy'",
    "comment": "Inside a function, Python looks for a name **locally first** (arguments and anything assigned in the body), then outside. So:\n\n- **`full_name` is local.** It's created when `make_name` runs and is gone when it returns. Outside, `full_name` → `NameError`. To keep it, store what the function returns: `n = make_name(...)`.\n- **Reading an outside variable works** (`greeting` in `say`), but relying on it makes the function depend on something that isn't in its arguments. Better: pass it in.\n- **`.insert(i, x)`** puts x at position i (Py 15); `.append(x)` would have done the same here.\n\nSame rule as R functions (R also has local variables), so nothing new except the spelling.\n\n**Watch out:** assigning to an outside name *inside* a function (`greeting = \"Yo\"`) makes a new **local** `greeting` and leaves the outside one unchanged.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-pandas",
    "label": "Beyond the slides · loops with pandas, and when not to loop",
    "question": "",
    "code": "import pandas as pd\ntips = pd.read_csv(\"files/tips.csv\")\nfor col in tips.columns:                       # loop over column names\n    if pd.api.types.is_numeric_dtype(tips[col]):\n        print(col, round(tips[col].mean(), 2))\n    else:\n        print(col, \"is text:\", tips[col].nunique(), \"values\")\n#> total_bill 19.79\n#> tip 3.0\n#> smoker is text: 2 values\n#> day is text: 4 values\n#> time is text: 2 values\n#> size 2.57\n\nmeans = {}                                     # one mean per day, in a dict\nfor day in tips[\"day\"].unique():\n    means[day] = round(float(tips.loc[tips[\"day\"] == day, \"tip\"].mean()), 2)\nmeans\n#> {'Sun': 3.26, 'Sat': 2.99, 'Thur': 2.77, 'Fri': 2.73}\ntips.groupby(\"day\")[\"tip\"].mean().round(2)     # same thing, no loop\n#> day\n#> Fri     2.73\n#> Sat     2.99\n#> Sun     3.26\n#> Thur    2.77\n#> Name: tip, dtype: float64",
    "comment": "Not on the slides, but this is how loops show up with real data.\n\n- **`for col in tips.columns:`** goes through the column names; `tips[col]` gets each column. The `if / else` treats numbers and text differently.\n- **Loop + dict** is the \"record keeper\" pattern with labels: one entry per day. The `float()` is only so the dict prints as plain numbers; without it pandas 3 shows `np.float64(3.26)`.\n- **The last line does the same without a loop.** For summaries by group, pandas (`.groupby`, `.mean()`, `.loc` masks, `np.where`) is shorter and much faster. Write a loop when there's no built-in way, or when the question says \"use a for loop\".\n\n**Reading the data:** this reads the copy attached to Py 18 (`files/tips.csv` on this site; save it next to your .qmd and use `pd.read_csv(\"tips.csv\")`). The slides' `pd.read_csv(\"https://tinyurl.com/5206tips\")` is the same 244 bills.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-20-prac1",
    "label": "Practice 1 · count and keep with one loop",
    "question": "Given `temps = [68, 74, 59, 81, 77, 62]`, use one for loop to (a) count how many are above 70 and (b) build a list of those temperatures converted to Celsius, `(t - 32) * 5 / 9`, rounded to 1 decimal.",
    "code": "temps = [68, 74, 59, 81, 77, 62]\ncount = 0\nhot_c = []\nfor t in temps:\n    if t > 70:\n        count += 1\n        hot_c.append(round((t - 32) * 5 / 9, 1))\ncount\n#> 3\nhot_c\n#> [23.3, 27.2, 25.0]",
    "comment": "Two record-keepers, both made **before** the loop: a number for the count, a list for the values. Both updates sit inside the `if`, so they only happen for temperatures over 70 (74, 81, 77).\n\nR version: `sum(temps > 70)` and `round((temps[temps > 70] - 32) * 5 / 9, 1)`, vectorized with no loop, which is what you'd do with a NumPy array too.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-20-prac2",
    "label": "Practice 2 · zip + elif: letter grades",
    "question": "`names = ['Ana', 'Ben', 'Cy', 'Di']` and `scores = [91, 78, 85, 64]`. Build a dict mapping each name to a letter: A for 90+, B for 80–89, C for 70–79, F otherwise.",
    "code": "names = ['Ana', 'Ben', 'Cy', 'Di']\nscores = [91, 78, 85, 64]\ngrades = {}\nfor name, s in zip(names, scores):\n    if s >= 90:\n        grades[name] = 'A'\n    elif s >= 80:\n        grades[name] = 'B'\n    elif s >= 70:\n        grades[name] = 'C'\n    else:\n        grades[name] = 'F'\ngrades\n#> {'Ana': 'A', 'Ben': 'C', 'Cy': 'B', 'Di': 'F'}",
    "comment": "Because only the first true branch runs, the `elif s >= 80` line doesn't need `and s < 90`: anyone with 90+ already took the first branch. **Check from the top down**, highest cutoff first. Writing `if s >= 70` first would give everyone 70+ a C.\n\n`zip` pairs each name with its score; `grades[name] = ...` adds a key. R: `cut(scores, c(-Inf, 70, 80, 90, Inf), labels = c(\"F\", \"C\", \"B\", \"A\"), right = FALSE)`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-20-prac3",
    "label": "Practice 3 · predict the output (continue, break, one-line if)",
    "question": "Without running it, what do `out`, `last` and `label` hold at the end?",
    "code": "out = []\nfor v in [3, 0, 8, -1, 6]:\n    if v == 0:\n        continue\n    if v < 0:\n        break\n    out.append(v * 2)\nlast = v\nlabel = \"positive\" if last > 0 else \"not positive\"\nout, last, label\n#> ([6, 16], -1, 'not positive')",
    "comment": "Pass by pass: 3 → append 6. 0 → `continue` (skipped). 8 → append 16. −1 → `break`, loop over; 6 is never reached. So `out = [6, 16]`.\n\n`v` keeps the value it had when the loop stopped: **−1**, not 6. Then `\"positive\" if -1 > 0 else \"not positive\"` → `\"not positive\"`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-20-prac4",
    "label": "Practice 4 · a function with a type check that returns two values",
    "question": "Write `spread(values)` that raises a `TypeError` if `values` isn't a list, and otherwise returns the range (max − min) and the mean. Call it on `[4, 9, 1, 6]` and unpack the result. Then show what happens for `spread(5)` without crashing.",
    "code": "def spread(values):\n    if not isinstance(values, list):\n        raise TypeError('spread() needs a list, got ' + type(values).__name__)\n    total = 0\n    for v in values:\n        total += v\n    return max(values) - min(values), total / len(values)\n\nrng, avg = spread([4, 9, 1, 6])\nrng, avg\n#> (8, 5.0)\ntry:\n    spread(5)\nexcept TypeError as e:\n    print('Error:', e)\n#> Error: spread() needs a list, got int",
    "comment": "Every piece of the lecture in one function: `def`, a guard with `isinstance` + `raise`, an accumulator loop, `return a, b`, unpacking, and `try / except ... as e` to show the error without stopping the file.\n\n`type(values).__name__` gives the type's name as text (`'int'`), so the message says what was actually passed. In a .qmd you could instead call `spread(5)` in its own chunk with `#| error: true`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-20-prac5",
    "label": "Practice 5 · skip bad entries with try / except",
    "question": "`raw = ['3.5', '2', 'n/a', '4', 'seven']` came from a survey. Convert what you can to numbers, keep a list of the entries that failed, and report the mean of the good ones.",
    "code": "raw = ['3.5', '2', 'n/a', '4', 'seven']\ngood, bad = [], []\nfor r in raw:\n    try:\n        good.append(float(r))\n    except ValueError:\n        bad.append(r)\ngood\n#> [3.5, 2.0, 4.0]\nbad\n#> ['n/a', 'seven']\nsum(good) / len(good)\n#> 3.1666666666666665",
    "comment": "`float('n/a')` raises a **ValueError** (right type, string, but a bad value), so this is the error to catch, not `TypeError`. Catching only `ValueError` means a real bug, like a typo in a variable name, would still stop the code.\n\npandas does this in one line: `pd.to_numeric(pd.Series(raw), errors=\"coerce\")` turns the bad ones into `NaN`. R: `as.numeric(raw)` gives `NA` plus a warning.",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "py-21": {
  "type": "py",
  "num": "21",
  "title": "Joins, pivoting and grouped operations in Python: pivot, melt, split-apply-combine, pivot_table, groupby().apply() and MovieLens merges",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "long data",
   "wide data",
   "pivot",
   "pivot_wider",
   "reset_index",
   "melt",
   "pivot_longer",
   "id_vars",
   "value_vars",
   "list comprehension",
   "apply axis=1",
   "lambda",
   "str.split",
   "rsplit",
   "duplicated",
   "split-apply-combine",
   "groupby",
   "dropna=False",
   "unstack",
   "Int64",
   "pivot_table",
   "aggfunc",
   "margins",
   "fill_value",
   "crosstab",
   "count",
   "size",
   "groupby apply",
   "top n per group",
   "slice_max",
   "read_table",
   "sep",
   "header=None",
   "engine='python'",
   "merge",
   "inner join",
   "MovieLens",
   "tips"
  ],
  "pdfs": [
   {
    "name": "Lecture21 slides - Joins, Pivoting, and Grouped Operations in Python.html",
    "size": 3649694,
    "type": "text/html"
   }
  ],
  "notes": "Professor Goodrich's slides **Lecture21.html** (\"Joins, Pivoting, and Grouped Operations in Python\"). Three tools, one idea: data is usually **stored** in one shape and **analyzed** in another, and wrangling is the translation. Every output below came from running the code (Python 3.13, pandas 3.0). His `tinyurl` links need internet; the same tips data is in this site's `files/tips.csv`.\n\n**This lecture overlaps Rec 12** (joins, pivot, melt, pivot_table). Rec 12 has the full join material (the four join types, auditing with `indicator=` / `validate=`); this lecture adds **grouped operations**: split-apply-combine, `pivot_table` across two groupings, and running your own function on every group.\n\n**R → Python, everything in this lecture:**\n\n| Task | R (tidyverse) | Python (pandas) |\n|---|---|---|\n| long → wide | `pivot_wider(names_from = , values_from = )` | `df.pivot(index=, columns=, values=)` |\n| wide → long | `pivot_longer(cols = , names_to = , values_to = )` | `df.melt(id_vars=, value_vars=, var_name=, value_name=)` |\n| paste two columns | `paste(a, b, sep = \"_\")` | `df.a + \"_\" + df.b` |\n| split a column | `separate(x, into = , sep = \"_\")` | `df.x.str.split(\"_\").str[0]` |\n| summary by group | `group_by(g) \\|> summarise(mean(x))` | `df.groupby(\"g\")[\"x\"].mean()` |\n| groups in rows AND columns | `group_by()` + `summarise()` + `pivot_wider()` | `df.pivot_table(index=, columns=, values=, aggfunc=)` |\n| count two categories | `table(a, b)` | `pd.crosstab(df.a, df.b)` |\n| rows per group | `count(df, g)` | `df.groupby(\"g\").size()` |\n| top n per group | `group_by(g) \\|> slice_max(x, n = 5)` | `df.groupby(\"g\").apply(top)` or `.head(5)` after sorting |\n| join on a key | `inner_join(a, b, by = \"id\")` | `a.merge(b, on=\"id\")` |\n| odd separator | `read_delim(f, delim = \"::\")` | `pd.read_table(f, sep=\"::\", engine=\"python\")` |\n\n**Five things in the slides to watch** (each explained in its card):\n1. **Slide 11 (`tip_pct`):** he computes `tip / (total_bill - tip)`; the textbook uses `tip / total_bill`. Different numbers (Fri-No: 0.180 vs 0.152). Use whatever formula a question gives.\n2. **Slide 13 (`groupby().apply(top)`):** in pandas 3 the `smoker` column is no longer in the output (only in the index). Older pandas kept it with a warning.\n3. **Slide 12:** the data comes from `np.random.standard_normal` with no seed, so your numbers won't match his. Set `np.random.seed(...)` first.\n4. **Slide 9 (melt):** the melted column is called `var_w_units` only because `pivot` left that name on the columns. Write `var_name=` to be sure. The round trip also adds a `NaN` row (6 rows, not 5).\n5. **Slide 7:** `pivot` raises a ValueError on duplicate cells, but `pivot_table` silently **averages** them. Look at duplicates before choosing.\n\n**Textbook:** *Python for Data Analysis*, [Chapter 8.3, Reshaping and Pivoting](https://wesmckinney.com/book/data-wrangling.html) (pivot, melt), [Chapter 10, Data Aggregation and Group Operations](https://wesmckinney.com/book/data-aggregation.html) (split-apply-combine and `apply`; section 10.5 has **Table 10.2**, the pivot_table options), and [Chapter 13.2, MovieLens 1M](https://wesmckinney.com/book/data-analysis-examples.html) (the last slide and what comes after it).",
  "takeaways": [
   "Long data = one measurement per row (good for storing). Wide data = one row per subject, one column per measurement (good for analysis). Pivoting translates between them.",
   "df.pivot(index=, columns=, values=): index = what one row is, columns = whose values become column names, values = what goes in the cells. Missing combinations become NaN.",
   "pivot raises ValueError: Index contains duplicate entries when two rows land in the same cell. Find them with df.duplicated([keys], keep=False) and decide what to keep.",
   "pivot_table never raises that error: it AVERAGES duplicates (default aggfunc='mean'). Always write aggfunc= when it should be anything else.",
   ".reset_index() moves the row labels (e.g. patient_id) back into an ordinary column. Do it after pivot or groupby if you'll merge, filter or plot by that column.",
   "df.melt(id_vars=, value_vars=, var_name=, value_name=): id_vars are copied to every row, each value column becomes rows. Rows = subjects × value columns, NaN cells included (add .dropna()).",
   "df.apply(f, axis=1) runs f once per ROW (x['col'] is one value). On a Series, .apply(f) runs f on each value. Vectorized versions (a + '_' + b, .str.split('_').str[0]) do the same faster.",
   "x.split('_') cuts at every underscore; .str.rsplit('_', n=1) cuts once at the last one.",
   "Split-apply-combine: groupby splits the rows by key, applies a function to each piece, and combines the results with the key as the index.",
   "groupby drops rows whose key is missing (NaN / <NA>). Use dropna=False to keep them as a group.",
   "Two group keys give a two-level index; .unstack() moves the inner level to the columns. pivot_table(index=, columns=) = groupby + unstack in one step.",
   "pivot_table needs values= in pandas 3 when the table has text columns, or it tries to average them (TypeError).",
   "margins=True adds an All row/column: for a mean, it's the mean of all the rows, not the average of the cells. pd.crosstab(a, b) counts two categories.",
   ".count() = non-missing values in every column per group; .size() = number of rows per group.",
   "groupby('g').apply(f) runs your function on each group's rows; extra arguments go after it: .apply(top, n=1, column='total_bill'). In pandas 3 the group column only appears in the index.",
   "pd.read_table(url, sep='::', header=None, names=[...], engine='python'): a two-character separator needs engine='python'; header=None when the first line is data.",
   "a.merge(b, on='key') is an inner join by default. Check the row count before and after; validate='many_to_one' catches duplicate keys."
  ],
  "updatedAt": "2026-12-07T17:30:00Z",
  "chunks": [
   {
    "id": "py-21-long",
    "label": "Long data: one measurement per row (building it from a list of dicts)",
    "question": "",
    "code": "long_df = pd.DataFrame([\n  {'patient_id': 1, 'variable': 'height', 'value': 178, 'units': 'cm'},\n  {'patient_id': 2, 'variable': 'height', 'value': 166, 'units': 'cm'},\n  {'patient_id': 1, 'variable': 'weight', 'value': 80, 'units': 'kg'},\n  {'patient_id': 1, 'variable': 'age', 'value': 40, 'units': 'year'},\n  {'patient_id': 2, 'variable': 'age', 'value': 30, 'units': 'year'},\n])\nlong_df\n#>    patient_id variable  value units\n#> 0           1   height    178    cm\n#> 1           2   height    166    cm\n#> 2           1   weight     80    kg\n#> 3           1      age     40  year\n#> 4           2      age     30  year",
    "comment": "**The idea first.** The same facts can be stored two ways:\n\n- **Long:** one row per *measurement*. Patient 1's height is a row, patient 1's weight is another row. Good for **storing**: like a log, you write each number down the moment you have it, and a new kind of measurement is just a new row.\n- **Wide:** one row per *patient*, one column per kind of measurement. Good for **analysis**: you can subtract or correlate two columns, or fit a regression.\n\nWrangling is mostly translating between the two. Turning long into wide or wide into long is called **pivoting**.\n\n**How this table is built:** `pd.DataFrame([...])` with a **list of dicts**. Each dict is one row and its keys become the column names. Patient 2 has no weight row: in long data a missing value is just a row that isn't there.\n\n**R version:** `tibble(patient_id = c(1, 2, 1, 1, 2), variable = c(\"height\", ...), ...)`; long vs. wide is the same idea as `pivot_wider()` / `pivot_longer()` from Lec 12.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-21-label",
    "label": "Make a column name for each measurement: row-wise .apply(lambda x: ..., axis=1)",
    "question": "",
    "code": "long_df['var_w_units'] = long_df.apply(lambda x: x['variable'] +\n                                         '_' + x['units'], axis=1)\nlong_df\n#>    patient_id variable  value units var_w_units\n#> 0           1   height    178    cm   height_cm\n#> 1           2   height    166    cm   height_cm\n#> 2           1   weight     80    kg   weight_kg\n#> 3           1      age     40  year    age_year\n#> 4           2      age     30  year    age_year\n# same result without apply: + on two text columns works element by element\nlong_df['variable'] + '_' + long_df['units']\n#> 0    height_cm\n#> 1    height_cm\n#> 2    weight_kg\n#> 3     age_year\n#> 4     age_year\n#> dtype: str",
    "comment": "**Why:** after pivoting, each `variable` becomes a column. Gluing the units on (`height_cm`) keeps them in the column name, and if the same variable were ever recorded in two units (`height_cm` and `height_in`) they'd become **two different columns** instead of being mixed together. That's the \"detect issues with different units\" point on the slide.\n\n**Reading the line:**\n- `long_df.apply(f, axis=1)` runs `f` **once per row**; `x` is that row (a Series), so `x['variable']` is one string.\n- `lambda x: ...` is a one-line function with no name (Py 18). `+` on two strings pastes them: `'height' + '_' + 'cm'` → `'height_cm'`.\n- `axis=1` means \"go across, one row at a time\". Without it, `apply` hands you one **column** at a time and `x['variable']` fails with a KeyError.\n\n**The faster way (second line):** `+` on two text columns pastes them row by row in one step, no loop. Same output; use either one.\n\n**R version:** `mutate(var_w_units = paste(variable, units, sep = \"_\"))`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-21-pivot",
    "label": "Long → wide: pd.pivot(df, index=, columns=, values=) and .reset_index()",
    "question": "",
    "code": "wide_df = pd.pivot(long_df, index='patient_id',\n  columns='var_w_units', values='value').reset_index()\nprint(wide_df)\n#> var_w_units  patient_id  age_year  height_cm  weight_kg\n#> 0                     1      40.0      178.0       80.0\n#> 1                     2      30.0      166.0        NaN\n# without .reset_index(): patient_id is the row labels, not a column\npd.pivot(long_df, index='patient_id', columns='var_w_units', values='value')\n#> var_w_units  age_year  height_cm  weight_kg\n#> patient_id\n#> 1                40.0      178.0       80.0\n#> 2                30.0      166.0        NaN\nwide_df.dtypes\n#> var_w_units\n#> patient_id      int64\n#> age_year      float64\n#> height_cm     float64\n#> weight_kg     float64\n#> dtype: object",
    "comment": "**The three arguments answer three questions:**\n\n| argument | question | here |\n|---|---|---|\n| `index=` | what is **one row** of the result? | one patient |\n| `columns=` | which column's **values become new column names**? | each `var_w_units` |\n| `values=` | what goes **in the cells**? | the measurement |\n\n**Things in the output that look odd but are correct:**\n- **Patient 2's weight is `NaN`**: there was no row for it. Leave it missing; don't fill it with 0.\n- **The numbers became floats** (`40.0`): a column with a `NaN` in it can't stay `int64`, and pandas makes all the measurement columns float.\n- **`var_w_units` printed above `patient_id`** is the *name of the column labels*, left over from `columns=`. It isn't a row or a column of data.\n- **`.reset_index()`** moves `patient_id` out of the row labels and back into an ordinary column (compare the second output). Do it whenever you want to merge, filter or plot by that column afterwards.\n\n`pd.pivot(long_df, ...)` and `long_df.pivot(...)` are the same function written two ways.\n\n**R version:** `pivot_wider(long_df, id_cols = patient_id, names_from = var_w_units, values_from = value)`. **In Rec 12:** *4 · Long → wide with .pivot()*.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-21-dup",
    "label": "pivot()'s ValueError: two rows for the same cell (find them, then decide)",
    "question": "",
    "code": "# a second height for patient 1 sneaks in (a re-measurement)\ndup = pd.concat([long_df, long_df.iloc[[0]].assign(value=180)])\npd.pivot(dup, index='patient_id', columns='var_w_units', values='value')\n#> ValueError: Index contains duplicate entries, cannot reshape\n# see every copy of the repeated (row, column) pair\ndup[dup.duplicated(['patient_id', 'var_w_units'], keep=False)]\n#>    patient_id variable  value units var_w_units\n#> 0           1   height    178    cm   height_cm\n#> 0           1   height    180    cm   height_cm",
    "comment": "**Slide 7:** *\"If the same row/column has multiple values associated with it, a ValueError will be raised.\"* Here patient 1 has two heights (178 and 180), so `pivot` doesn't know which one goes in the cell and stops with `Index contains duplicate entries, cannot reshape`.\n\n**What to do (his \"domain + data creation process\" point):** first **look** at the duplicates with `.duplicated([...], keep=False)` (`keep=False` marks *every* copy, not just the second). Then decide with what you know about the data: keep the latest measurement, keep the first, or average them. Code can't make that call for you.\n\n**Trap:** `pivot_table` does **not** raise this error. It quietly averages, so patient 1's height would come out as 179, a number nobody measured. Use `pivot_table` only after you've decided that averaging (or `aggfunc=\"max\"`, `\"first\"`…) is the right rule.\n\n**In Rec 12:** *6 · Retakes: duplicated(keep=False)…* is the same problem with quiz retakes.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-21-melt",
    "label": "Wide → long: pd.melt(df, id_vars=, value_vars=)",
    "question": "",
    "code": "id_vars = ['patient_id']\nnon_id_cols = [col for col in wide_df.columns if col not in id_vars]\nnon_id_cols\n#> ['age_year', 'height_cm', 'weight_kg']\nlong_df2 = pd.melt(wide_df, id_vars=id_vars, value_vars=non_id_cols)\nlong_df2\n#>    patient_id var_w_units  value\n#> 0           1    age_year   40.0\n#> 1           2    age_year   30.0\n#> 2           1   height_cm  178.0\n#> 3           2   height_cm  166.0\n#> 4           1   weight_kg   80.0\n#> 5           2   weight_kg    NaN",
    "comment": "**Why go back to long?** Some tools want one measurement per row (\"tidy data\": plotnine, seaborn with `hue=`), and to get a *different* wide layout it's often easiest to melt first and pivot again.\n\n**Melting:** every value column is \"melted\" into **two** columns: one with the old **column name**, one with the **value**.\n\n- `id_vars=` stay as they are and are **copied onto every row**: what identifies the record (the patient).\n- `value_vars=` are the columns that get melted.\n- `non_id_cols = [col for col in ... if col not in id_vars]` is a **list comprehension** (a for loop written inside `[ ]`): \"every column name except the id ones\" → `['age_year', 'height_cm', 'weight_kg']`.\n\n**Rows:** 2 patients × 3 melted columns = **6 rows**, including patient 2's missing weight as a `NaN` row. The original long data had only 5. Add `.dropna()` if you want the 5 real measurements back.\n\n**Why is the column called `var_w_units`?** `melt` names it after the **name of the column labels**, which `pivot` left behind. On a wide table you made yourself it would be called `variable`. Don't rely on that: write `var_name=\"var_w_units\", value_name=\"value\"` and you'll know exactly what you get.\n\n**R version:** `pivot_longer(wide_df, cols = -patient_id, names_to = \"var_w_units\", values_to = \"value\")`. **In Rec 12:** *4 · Wide → long with .melt()*.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-21-split",
    "label": "Split the label back apart: .apply(lambda x: x.split('_')[0]) and .str.split",
    "question": "",
    "code": "long_df2['variable'] = long_df2.var_w_units.apply(lambda x: x.split('_')[0])\nlong_df2['units'] = long_df2.var_w_units.apply(lambda x: x.split('_')[1])\nlong_df2.drop(columns='var_w_units', inplace=True)\nlong_df2\n#>    patient_id  value variable units\n#> 0           1   40.0      age  year\n#> 1           2   30.0      age  year\n#> 2           1  178.0   height    cm\n#> 3           2  166.0   height    cm\n#> 4           1   80.0   weight    kg\n#> 5           2    NaN   weight    kg\nlong_df2.dropna()                  # the 5 real measurements\n#>    patient_id  value variable units\n#> 0           1   40.0      age  year\n#> 1           2   30.0      age  year\n#> 2           1  178.0   height    cm\n#> 3           2  166.0   height    cm\n#> 4           1   80.0   weight    kg\n# the vectorized way, and why to split from the RIGHT\ns = pd.Series(['height_cm', 'blood_pressure_mmHg'])\ns.str.split('_').str[0]\n#> 0    height\n#> 1     blood\n#> dtype: object\ns.str.rsplit('_', n=1).str[0]\n#> 0            height\n#> 1    blood_pressure\n#> dtype: object",
    "comment": "**Reading the first line:** `long_df2.var_w_units` is the column; `.apply(f)` on a **Series** runs `f` on each value (no `axis` needed). `'height_cm'.split('_')` → `['height', 'cm']`, so `[0]` is the variable and `[1]` the units.\n\n**`drop(columns=..., inplace=True)`** changes `long_df2` itself and returns `None`. The more common style is `long_df2 = long_df2.drop(columns='var_w_units')`. Don't mix them: `long_df2 = long_df2.drop(..., inplace=True)` sets `long_df2` to `None`.\n\n**The `.str` way:** `s.str.split('_').str[0]` does the same split for the whole column at once.\n\n**Trap:** `split('_')` cuts at **every** underscore. A name like `blood_pressure_mmHg` gives `'blood'`. `.str.rsplit('_', n=1)` cuts once, at the **last** underscore, so the units come off cleanly. When you pick the separator, pick one that can't appear in the names.\n\n**R version:** `separate(var_w_units, into = c(\"variable\", \"units\"), sep = \"_\")`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-21-sac",
    "label": "Split-apply-combine: what .groupby() actually does",
    "question": "",
    "code": "key = ['A', 'B', 'C', 'A', 'B', 'C', 'A', 'B', 'C']\ndata = [0, 5, 10, 5, 10, 15, 10, 15, 20]\nd = pd.DataFrame({'key': key, 'data': data})\nd.groupby('key')['data'].sum()\n#> key\n#> A    15\n#> B    30\n#> C    45\n#> Name: data, dtype: int64\n# the three steps written out by hand\n{k: sum(v for kk, v in zip(key, data) if kk == k) for k in ['A', 'B', 'C']}\n#> {'A': 15, 'B': 30, 'C': 45}",
    "comment": "[![Split-apply-combine (slide 10)](files/plots/lec21-sac.png)](files/plots/lec21-sac.png)\n\nSlide 10's picture, as code:\n\n1. **Split** the rows into one pile per key: A gets 0, 5, 10; B gets 5, 10, 15; C gets 10, 15, 20.\n2. **Apply** a function to each pile separately: here `sum`.\n3. **Combine** the results into one table with the key as the row label: A 15, B 30, C 45.\n\nEvery grouped operation in this lecture is this picture with a different \"apply\" step: `.mean()`, `.count()`, your own function `top`, or `pivot_table`. The dict at the bottom does the three steps by hand so you can see nothing magic happens.\n\n**R version:** `tapply(data, key, sum)` or `d |> group_by(key) |> summarise(total = sum(data))`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-21-pt1",
    "label": "pivot_table(index=[...], values=[...]): a mean for every group (Table 10.2)",
    "question": "",
    "code": "tips = pd.read_csv(\"https://tinyurl.com/5206tips\")\ntips['tip_pct'] = tips.tip / (tips.total_bill - tips.tip)\ntips.pivot_table(index=[\"day\", \"smoker\"],\n                 values=[\"size\", \"tip\", \"tip_pct\", \"total_bill\"])\n#>                  size       tip   tip_pct  total_bill\n#> day  smoker\n#> Fri  No      2.250000  2.812500  0.179740   18.420000\n#>      Yes     2.066667  2.714000  0.216293   16.813333\n#> Sat  No      2.555556  3.102889  0.190412   19.661778\n#>      Yes     2.476190  2.875476  0.179833   21.276667\n#> Sun  No      2.929825  3.167895  0.193617   20.506667\n#>      Yes     2.578947  3.516842  0.322021   24.120000\n#> Thur No      2.488889  2.673778  0.193424   17.113111\n#>      Yes     2.352941  3.030000  0.198508   19.190588\n# the same table with groupby\ntips.groupby([\"day\", \"smoker\"])[[\"size\", \"tip\", \"tip_pct\", \"total_bill\"]].mean()\n#>                  size       tip   tip_pct  total_bill\n#> day  smoker\n#> Fri  No      2.250000  2.812500  0.179740   18.420000\n#>      Yes     2.066667  2.714000  0.216293   16.813333\n#> Sat  No      2.555556  3.102889  0.190412   19.661778\n#>      Yes     2.476190  2.875476  0.179833   21.276667\n#> Sun  No      2.929825  3.167895  0.193617   20.506667\n#>      Yes     2.578947  3.516842  0.322021   24.120000\n#> Thur No      2.488889  2.673778  0.193424   17.113111\n#>      Yes     2.352941  3.030000  0.198508   19.190588",
    "comment": "**`pivot_table` = grouping + reshaping in one call.** With only `index=`, it's exactly a `groupby(...).mean()` (second output, same numbers).\n\n- `index=[\"day\", \"smoker\"]` → one row per **combination** (Fri-No, Fri-Yes, …): a two-level row index.\n- `values=[...]` → which columns to summarize.\n- **No `aggfunc=`, so it takes the mean.** That's the default; write `aggfunc=\"sum\"`, `\"count\"`, `\"max\"`… for anything else.\n\n**Write `values=`.** In pandas 3, if you leave it out, pandas tries to average the text columns too and stops with `TypeError: dtype 'str' does not support operation 'mean'`.\n\n**His `tip_pct` is not the textbook's.** He divides by `total_bill - tip`; *Python for Data Analysis* uses `tip / total_bill`. They answer different questions: his is the tip as a share of the bill minus the tip, the book's is the tip as a share of the whole bill. With the book's formula Fri-No is 0.1517, not 0.1797. On a homework or exam, **use the formula the question gives**; if it just says \"tip percentage,\" say which one you used.\n\n**R version:** `tips |> group_by(day, smoker) |> summarise(across(c(size, tip, tip_pct, total_bill), mean))`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-21-pt2",
    "label": "pivot_table(columns=...): one group in the rows, another across the top",
    "question": "",
    "code": "tips.pivot_table(index=[\"time\", \"day\"], columns=\"smoker\",\n                 values=[\"tip_pct\", \"size\"])\n#>                  size             tip_pct\n#> smoker             No       Yes        No       Yes\n#> time   day\n#> Dinner Fri   2.000000  2.222222  0.162612  0.202545\n#>        Sat   2.555556  2.476190  0.190412  0.179833\n#>        Sun   2.929825  2.578947  0.193617  0.322021\n#>        Thur  2.000000       NaN  0.190114       NaN\n#> Lunch  Fri   3.000000  1.833333  0.231125  0.236915\n#>        Thur  2.500000  2.352941  0.193499  0.198508\n# why Dinner-Thur-Yes is NaN: there are no such rows\npd.crosstab([tips.time, tips.day], tips.smoker)\n#> smoker       No  Yes\n#> time   day\n#> Dinner Fri    3    9\n#>        Sat   45   42\n#>        Sun   57   19\n#>        Thur   1    0\n#> Lunch  Fri    1    6\n#>        Thur  44   17",
    "comment": "**Adding `columns=\"smoker\"`** moves smoker from the rows to the top: each value column (`size`, `tip_pct`) splits into a `No` and a `Yes` column. The column labels now have two levels (value, smoker), so if you save the table as `pt`, pull one column out with `pt[(\"tip_pct\", \"Yes\")]`.\n\n**The `NaN`s are real:** there was exactly one Thursday dinner and its party didn't smoke, so there's nothing to average for Dinner-Thur-Yes. And there are **no** Saturday or Sunday lunches at all, so those rows don't appear. `pd.crosstab(rows, cols)` counts the rows in each combination; check it whenever a pivot table has holes.\n\n**Read it carefully:** Sunday smokers' `tip_pct` (0.32) is pulled up by **one** table that tipped $5.15 on a $7.25 bill (see *groupby().apply(top)* below). A mean of 19 rows can move a lot because of one row.\n\n**R version:** `group_by(time, day, smoker) |> summarise(...) |> pivot_wider(names_from = smoker, values_from = c(tip_pct, size))`; counts: `table()`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-21-pt3",
    "label": "Beyond the slides · pivot_table options from Table 10.2: aggfunc, margins, fill_value",
    "question": "",
    "code": "# counts instead of means, with row and column totals\ntips.pivot_table(index=[\"time\", \"smoker\"], columns=\"day\",\n                 values=\"tip_pct\", aggfunc=\"count\", margins=True)\n#> day             Fri   Sat   Sun  Thur  All\n#> time   smoker\n#> Dinner No       3.0  45.0  57.0   1.0  106\n#>        Yes      9.0  42.0  19.0   NaN   70\n#> Lunch  No       1.0   NaN   NaN  44.0   45\n#>        Yes      6.0   NaN   NaN  17.0   23\n#> All            19.0  87.0  76.0  62.0  244\n# mean with an \"All\" row and column\ntips.pivot_table(index=\"day\", columns=\"smoker\", values=\"tip_pct\",\n                 margins=True).round(3)\n#> smoker     No    Yes    All\n#> day\n#> Fri     0.180  0.216  0.209\n#> Sat     0.190  0.180  0.185\n#> Sun     0.194  0.322  0.226\n#> Thur    0.193  0.199  0.195\n#> All     0.192  0.218  0.202\n# crosstab: the quick way to count two categories\npd.crosstab(tips.day, tips.smoker, margins=True)\n#> smoker   No  Yes  All\n#> day\n#> Fri       4   15   19\n#> Sat      45   42   87\n#> Sun      57   19   76\n#> Thur     45   17   62\n#> All     151   93  244",
    "comment": "The slide title points to **Table 10.2** in the textbook: the full list of `pivot_table` options. The ones you'll actually use:\n\n| option | what it does |\n|---|---|\n| `values` | column(s) to summarize |\n| `index` | group(s) for the rows |\n| `columns` | group(s) across the top |\n| `aggfunc` | the summary; **default `\"mean\"`**. `\"count\"`, `\"sum\"`, `\"max\"`, `len`, or a list `[\"mean\", \"count\"]` |\n| `fill_value` | what to put in empty cells (`0` makes sense for counts, **not** for means) |\n| `margins=True` | adds an **All** row and column |\n| `dropna` | drops columns whose entries are all NaN (default True) |\n| `observed` | with categorical groups, show only combinations that occur |\n\n**`margins=True` with a mean:** the `All` cell is the mean of **all the rows** in that row or column, not the average of the group means. Fri's `All` (0.209) is the mean of Fri's 19 tables. The average of the two cells would be (0.180 + 0.216) / 2 = 0.198; the `All` is higher because 15 of the 19 Friday tables are smokers.\n\n**`aggfunc=\"count\"`** counts non-missing values; empty cells show `NaN` (no Saturday lunches), and `fill_value=0` would make them 0.\n\n**R version:** `table(tips$day, tips$smoker)` + `addmargins()`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-21-group",
    "label": "Grouping a column by other columns: df.data1.groupby(df.key1), NaN keys, .unstack()",
    "question": "",
    "code": "np.random.seed(2102)     # his slide has no seed, so your numbers will differ from his\ndf = pd.DataFrame({\"key1\"  : [\"a\", \"a\", None, \"b\", \"b\", \"a\", None],\n                   \"key2\"  : pd.Series([1, 2, 1, 2, 1, None, 1],\n                                        dtype=\"Int64\"),\n                   \"data1\" : np.random.standard_normal(7),\n                   \"data2\" : np.random.standard_normal(7)})\ndf\n#>   key1  key2     data1     data2\n#> 0    a     1  1.219248 -0.530005\n#> 1    a     2 -1.427709  0.102853\n#> 2  NaN     1  1.518825  0.201060\n#> 3    b     2  0.857764 -0.598522\n#> 4    b     1  0.508093  0.002868\n#> 5    a  <NA>  0.321680 -0.952692\n#> 6  NaN     1  0.969575  0.227541\ndf.data1.groupby(df.key1).mean()\n#> key1\n#> a    0.037740\n#> b    0.682929\n#> Name: data1, dtype: float64\ndf.data1.groupby([df.key1, df.key2]).mean()\n#> key1  key2\n#> a     1       1.219248\n#>       2      -1.427709\n#> b     1       0.508093\n#>       2       0.857764\n#> Name: data1, dtype: float64\ndf.data1.groupby([df.key1, df.key2]).mean().unstack()\n#> key2         1         2\n#> key1\n#> a     1.219248 -1.427709\n#> b     0.508093  0.857764\ndf.groupby(\"key1\", dropna=False)[\"data1\"].mean()     # keep the missing-key group\n#> key1\n#> a      0.037740\n#> b      0.682929\n#> NaN    1.244200\n#> Name: data1, dtype: float64",
    "comment": "**Reading `df.data1.groupby(df.key1).mean()`:** take the column `data1`, split it by the values of `key1`, take the mean of each piece. The more common spelling is `df.groupby(\"key1\")[\"data1\"].mean()` (same result).\n\n**Missing keys are dropped.** Rows 2 and 6 have no `key1` (`None` → NaN), so they're in **no group**: the output has only `a` and `b`. With two keys, row 5 is dropped too, because its `key2` is `<NA>`. To keep them as their own group: `dropna=False` (last output).\n\n**Two keys → two-level index**, one row per (key1, key2) pair that exists. **`.unstack()`** moves the inner level (`key2`) up to the columns, so it reads as a 2 × 2 table. That's the same table `df.pivot_table(index=\"key1\", columns=\"key2\", values=\"data1\")` would give: `pivot_table` is groupby + unstack.\n\n**`dtype=\"Int64\"`** (capital I) is pandas' integer type that can hold a missing value, shown as `<NA>`. Plain `int64` can't, so `[1, 2, None]` would turn into floats.\n\n**R version:** `tapply(df$data1, list(df$key1, df$key2), mean)` gives the unstacked table directly. R's `group_by` keeps NA as a group by default; pandas drops it.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-21-count",
    "label": "tips.groupby('smoker'): a grouped object, .count() vs .size()",
    "question": "",
    "code": "tips_grp = tips.groupby('smoker')\ntips_grp\n#> <pandas.api.typing.DataFrameGroupBy object at 0x7f1b2cf72780>\ntips_grp.count()\n#>         total_bill  tip  day  time  size  tip_pct\n#> smoker\n#> No             151  151  151   151   151      151\n#> Yes             93   93   93    93    93       93\ntips_grp.size()\n#> smoker\n#> No     151\n#> Yes     93\n#> dtype: int64",
    "comment": "**`tips.groupby('smoker')` alone computes nothing.** It's a recipe (\"split by smoker\") waiting for the apply step, which is why printing it just shows `<pandas...DataFrameGroupBy object at 0x...>`. You can store it and reuse it.\n\n**`.count()`** gives the number of **non-missing** values in **every** column, per group: 151 non-smoker tables, 93 smoker tables. Every column says the same because tips has no missing values.\n\n**`.size()`** gives the number of **rows** per group, once. It's what you usually want for \"how many in each group.\" They only differ when a column has `NaN`s.\n\n**R version:** `table(tips$smoker)` or `count(tips, smoker)`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-21-apply",
    "label": "Your own function on every group: groupby('smoker').apply(top)",
    "question": "",
    "code": "def top(df, n=5, column=\"tip_pct\"):\n  return df.sort_values(column, ascending=False)[:n]\ntop(tips, n=3)                       # on the whole table: the 3 highest tip_pct\n#>      total_bill   tip smoker  day    time  size   tip_pct\n#> 172        7.25  5.15    Yes  Sun  Dinner     2  2.452381\n#> 178        9.60  4.00    Yes  Sun  Dinner     2  0.714286\n#> 67         3.07  1.00    Yes  Sat  Dinner     1  0.483092\ntips.groupby(\"smoker\").apply(top)    # the top 5 within EACH smoker group\n#>             total_bill   tip   day    time  size   tip_pct\n#> smoker\n#> No     232       11.61  3.39   Sat  Dinner     2  0.412409\n#>        149        7.51  2.00  Thur   Lunch     2  0.362976\n#>        51        10.29  2.60   Sun  Dinner     2  0.338101\n#>        185       20.69  5.00   Sun  Dinner     5  0.318674\n#>        88        24.71  5.85  Thur   Lunch     2  0.310180\n#> Yes    172        7.25  5.15   Sun  Dinner     2  2.452381\n#>        178        9.60  4.00   Sun  Dinner     2  0.714286\n#>        67         3.07  1.00   Sat  Dinner     1  0.483092\n#>        183       23.17  6.50   Sun  Dinner     4  0.389922\n#>        109       14.31  4.00   Sat  Dinner     2  0.387973",
    "comment": "**`top` is an ordinary function** (Py 20): sort the rows by `column`, biggest first, keep the first `n`. `[:n]` on a DataFrame slices **rows**. `n=5` and `column=\"tip_pct\"` are **defaults**, used when you don't pass them.\n\n**`.groupby(\"smoker\").apply(top)` is split-apply-combine with your own function:**\n1. split `tips` into the 151 non-smoker rows and the 93 smoker rows,\n2. run `top` on each piece (its own top 5),\n3. stack the two results, labeled by group.\n\nThe result has a **two-level row index**: the group (`No`/`Yes`) and the original row number.\n\n**pandas 3 difference:** the `smoker` **column** is gone from the output; it only appears in the index. Older pandas kept it and printed a DeprecationWarning, so your output may not match a screenshot made with older pandas. If you need it as a column: `.reset_index(level=0)`.\n\n**Look at row 172:** a $5.15 tip on a $7.25 bill, `tip_pct` 2.45. That one table is why Sunday smokers' average `tip_pct` in the pivot table is so high.\n\n**R version:** `tips |> group_by(smoker) |> slice_max(tip_pct, n = 5)`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-21-apply2",
    "label": "Passing arguments through .apply(top, n=1, column=...)",
    "question": "",
    "code": "# the single biggest bill for each smoker × day\ntips.groupby([\"smoker\", \"day\"]).apply(top, n=1, column=\"total_bill\")\n#>                  total_bill    tip    time  size   tip_pct\n#> smoker day\n#> No     Fri  94        22.75   3.25  Dinner     2  0.166667\n#>        Sat  212       48.33   9.00  Dinner     4  0.228833\n#>        Sun  156       48.17   5.00  Dinner     6  0.115821\n#>        Thur 142       41.19   5.00   Lunch     5  0.138160\n#> Yes    Fri  95        40.17   4.73  Dinner     4  0.133465\n#>        Sat  170       50.81  10.00  Dinner     3  0.245038\n#>        Sun  182       45.35   3.50  Dinner     3  0.083632\n#>        Thur 197       43.11   5.00   Lunch     4  0.131199\n# same rows without apply: sort once, then keep the first row of each group\ntips.sort_values(\"total_bill\", ascending=False).groupby([\"smoker\", \"day\"]).head(1).sort_values([\"smoker\", \"day\"])\n#>      total_bill    tip smoker   day    time  size   tip_pct\n#> 94        22.75   3.25     No   Fri  Dinner     2  0.166667\n#> 212       48.33   9.00     No   Sat  Dinner     4  0.228833\n#> 156       48.17   5.00     No   Sun  Dinner     6  0.115821\n#> 142       41.19   5.00     No  Thur   Lunch     5  0.138160\n#> 95        40.17   4.73    Yes   Fri  Dinner     4  0.133465\n#> 170       50.81  10.00    Yes   Sat  Dinner     3  0.245038\n#> 182       45.35   3.50    Yes   Sun  Dinner     3  0.083632\n#> 197       43.11   5.00    Yes  Thur   Lunch     4  0.131199",
    "comment": "**Extra arguments after the function** in `.apply(top, n=1, column=\"total_bill\")` are handed to `top` for **every** group. That's how you change `n` or the sort column without writing a new function.\n\n**The `.head(n)` alternative:** sort the whole table once, then `.groupby(...).head(n)` keeps the first `n` rows **of each group** in that order. Same rows, and it keeps the `smoker` and `day` columns. Use whichever is clearer; `apply` is the general tool when the per-group step is more than sorting.\n\n**Not the same thing:** `tips.groupby(\"day\")[\"total_bill\"].max()` gives only the biggest **number** per day; `top` returns the whole **row** (the tip, the time, the size…).\n\n**R version:** `group_by(smoker, day) |> slice_max(total_bill, n = 1)`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-21-ml-read",
    "label": "MovieLens: pd.read_table(url, sep='::', header=None, names=..., engine='python')",
    "question": "",
    "code": "unames = [\"user_id\", \"gender\", \"age\", \"occupation\", \"zip\"]\nusers = pd.read_table(\"https://tinyurl.com/5206users\", sep=\"::\",\n                      header=None, names=unames, engine=\"python\")\nrnames = [\"user_id\", \"movie_id\", \"rating\", \"timestamp\"]\nratings = pd.read_table(\"https://tinyurl.com/5206ratings\", sep=\"::\",\n                        header=None, names=rnames, engine=\"python\")\nmnames = [\"movie_id\", \"title\", \"genres\"]\nmovies = pd.read_table(\"https://tinyurl.com/5206movies\", sep=\"::\",\n                       header=None, names=mnames, engine=\"python\")\nusers.shape, ratings.shape, movies.shape\n#> ((6040, 5), (1000209, 4), (3883, 3))\nusers.head(3)\n#>    user_id gender  age  occupation    zip\n#> 0        1      F    1          10  48067\n#> 1        2      M   56          16  70072\n#> 2        3      M   25          15  55117\nratings.head(3)\n#>    user_id  movie_id  rating  timestamp\n#> 0        1      1193       5  978300760\n#> 1        1       661       3  978302109\n#> 2        1       914       3  978301968\nmovies.head(3)\n#>    movie_id                    title                        genres\n#> 0         1         Toy Story (1995)   Animation|Children's|Comedy\n#> 1         2           Jumanji (1995)  Adventure|Children's|Fantasy\n#> 2         3  Grumpier Old Men (1995)                Comedy|Romance",
    "comment": "**MovieLens 1M:** about a million ratings (1 to 5 stars) of 3,883 movies by 6,040 users, stored as **three tables** linked by ID numbers. That's how real data usually arrives (the \"storage format\").\n\n**Each argument of `read_table`:**\n- `sep=\"::\"`: the files separate fields with **two colons**, e.g. `1::F::1::10::48067`.\n- `engine=\"python\"`: the fast default reader only handles a one-character separator; a two-character one needs the slower Python engine (without it pandas switches anyway and warns you).\n- `header=None`: the first line is **data**, not column names. Leave it out and the first user becomes the column names and you lose a row.\n- `names=`: supply the column names yourself.\n\n`pd.read_table` is `pd.read_csv` with a tab as the default separator; with `sep=` given they're the same function.\n\n**Codes, not words:** `age` is an age **group** (1 = under 18, 18 = 18–24, 25 = 25–34, …, 56 = 56+) and `occupation` is a number code, both defined in the dataset's README.\n\n**R version:** `read.table(url, sep = ...)` only takes one-character separators; `readr::read_delim(url, delim = \"::\", col_names = unames)` handles this.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-21-ml-merge",
    "label": "Join the three tables: ratings.merge(movies, on=...).merge(users, on=...)",
    "question": "",
    "code": "data = ratings.merge(movies, on='movie_id').merge(users, on='user_id')\ndata.shape\n#> (1000209, 10)\ndata.columns.tolist()\n#> ['user_id', 'movie_id', 'rating', 'timestamp', 'title', 'genres', 'gender', 'age', 'occupation', 'zip']\ndata.iloc[0]\n#> user_id                                            1\n#> movie_id                                        1193\n#> rating                                             5\n#> timestamp                                  978300760\n#> title         One Flew Over the Cuckoo's Nest (1975)\n#> genres                                         Drama\n#> gender                                             F\n#> age                                                1\n#> occupation                                        10\n#> zip                                            48067\n#> Name: 0, dtype: object\n# audit the join (Rec 12): every rating found its movie, one movie per rating\nchk = ratings.merge(movies, on='movie_id', how='left',\n                    validate='many_to_one', indicator=True)\nchk['_merge'].value_counts()\n#> _merge\n#> both          1000209\n#> left_only           0\n#> right_only          0\n#> Name: count, dtype: int64\nlen(movies), ratings.movie_id.nunique()\n#> (3883, 3706)",
    "comment": "**This is the \"joins\" in the lecture title.** `merge` matches rows on a shared key column:\n\n1. `ratings.merge(movies, on='movie_id')`: each rating gets its movie's title and genres.\n2. `.merge(users, on='user_id')`: then each rating gets the rater's gender, age, occupation and zip.\n\n**Result:** still **1,000,209 rows**, one per rating, now with **10 columns**. Row 0: user 1 (a woman, age group \"under 18\") gave *One Flew Over the Cuckoo's Nest* 5 stars. Now one table answers questions that need all three, like \"do women and men rate *Dirty Dancing* differently?\" (next card).\n\n**The default is an inner join** (`how='inner'`): rows with no match on the other side are dropped. Check that nothing was lost: the row count stayed 1,000,209, and the audit shows every rating is `both`. `validate='many_to_one'` stops with an error if a `movie_id` appeared twice in `movies`, which would duplicate ratings. 3,883 movies but only 3,706 were rated: the inner join drops the 177 never-rated movies, which is fine here because each row is a rating.\n\n**R version:** `ratings |> inner_join(movies, by = \"movie_id\") |> inner_join(users, by = \"user_id\")`. **In Rec 12:** *3 · Audit a join* and *3 · The four join types*.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-21-ml-gender",
    "label": "Beyond the slides · MovieLens: mean rating by gender, movies with 250+ ratings",
    "question": "",
    "code": "mean_ratings = data.pivot_table(index=\"title\", columns=\"gender\",\n                                values=\"rating\", aggfunc=\"mean\")\nratings_by_title = data.groupby(\"title\").size()\nactive_titles = ratings_by_title.index[ratings_by_title >= 250]\nlen(active_titles)\n#> 1216\nmean_ratings = mean_ratings.loc[active_titles]\nmean_ratings.sort_values(\"F\", ascending=False).head(5)\n#> gender                                                     F         M\n#> title\n#> Close Shave, A (1995)                               4.644444  4.473795\n#> Wrong Trousers, The (1993)                          4.588235  4.478261\n#> Sunset Blvd. (a.k.a. Sunset Boulevard) (1950)       4.572650  4.464589\n#> Wallace & Gromit: The Best of Aardman Animation...  4.563107  4.385075\n#> Schindler's List (1993)                             4.562602  4.491415\nmean_ratings[\"diff\"] = mean_ratings[\"M\"] - mean_ratings[\"F\"]\nmean_ratings.sort_values(\"diff\").head(5)            # women liked more\n#> gender                            F         M      diff\n#> title\n#> Dirty Dancing (1987)       3.790378  2.959596 -0.830782\n#> Jumpin' Jack Flash (1986)  3.254717  2.578358 -0.676359\n#> Grease (1978)              3.975265  3.367041 -0.608224\n#> Little Women (1994)        3.870588  3.321739 -0.548849\n#> Steel Magnolias (1989)     3.901734  3.365957 -0.535777\nmean_ratings.sort_values(\"diff\", ascending=False).head(5)   # men liked more\n#> gender                                         F         M      diff\n#> title\n#> Good, The Bad and The Ugly, The (1966)  3.494949  4.221300  0.726351\n#> Kentucky Fried Movie, The (1977)        2.878788  3.555147  0.676359\n#> Dumb & Dumber (1994)                    2.697987  3.336595  0.638608\n#> Longest Day, The (1962)                 3.411765  4.031447  0.619682\n#> Cable Guy, The (1996)                   2.250000  2.863787  0.613787",
    "comment": "His slide stops after the merge. This is what the textbook (Chapter 13.2) does next, and it uses **every tool in the lecture**:\n\n1. **`pivot_table`**: one row per title, an `F` column and an `M` column, each cell the mean rating.\n2. **`groupby(\"title\").size()`**: number of ratings per movie.\n3. **Keep movies with at least 250 ratings** (1,216 of them): a movie rated 5 by two people shouldn't top the list. `ratings_by_title >= 250` is a True/False Series; indexing `.index` with it keeps the titles where it's True.\n4. **`.loc[active_titles]`**: keep only those rows of the pivot table.\n5. **`diff = M − F`** and sort: negative = women rated it higher (*Dirty Dancing*, 3.79 vs 2.96), positive = men did (*The Good, the Bad and the Ugly*).\n\n**R version:** `data |> group_by(title, gender) |> summarise(m = mean(rating)) |> pivot_wider(names_from = gender, values_from = m)`, then `filter()` with the counts.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-21-prac1",
    "label": "Practice 1 · long → wide → long (weather readings)",
    "question": "`readings` has one row per station, day and measure. (a) Make a wide table with one row per station-day and one column per measure, with `station` and `day` as ordinary columns. (b) Melt it back to long and keep only the rows that have a value. How many rows does each step have?",
    "code": "readings = pd.DataFrame({\n    \"station\": [\"N\", \"N\", \"S\", \"S\", \"S\", \"N\"],\n    \"day\":     [1, 1, 1, 1, 2, 2],\n    \"measure\": [\"temp\", \"rain\", \"temp\", \"rain\", \"temp\", \"temp\"],\n    \"value\":   [61, 0.2, 70, 0.0, 72, 59]})\nwide = readings.pivot(index=[\"station\", \"day\"], columns=\"measure\",\n                      values=\"value\").reset_index()\nwide\n#> measure station  day  rain  temp\n#> 0             N    1   0.2  61.0\n#> 1             N    2   NaN  59.0\n#> 2             S    1   0.0  70.0\n#> 3             S    2   NaN  72.0\nback = wide.melt(id_vars=[\"station\", \"day\"], value_vars=[\"rain\", \"temp\"],\n                 var_name=\"measure\", value_name=\"value\").dropna()\nback\n#>   station  day measure  value\n#> 0       N    1    rain    0.2\n#> 2       S    1    rain    0.0\n#> 4       N    1    temp   61.0\n#> 5       N    2    temp   59.0\n#> 6       S    1    temp   70.0\n#> 7       S    2    temp   72.0\nlen(readings), len(wide), len(back)\n#> (6, 4, 6)",
    "comment": "**(a)** One row = a station-day, so `index=` gets **both** columns as a list. `columns=\"measure\"` turns `rain` and `temp` into columns. Day 2 has no rain readings, so those cells are `NaN`. `.reset_index()` brings `station` and `day` back as columns: **4 rows**.\n\n**(b)** `id_vars` are the two identifying columns; `var_name` / `value_name` name the new columns so you don't rely on what pandas picks. Melting gives 4 × 2 = 8 rows, **2 of them `NaN`**; `.dropna()` leaves the **6** real readings, the same as `readings` (in a different order).\n\nR: `pivot_wider(readings, names_from = measure, values_from = value)` and `pivot_longer(cols = c(rain, temp), values_drop_na = TRUE)`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-21-prac2",
    "label": "Practice 2 · pivot_table on tips: count and mean, time × day, with totals",
    "question": "Using `tips` (with his `tip_pct`): (a) how many tables were served at each time × day, with totals? (b) the mean `total_bill` for each time (rows) × smoker (columns), rounded to 2 decimals, with an All row and column. Which group has the highest mean bill?",
    "code": "tips = pd.read_csv(\"https://tinyurl.com/5206tips\")\ntips[\"tip_pct\"] = tips.tip / (tips.total_bill - tips.tip)\ntips.pivot_table(index=\"time\", columns=\"day\", values=\"total_bill\",\n                 aggfunc=\"count\", fill_value=0, margins=True)\n#> day     Fri  Sat  Sun  Thur  All\n#> time\n#> Dinner   12   87   76     1  176\n#> Lunch     7    0    0    61   68\n#> All      19   87   76    62  244\ntips.pivot_table(index=\"time\", columns=\"smoker\", values=\"total_bill\",\n                 aggfunc=\"mean\", margins=True).round(2)\n#> smoker     No    Yes    All\n#> time\n#> Dinner  20.10  21.86  20.80\n#> Lunch   17.05  17.40  17.17\n#> All     19.19  20.76  19.79",
    "comment": "**(a)** For a count, `values=` just needs a column with no missing values; `aggfunc=\"count\"` counts its rows in each cell. `fill_value=0` is right **here** because \"no Saturday lunches\" really is a count of 0. Weekend tables are all dinners and almost all Thursday tables are lunches. `pd.crosstab(tips.time, tips.day, margins=True)` gives the same table.\n\n**(b)** `aggfunc=\"mean\"` is the default, but writing it makes the code say what it does. **Dinner smokers** have the highest mean bill ($21.86). The `All` cells are means over all the rows in that row or column, not averages of the cells.\n\nR: `table(tips$time, tips$day)` + `addmargins()`; `tips |> group_by(time, smoker) |> summarise(mean(total_bill))`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-21-prac3",
    "label": "Practice 3 · top n per group with your own function",
    "question": "Write a function `biggest(df, n=2, column=\"total_bill\")` that returns the `n` rows with the largest `column`. Use it with `groupby(\"day\")` to get the 2 biggest bills each day, then get the single largest **tip** per time of day by passing arguments through `.apply`.",
    "code": "tips = pd.read_csv(\"https://tinyurl.com/5206tips\")\ndef biggest(df, n=2, column=\"total_bill\"):\n    return df.sort_values(column, ascending=False).head(n)\ntips.groupby(\"day\").apply(biggest)\n#>           total_bill    tip smoker    time  size\n#> day\n#> Fri  95        40.17   4.73    Yes  Dinner     4\n#>      90        28.97   3.00    Yes  Dinner     2\n#> Sat  170       50.81  10.00    Yes  Dinner     3\n#>      212       48.33   9.00     No  Dinner     4\n#> Sun  156       48.17   5.00     No  Dinner     6\n#>      182       45.35   3.50    Yes  Dinner     3\n#> Thur 197       43.11   5.00    Yes   Lunch     4\n#>      142       41.19   5.00     No   Lunch     5\ntips.groupby(\"time\").apply(biggest, n=1, column=\"tip\")\n#>             total_bill   tip smoker   day  size\n#> time\n#> Dinner 170       50.81  10.0    Yes   Sat     3\n#> Lunch  141       34.30   6.7     No  Thur     6",
    "comment": "Same pattern as his `top`: `sort_values(..., ascending=False)` then the first `n` rows (`.head(n)` and `[:n]` are the same thing). `.apply(biggest)` runs it on each day's rows and stacks the answers with the day as the outer index. Extra arguments after the function name go to `biggest` for every group.\n\nThe largest dinner tip is the $10 on Saturday's $50.81 bill (row 170); the largest lunch tip is $6.70 on Thursday.\n\nIn pandas 3 the grouping column (`day`, `time`) only appears in the index, not as a column.\n\nR: `tips |> group_by(day) |> slice_max(total_bill, n = 2)`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-21-prac4",
    "label": "Practice 4 · MovieLens: the best-rated popular movies, and ratings by age group",
    "question": "With the merged `data` table: (a) which 3 movies with at least 1,000 ratings have the highest mean rating? (b) Make a table of the number of ratings for each age group (rows) by gender (columns). Which age group rates the most?",
    "code": "unames = [\"user_id\", \"gender\", \"age\", \"occupation\", \"zip\"]\nusers = pd.read_table(\"https://tinyurl.com/5206users\", sep=\"::\",\n                      header=None, names=unames, engine=\"python\")\nrnames = [\"user_id\", \"movie_id\", \"rating\", \"timestamp\"]\nratings = pd.read_table(\"https://tinyurl.com/5206ratings\", sep=\"::\",\n                        header=None, names=rnames, engine=\"python\")\nmnames = [\"movie_id\", \"title\", \"genres\"]\nmovies = pd.read_table(\"https://tinyurl.com/5206movies\", sep=\"::\",\n                       header=None, names=mnames, engine=\"python\")\ndata = ratings.merge(movies, on='movie_id').merge(users, on='user_id')\nby_movie = data.groupby(\"title\")[\"rating\"].agg([\"mean\", \"size\"])\nby_movie[by_movie[\"size\"] >= 1000].sort_values(\"mean\", ascending=False).head(3)\n#>                                       mean  size\n#> title\n#> Shawshank Redemption, The (1994)  4.554558  2227\n#> Godfather, The (1972)             4.524966  2223\n#> Usual Suspects, The (1995)        4.517106  1783\ndata.pivot_table(index=\"age\", columns=\"gender\", values=\"rating\",\n                 aggfunc=\"count\", margins=True)\n#> gender       F       M      All\n#> age\n#> 1         8827   18384    27211\n#> 18       45427  138109   183536\n#> 25       91340  304216   395556\n#> 35       49473  149530   199003\n#> 45       24110   59523    83633\n#> 50       18064   54426    72490\n#> 56        9199   29581    38780\n#> All     246440  753769  1000209",
    "comment": "**(a)** `.agg([\"mean\", \"size\"])` gives both numbers per title in one table. Filter rows with a condition on `size`, then sort by `mean`. The top 3 are *The Shawshank Redemption*, *The Godfather* and *The Usual Suspects* (all about 4.5).\n\n**(b)** `pivot_table` with `aggfunc=\"count\"`. The **25–34** group (`age` code 25) gave the most ratings, 395,556 of the million; men gave about three times as many ratings as women in every age group.\n\nR: `data |> group_by(title) |> summarise(m = mean(rating), n = n()) |> filter(n >= 1000) |> slice_max(m, n = 3)`; `table(data$age, data$gender)`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-21-prac5",
    "label": "Practice 5 · predict the output (pivot vs. pivot_table, melt row counts, NaN keys)",
    "question": "Without running it: (a) what does the `pivot` line do? (b) what does the `pivot_table` line give for student 1, quiz q1? (c) how many rows does `m` have? (d) which groups appear in `g`?",
    "code": "sc = pd.DataFrame({\"student\": [1, 1, 1, 2],\n                   \"quiz\":    [\"q1\", \"q1\", \"q2\", \"q1\"],\n                   \"score\":   [70, 90, 80, 60]})\ntry:\n    sc.pivot(index=\"student\", columns=\"quiz\", values=\"score\")\nexcept ValueError as e:\n    print(\"ValueError:\", e)\n#> ValueError: Index contains duplicate entries, cannot reshape\npt = sc.pivot_table(index=\"student\", columns=\"quiz\", values=\"score\")\npt\n#> quiz       q1    q2\n#> student\n#> 1        80.0  80.0\n#> 2        60.0   NaN\nm = pt.reset_index().melt(id_vars=\"student\")\nlen(m)\n#> 4\ng = pd.DataFrame({\"k\": [\"x\", None, \"x\", \"y\"], \"v\": [1, 2, 3, 4]}).groupby(\"k\")[\"v\"].sum()\ng\n#> k\n#> x    4\n#> y    4\n#> Name: v, dtype: int64",
    "comment": "**(a)** Student 1 has **two** q1 rows, so `pivot` raises `ValueError: Index contains duplicate entries, cannot reshape`.\n\n**(b)** `pivot_table` doesn't complain: it **averages** them, (70 + 90) / 2 = **80**. Student 2 has no q2, so that cell is `NaN`.\n\n**(c)** 2 students × 2 quiz columns = **4** rows, `NaN` included (melt keeps missing cells).\n\n**(d)** Only **x** (1 + 3 = 4) and **y** (4). The row with a missing key is dropped unless you write `dropna=False`.",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "py-22": {
  "type": "py",
  "num": "22",
  "title": "JSON data: are movies getting worse? (string slicing), and nested NYT JSON to one row per author/article",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "json",
   "json.load",
   "json.loads",
   "with open",
   "encoding",
   "hierarchical data",
   "nested data",
   "dict",
   "list",
   "keys",
   "dict comprehension",
   "update",
   "copy",
   "extend",
   "append",
   "list of dicts",
   "pd.DataFrame",
   "json_normalize",
   "record_path",
   "unnest_longer",
   "fromJSON",
   "data loss",
   "string slicing",
   "str slice",
   "str.replace",
   "str.strip",
   "str.extract",
   "astype int",
   "str_sub",
   "MovieLens",
   "merge",
   "groupby",
   "reset_index",
   "plot.scatter",
   "selection bias",
   "nytimes",
   "final exam"
  ],
  "pdfs": [
   {
    "name": "Lecture22 slides - JSON Data.html",
    "size": 3538187,
    "type": "text/html"
   },
   {
    "name": "nytimes_metadata_example.json",
    "size": 5542,
    "type": "application/json"
   }
  ],
  "notes": "Professor Goodrich's slides **Lecture22.html** (\"JSON Data\"). Two parts: one more MovieLens question (are movies getting worse?) and turning **hierarchical JSON** into a table. Every output below came from running the code (Python 3.13, pandas 3.0).\n\n**⚠ Final exam (slide 2):** **Monday, December 21, 8:30 AM, in Uris 326, NOT Chandler.** Check that you can reach an outlet at the tables without blocking anyone; Uris room photos: https://registrar.columbia.edu/content/uris-classroom-information-and-photos\n\n**Data:** the MovieLens `tinyurl` links need internet (same files as Py 21). His `nytimes_metadata_example.json` is **on Canvas**; the JSON cards here run on a made-up stand-in with the same structure, [files/nytimes_metadata_example.json](files/nytimes_metadata_example.json), so the outputs show the method, not the real articles.\n\n**R → Python, everything in this lecture:**\n\n| Task | R | Python |\n|---|---|---|\n| last 6 characters | `str_sub(x, -6, -1)` | `x[-6:]`, `s.str[-6:]` |\n| remove characters | `str_remove_all(x, \"[()]\")` | `s.str.replace({'(': '', ')': ''})` (pandas 3) or `.str.strip('()')` |\n| text → number | `as.integer(x)` | `.astype(int)` |\n| mean by group, then plot | `group_by() \\|> summarise()` + `geom_point()` | `.groupby().mean().reset_index().plot.scatter()` |\n| read JSON | `jsonlite::read_json(f)` | `with open(f) as fh: json.load(fh)` |\n| dig into nested fields | `x$headline$main` | `x['headline']['main']` |\n| one row per list item | `unnest_longer()` | loop + `.copy()` + `.extend()`, or `pd.json_normalize(record_path=)` |\n| list of rows → table | `bind_rows(list)` | `pd.DataFrame(list_of_dicts)` |\n\n**Four things in the slides to watch** (each explained in its card):\n1. **Slide 3 (`.str.replace({...})`):** a dict of replacements only works in **pandas 3.0+**. In pandas 2.x it's a `TypeError`. Check `pd.__version__`; the card has versions that work everywhere.\n2. **Slide 3's plot** doesn't show movies getting worse: old movies that still get rated are the classics (selection bias), and early years rest on a few dozen ratings.\n3. **Slide 8 (`record.copy() # Important`):** without `.copy()` every author row is the same dict, so all rows show the last author. No error.\n4. **Slide 9 (`extend`, not `append`)** and **data loss:** an article whose `person` list is empty produces no rows at all.\n\n**Textbook:** *Python for Data Analysis*, [Chapter 6.1, JSON Data](https://wesmckinney.com/book/accessing-data.html) (`json.loads`, building a DataFrame from a list of dicts), [Chapter 13.2, MovieLens 1M](https://wesmckinney.com/book/data-analysis-examples.html), and [Chapter 7.4, String Manipulation](https://wesmckinney.com/book/data-cleaning.html) (`.str` methods). Also on JSON with lists inside: **HW 6** (USDA foods).",
  "takeaways": [
   "Final exam: Monday Dec 21, 8:30 AM, Uris 326 (not Chandler). Bring a charged laptop; check the outlets.",
   "Combine MovieLens: ratings.merge(movies, on='movie_id').merge(users, on='user_id'). Start from the table that has both keys; check the row count stays 1,000,209.",
   "x[-6:] = the last 6 characters of a string ('Toy Story (1995)' → '(1995)'). Slices stop BEFORE the end index: x[-5:-1] → '1995'. On a Series: s.str[-6:].",
   ".str.replace({'(': '', ')': ''}) needs pandas 3. Works everywhere: .str.replace('(', '').str.replace(')', ''), .str.strip('()'), .str.extract(r'\\((\\d{4})\\)$')[0]. Then .astype(int).",
   "data.rating.groupby(data.year).mean() = data.groupby('year').rating.mean(). .reset_index() turns the group labels into a column so plot.scatter(x=, y=) can use it.",
   "Old movies have higher mean ratings because only the classics still get watched and rated (selection/survivorship bias), and early years rest on very few ratings. It does not show movies got worse.",
   "JSON is hierarchical: lists and dicts inside each other. json.load(f) gives lists → list, { } → dict, null → None. Look with type(), len(), .keys() before coding.",
   "Decide what ONE row is first. For articles with several authors: one row per author/article, repeating the article info. Keep extra columns (section) for follow-up questions.",
   "Nested fields: one bracket per level: article['headline']['main'], article['byline']['person'] (a list of dicts).",
   "Build one record: {k: article[k] for k in keys} (dict comprehension), .update() to add keys, then one .copy() per author. Without .copy(), every row is the same dict (all the last author).",
   "value if value else '' replaces None/'' with '' (one-line if/else), so missing middle names stay text instead of NaN.",
   "Collect rows with records.extend(step_two(article)), not append (append adds a whole list as one item). Then pd.DataFrame(records): a list of dicts → one row per dict.",
   "Data loss: an article with an empty person list produces zero rows, silently. Compare data_set.web_url.nunique() with len(meta).",
   "Beyond the slides: pd.json_normalize(meta, record_path=['byline', 'person'], meta=[...]) makes the same table in one line (NaN instead of '')."
  ],
  "updatedAt": "2026-12-09T17:00:00Z",
  "chunks": [
   {
    "id": "py-22-ml-merge",
    "label": "MovieLens again: three tables → one with two .merge() calls",
    "question": "",
    "code": "import pandas as pd\nunames = [\"user_id\", \"gender\", \"age\", \"occupation\", \"zip\"]\nusers = pd.read_table(\"https://tinyurl.com/5206users\", sep=\"::\",\n                      header=None, names=unames, engine=\"python\")\nrnames = [\"user_id\", \"movie_id\", \"rating\", \"timestamp\"]\nratings = pd.read_table(\"https://tinyurl.com/5206ratings\", sep=\"::\",\n                        header=None, names=rnames, engine=\"python\")\nmnames = [\"movie_id\", \"title\", \"genres\"]\nmovies = pd.read_table(\"https://tinyurl.com/5206movies\", sep=\"::\",\n                       header=None, names=mnames, engine=\"python\")\nusers.shape, ratings.shape, movies.shape\n#> ((6040, 5), (1000209, 4), (3883, 3))\ndata = ratings.merge(movies, on='movie_id').merge(users, on='user_id')\ndata.shape\n#> (1000209, 10)\ndata.columns.tolist()\n#> ['user_id', 'movie_id', 'rating', 'timestamp', 'title', 'genres', 'gender', 'age', 'occupation', 'zip']",
    "comment": "**Slide 2 asks: \"How do we combine these three dataframes into one?\"** The answer is the last line of Py 21: chain two merges.\n\n1. `ratings.merge(movies, on='movie_id')`: each rating gets its movie's `title` and `genres`.\n2. `.merge(users, on='user_id')`: then each rating gets the rater's `gender`, `age`, `occupation`, `zip`.\n\n**Why it works:** each table shares one ID column with the next. `ratings` is the \"middle\" table: it has both `movie_id` and `user_id`, so it's the one you start from.\n\n**Check the result:** still 1,000,209 rows (one per rating, nothing lost, nothing duplicated) and 4 + 2 + 4 = 10 columns. The default is an **inner join**; Py 21 → *Join the three tables* shows how to audit it with `indicator=True` and `validate='many_to_one'`.\n\n**The reading arguments** (`sep=\"::\"`, `engine=\"python\"`, `header=None`, `names=`) are explained card by card in Py 21 → *MovieLens: pd.read_table*.\n\n**R version:** `ratings |> inner_join(movies, by = \"movie_id\") |> inner_join(users, by = \"user_id\")`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-22-year",
    "label": "Pull the year out of the title: .apply(lambda x: x[-6:])  (\"What does this do?\")",
    "question": "",
    "code": "data['year'] = data.title.apply(lambda x: x[-6:]) # What does this do?\ndata[['title', 'year']].head(3)\n#>                                     title    year\n#> 0  One Flew Over the Cuckoo's Nest (1975)  (1975)\n#> 1        James and the Giant Peach (1996)  (1996)\n#> 2                     My Fair Lady (1964)  (1964)\n'One Flew Over the Cuckoo\\'s Nest (1975)'[-6:]\n#> '(1975)'\ndata.year.dtype\n#> <StringDtype(storage='python', na_value=nan)>",
    "comment": "**The slide's question, answered.** Every MovieLens title ends with the release year in parentheses: `Toy Story (1995)`. `x[-6:]` is **string slicing** with a negative start:\n\n- `-6` means \"6 characters from the end\". The last 6 characters are `(`, `1`, `9`, `7`, `5`, `)`.\n- `[-6:]` = from there to the end. So `'... Nest (1975)'[-6:]` → `'(1975)'`.\n- `.apply(lambda x: ...)` runs that on **every title**, one string at a time (Py 21 → *Make a column name for each measurement*).\n\n**The result is still text** (a string dtype), parentheses included: you can't average or plot it as a number yet. That's the next line.\n\n**Is it safe?** Only because every title in this file ends in `(dddd)`. I checked all 3,883: they do. A title with a trailing space or no year would give garbage, silently. `.str.extract(r'\\((\\d{4})\\)$')` (next card) only matches a real year.\n\n**R version:** `str_sub(title, -6, -1)` (stringr) or `substr(title, nchar(title) - 5, nchar(title))`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-22-replace",
    "label": "Remove the parentheses and make it a number: .str.replace({...}).astype(int) (needs pandas 3)",
    "question": "",
    "code": "data['year'] = data.year.str.replace({'(': '', ')': ''}).astype(int)\ndata.year.head(3)\n#> 0    1975\n#> 1    1996\n#> 2    1964\n#> Name: year, dtype: int64\ndata.year.min(), data.year.max()\n#> (np.int64(1919), np.int64(2000))\n# the same thing in ways that also work in pandas 2.x\ns = pd.Series(['(1975)', '(1996)'])\ns.str.replace('(', '').str.replace(')', '')\n#> 0    1975\n#> 1    1996\n#> dtype: str\ns.str.strip('()').astype(int)\n#> 0    1975\n#> 1    1996\n#> dtype: int64\ns.str[1:5].astype(int)\n#> 0    1975\n#> 1    1996\n#> dtype: int64\nmovies.title.str.extract(r'\\((\\d{4})\\)$')[0].astype(int).head(3)\n#> 0    1995\n#> 1    1995\n#> 2    1995\n#> Name: 0, dtype: int64",
    "comment": "**Two steps in one line:**\n1. `.str.replace({'(': '', ')': ''})`: a **dict** of *find → replace with*. Every `(` becomes nothing and every `)` becomes nothing: `'(1975)'` → `'1975'`.\n2. `.astype(int)`: text `'1975'` → the number `1975` (`int64`). Now you can group, average and plot by it. Years run **1919 to 2000**.\n\n**⚠ Version trap:** passing a dict to `.str.replace` is **new in pandas 3.0**. In pandas 2.x the slide's line fails with `TypeError: StringMethods.replace() missing 1 required positional argument: 'repl'` (I ran it in 2.2.3 to check). Run `pd.__version__` in your RStudio Python. If it starts with `2.`, use any of the other lines, which work in both:\n\n| line | what it does |\n|---|---|\n| `.str.replace('(', '').str.replace(')', '')` | one replace per character |\n| `.str.strip('()')` | removes `(` and `)` **from both ends** only |\n| `.str[1:5]` | characters 1, 2, 3, 4: the digits |\n| `.str.extract(r'\\((\\d{4})\\)$')[0]` | the 4 digits inside `( )` at the very end; straight from the title, no `[-6:]` step |\n\n`.str.extract` returns a DataFrame (one column per `( )` group in the pattern), so `[0]` takes its first column.\n\n**R version:** `as.integer(str_remove_all(year, \"[()]\"))` or `as.integer(str_extract(title, \"(?<=\\\\()\\\\d{4}(?=\\\\)$)\"))`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-22-worse",
    "label": "Are movies getting worse? Mean rating by release year, then .plot.scatter",
    "question": "",
    "code": "by_year = data.rating.groupby(data.year).mean().reset_index()\nby_year.head(3)\n#>    year    rating\n#> 0  1919  3.466667\n#> 1  1920  3.666667\n#> 2  1921  3.790323\nby_year.shape\n#> (81, 2)\nby_year.plot.scatter(x='year', y='rating')\n# how many ratings is each point based on?\ndata.groupby('year').agg(mean=('rating', 'mean'), n=('rating', 'size'),\n                         movies=('movie_id', 'nunique')).loc[[1920, 1940, 1960, 1980, 1990, 2000]]\n#>           mean      n  movies\n#> year\n#> 1920  3.666667     24       1\n#> 1940  3.988490   4431      17\n#> 1960  3.926595   3542      14\n#> 1980  3.730895  16239      41\n#> 1990  3.439753  30317      75\n#> 2000  3.373341  41000     152",
    "comment": "**Reading the slide's one-liner left to right:**\n1. `data.rating.groupby(data.year)`: split the `rating` column into one pile per year (split-apply-combine, Py 21).\n2. `.mean()`: average each pile → a Series with `year` as the index.\n3. `.reset_index()`: turn `year` back into a column, because `plot.scatter` needs **two columns** to name.\n4. `.plot.scatter(x='year', y='rating')`: one dot per year, 81 dots.\n\n`data.rating.groupby(data.year)` and `data.groupby('year').rating` are the same thing.\n\n[![Mean MovieLens rating by release year, 1919 to 2000](files/plots/lec22-year-rating.png)](files/plots/lec22-year-rating.png)\n\n**What the plot shows:** mean ratings hover around 3.8–4.1 for 1930s–1960s movies and fall to about 3.4–3.5 by the 1990s.\n\n**Why that does NOT mean movies got worse (the answer he's after):**\n- **Who rates old movies?** These ratings were collected around 2000. Nobody stumbles onto a 1940 film by accident: the old movies people watch and rate are the **classics** that survived. The bad 1940 movies were forgotten and never rated. New releases get rated whether they're good or not. That's **selection (survivorship) bias**.\n- **Unequal sample sizes:** 1920 is **24 ratings of 1 movie**; 1999 is 86,833 ratings of 271 movies. The early dots jump around because they're based on almost nothing.\n\nSo the data answers \"do people in 2000 rate the old movies they chose to watch higher than new ones?\" (yes), not \"are movies worse?\".\n\n**R version:** `data |> group_by(year) |> summarise(rating = mean(rating)) |> ggplot(aes(year, rating)) + geom_point()`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-22-hier",
    "label": "Hierarchical (JSON) vs. tabular data: what one row should be",
    "question": "",
    "code": "import json\nwith open('nytimes_metadata_example.json', 'r', encoding='utf-8') as f:\n  meta = json.load(f)\nmeta[1]['headline']['main']\n#> 'Hospitals in NYC Are Making an Example'\nlen(meta[1]['byline']['person'])\n#> 3\n[p['lastname'] for p in meta[1]['byline']['person']]\n#> ['Smith', 'Lopez', 'Chen']\nlen(meta[0]['byline']['person'])\n#> 1",
    "comment": "**The data file:** his `nytimes_metadata_example.json` is on **Canvas**, not online. The site can't get it, so every card here runs on a **made-up stand-in with the same structure** (same 20 keys, same `headline` and `byline` layout, fake headlines and authors): [files/nytimes_metadata_example.json](files/nytimes_metadata_example.json). Put the real Canvas file in your project folder for class; the code is identical.\n\n**The problem (slides 4–6).** JSON stores things **inside** other things: an article has a `byline`, the byline has a **list** of people, each person has a first, middle and last name. The number of authors changes from article to article (here 3 and 1).\n\n**Why not one column per author?** `author1`, `author2`, `author3` would be empty for most articles, and \"how many articles did Smith write?\" would mean searching three columns. **All authors in one cell** (`\"Smith, Lopez, Chen\"`) is worse: you can't group or count by it. Storage format ≠ analysis format, again (Py 21).\n\n**His spec:** one row per **author/article combination**. An article with 3 authors becomes 3 rows; the article's information (headline, url, section, time) is **repeated** on each:\n\n| first_name | middle_name | last_name | headline | url | section | published_time |\n|---|---|---|---|---|---|---|\n| Bob | M | Doe | breaking news: … | https://www.nytimes.com/… | OpEd | 2018-05-15T05:23:11 |\n| Mary | Jane | | Hospitals in NYC are… | https://www.nytimes.com/… | New York | 2018-05-15T06:13:20 |\n\n**Keep extra columns on purpose:** \"how many articles has each author written?\" sounds simple, but the next request is usually \"…not counting Op-Eds\". Keeping `section` now saves redoing the wrangling later.\n\n**Data loss:** flattening throws away whatever you don't copy (keywords, multimedia…). Decide on purpose.\n\n**Same idea as HW 6:** the USDA foods also have lists inside cells (portions, nutrients).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-22-load",
    "label": "Open a JSON file: json.load(f) → a list of dicts; .keys() shows the fields",
    "question": "",
    "code": "import json\n# download the data from Canvas to your project directory\nwith open('nytimes_metadata_example.json', 'r', encoding='utf-8') as f:\n  meta = json.load(f)\ntype(meta)\n#> <class 'list'>\nlen(meta)\n#> 4\nexample_i = 0\narticle = meta[example_i]\ntype(article)\n#> <class 'dict'>\nprint(article.keys())\n#> dict_keys(['abstract', 'web_url', 'snippet', 'lead_paragraph', 'print_section', 'print_page', 'source', 'multimedia', 'headline', 'keywords', 'pub_date', 'document_type', 'news_desk', 'section_name', 'subsection_name', 'byline', 'type_of_material', '_id', 'word_count', 'uri'])",
    "comment": "**Line by line:**\n- `import json`: Python's built-in JSON reader (no install).\n- `with open(file, 'r', encoding='utf-8') as f:` opens the file for **r**eading and closes it automatically when the indented block ends. `encoding='utf-8'` makes accented names (José) read correctly on Windows too.\n- `json.load(f)` turns the JSON text into Python objects: JSON `[ ]` → **list**, `{ }` → **dict**, `null` → `None`, `true` → `True`.\n- `type(meta)` → `list`: the file is a list of articles (4 in the stand-in; more in his).\n- `meta[0]` is the first article, a **dict**; `.keys()` lists its 20 fields.\n\n**`json.load` vs `json.loads`:** `load(f)` reads a **file**; `loads(s)` reads a **s**tring.\n\n**Why not `pd.read_json`?** It would make a DataFrame with **one row per article**, and the `byline` column would hold whole dicts: the authors stay buried. That's why he loads with `json` and builds the rows himself.\n\n**R version:** `meta <- jsonlite::read_json(\"nytimes_metadata_example.json\")` (a list of lists), or `fromJSON()` to simplify into a data frame.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-22-look",
    "label": "Investigating the data: headline is a dict, byline['person'] is a list",
    "question": "",
    "code": "article['headline']\n#> {'main': 'Breaking News: An Example Op-Ed', 'kicker': None, 'content_kicker': None, 'print_headline': 'An Example Op-Ed', 'name': None, 'seo': None, 'sub': None}\narticle['byline']\n#> {'original': 'By Bob', 'person': [{'firstname': 'Bob', 'middlename': 'M', 'lastname': 'Doe', 'qualifier': None, 'title': None, 'role': 'reported', 'organization': '', 'rank': 1}], 'organization': None}\ntype(article['byline']['person'])\n#> <class 'list'>\nmeta[1]['byline']['person'][1]\n#> {'firstname': 'Ana', 'middlename': None, 'lastname': 'Lopez', 'qualifier': None, 'title': None, 'role': 'reported', 'organization': '', 'rank': 2}\narticle['pub_date'], article['section_name']\n#> ('2018-05-15T05:23:11+0000', 'Opinion')",
    "comment": "**Slide 7: look at the odd fields before writing any code.** Most keys hold one value (`web_url`, `section_name`, `pub_date`). Two don't:\n\n- **`headline` is a dict**, not a string: `main`, `print_headline`, `kicker`, … The print and web editions can have **different headlines**, so you must pick one. He keeps `main`. Get it with **two brackets**: `article['headline']['main']`.\n- **`byline['person']` is a list**, one dict per author. A list is how JSON stores \"any number of things\"; the second article (3 authors) confirms it.\n- **`None`** shows up where a value is missing (Ana Lopez has no middle name: `'middlename': None`).\n\n**This is where you'd ask the data's designer** why it's built this way. On an exam, describe the structure in words: \"a list of articles; each article is a dict; `byline['person']` is a list of author dicts\".\n\n**R version:** `meta[[1]]$headline$main`, `meta[[2]]$byline$person[[2]]`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-22-step2",
    "label": "Build the rows for ONE article: step_two(article) returns a list of dicts",
    "question": "",
    "code": "def step_two(article):\n  easy_keys = ['web_url', 'section_name', 'pub_date']\n  record = {k: article[k] for k in easy_keys}\n  record.update({\n    'main_headline': article['headline']['main']\n  })\n  name_vars = ['firstname', 'middlename', 'lastname']\n  record_per_author = []\n  for person in article['byline']['person']:\n    record_copy = record.copy() # Important\n    record_copy.update({key: person[key] if person[key] else ''\n                        for key in name_vars})\n    record_per_author.append(record_copy)\n  return record_per_author\nrows = step_two(meta[1])\nlen(rows)\n#> 3\nfor r in rows: print(r['firstname'], repr(r['middlename']), r['lastname'], '|', r['section_name'])\n#> Mary 'Jane' Smith | New York\n#> Ana '' Lopez | New York\n#> Wei '' Chen | New York",
    "comment": "**The plan: get one article right first, then loop over all of them.**\n\n**1. The article-level part (the same for every author):**\n- `{k: article[k] for k in easy_keys}` is a **dict comprehension**: a dict with the three easy keys and their values. Same as `{'web_url': article['web_url'], 'section_name': ..., 'pub_date': ...}`.\n- `record.update({...})` **adds** a key to an existing dict: `main_headline`, dug out with two brackets.\n\n**2. One copy per author:**\n- `for person in article['byline']['person']:` loops over the list of author dicts.\n- `record.copy()` makes a **new** dict with the article info (why it's \"Important\" is the next card).\n- The second dict comprehension adds the three name fields. `person[key] if person[key] else ''` is a one-line if/else (Py 20): if the value is `None` or empty, use `''` instead. So Ana Lopez gets `middlename = ''` rather than `None`, which pandas would turn into `NaN`.\n- `.append(record_copy)` adds that author's dict to the list.\n\n**3. Return the list:** one dict per author. Article 1 has 3 authors → **3 dicts**, each repeating the url, section, date and headline.\n\n**R version:** `map(article$byline$person, \\(p) c(article[c(\"web_url\", \"section_name\", \"pub_date\")], main_headline = article$headline$main, p[c(\"firstname\", \"middlename\", \"lastname\")]))`, or `tidyr::unnest_longer()` / `hoist()` on the data frame.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-22-copy",
    "label": "Why record.copy() is \"Important\": without it every row is the last author",
    "question": "",
    "code": "def no_copy(article):\n  record = {'web_url': article['web_url'][-24:]}\n  out = []\n  for person in article['byline']['person']:\n    record.update({'lastname': person['lastname']})   # changes THE SAME dict\n    out.append(record)\n  return out\nno_copy(meta[1])\n#> [{'web_url': 'n/example-hospitals.html', 'lastname': 'Chen'}, {'web_url': 'n/example-hospitals.html', 'lastname': 'Chen'}, {'web_url': 'n/example-hospitals.html', 'lastname': 'Chen'}]\na = {'x': 1}\nb = a          # b is another name for the same dict\nc = a.copy()   # c is a new dict\na['x'] = 99\nb, c\n#> ({'x': 99}, {'x': 1})",
    "comment": "**Python doesn't copy when you assign or append.** `b = a` and `out.append(record)` store a **reference** to the same dict, not a snapshot of it.\n\n**What goes wrong without `.copy()`:** the loop appends the **same** `record` three times and keeps changing its `lastname`. All three list entries are that one dict, so they all show the last value: Chen, Chen, Chen. No error, just wrong data.\n\n**With `record.copy()`** each author gets their own dict, so changing one doesn't touch the others.\n\nThe small example at the bottom shows the rule: after `a['x'] = 99`, `b` changed too (same dict) but `c` didn't (a copy).\n\n**`.copy()` is shallow:** it copies the top level only. Here every value is a string, so that's enough. If a value were itself a list or dict you'd need `copy.deepcopy()`.\n\n**R doesn't have this trap:** R copies on modify, so `b <- a; a$x <- 99` leaves `b` alone. Same idea as Py 17's `.copy()` on a DataFrame slice.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-22-scale",
    "label": "Scale it up: loop over all articles, records.extend(...), then pd.DataFrame(records)",
    "question": "",
    "code": "records = []\nfor article in meta:\n  records.extend(step_two(article))\ndata_set = pd.DataFrame(records)\ndata_set.shape\n#> (5, 7)\ndata_set[['firstname', 'middlename', 'lastname', 'section_name']]\n#>   firstname middlename lastname section_name\n#> 0       Bob          M      Doe      Opinion\n#> 1      Mary       Jane    Smith     New York\n#> 2       Ana               Lopez     New York\n#> 3       Wei                Chen     New York\n#> 4      Mary       Jane    Smith       Sports\n# append instead of extend: a list of LISTS\nwrong = []\nfor article in meta:\n  wrong.append(step_two(article))\nlen(wrong), len(records)\n#> (4, 5)",
    "comment": "**Slide 9:** call `step_two` on every article and collect all the dicts in one list.\n\n**`extend` vs. `append`:**\n- `records.extend(list_of_dicts)` adds **each dict** separately. 1 + 3 + 1 + 0 authors → `records` has **5** dicts.\n- `records.append(list_of_dicts)` adds the **whole list as one item** → 4 items (one per article), each a list. `pd.DataFrame` of that gives the wrong shape, with dicts in the cells.\n\n**`pd.DataFrame(records)`**: a **list of dicts** becomes a DataFrame, one dict per row, keys become the columns (the same constructor as Py 21's long data). That's the point of slide 9's last sentence: the moment you decided what **one record** (one dict) looks like, you decided what the final table looks like.\n\n**Result:** 5 rows × 7 columns, one per author/article. Mary Jane Smith appears twice (two articles), the hospital story three times (three authors).\n\n**Build it iteratively:** one article → check → a few → all. Don't write the whole loop first and debug a 10,000-row table.\n\n**R version:** `records <- map(meta, step_two) |> list_flatten()` then `bind_rows(records)`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-22-lost",
    "label": "Data loss: an article with no person in its byline disappears (and how to keep it)",
    "question": "",
    "code": "meta[3]['byline']\n#> {'original': 'By The Associated Press', 'person': [], 'organization': 'The Associated Press'}\nstep_two(meta[3])\n#> []\ndata_set.web_url.nunique(), len(meta)\n#> (3, 4)\ndef step_two_keep(article):\n  rows = step_two(article)\n  if not rows:                        # no named authors\n    record = {k: article[k] for k in ['web_url', 'section_name', 'pub_date']}\n    record['main_headline'] = article['headline']['main']\n    rows = [record]\n  return rows\nkept = []\nfor article in meta:\n  kept.extend(step_two_keep(article))\npd.DataFrame(kept)[['section_name', 'firstname', 'lastname']]\n#>   section_name firstname lastname\n#> 0      Opinion       Bob      Doe\n#> 1     New York      Mary    Smith\n#> 2     New York       Ana    Lopez\n#> 3     New York       Wei     Chen\n#> 4       Sports      Mary    Smith\n#> 5         U.S.       NaN      NaN",
    "comment": "**Beyond the slides, but it's his \"data loss\" warning made concrete.** A wire story (e.g. \"By The Associated Press\") has an organization but an **empty `person` list**. The `for` loop then runs **zero times**, `step_two` returns `[]`, and the article is **gone** from `data_set`, with no error. 4 articles went in, only 3 distinct urls came out.\n\n**Is that a bug?** Depends on the question. For \"articles per author\", dropping it is right (there's no author). For \"articles per section\", you just undercounted U.S. news. Always compare counts before and after: `data_set.web_url.nunique()` vs `len(meta)`.\n\n**The fix keeps one row with blank names** (`NaN`): `if not rows:` is true for an empty list.\n\n**Other missing-data traps in real JSON:** a key that isn't there at all gives `KeyError`. `person.get('middlename') or ''` returns `''` whether the key is missing or `None`.\n\n**R version:** `unnest_longer(person, keep_empty = TRUE)` keeps the article.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-22-answer",
    "label": "Use it: articles per author, then the same without Op-Eds",
    "question": "",
    "code": "data_set.groupby(['firstname', 'lastname']).size()\n#> firstname  lastname\n#> Ana        Lopez       1\n#> Bob        Doe         1\n#> Mary       Smith       2\n#> Wei        Chen        1\n#> dtype: int64\ndata_set[data_set.section_name != 'Opinion'].groupby(['firstname', 'lastname']).size()\n#> firstname  lastname\n#> Ana        Lopez       1\n#> Mary       Smith       2\n#> Wei        Chen        1\n#> dtype: int64",
    "comment": "**The motivating question from slide 5**, now one line each: group the author/article table by name and count rows (`.size()`, Py 21).\n\n**\"…but leave out Op-Eds\":** filter first with a mask, then the same groupby. Bob Doe only wrote the Op-Ed, so he disappears. This only works because `section_name` was kept when building the rows; that's why he says to include more than just author and headline.\n\nIn the stand-in the Op-Ed is in the `Opinion` section; his slide labels it `OpEd`. Check how the real file marks Op-Eds (`section_name`, `news_desk` or `type_of_material`) before you filter.\n\n**Group by first AND last name:** two different people can share a last name.\n\n**R version:** `data_set |> filter(section_name != \"Opinion\") |> count(firstname, lastname)`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-22-normalize",
    "label": "Beyond the slides · pd.json_normalize: the same table in one line",
    "question": "",
    "code": "flat = pd.json_normalize(meta)\nflat.shape\n#> (4, 28)\nflat[['headline.main', 'headline.print_headline']]\n#>                             headline.main    headline.print_headline\n#> 0         Breaking News: An Example Op-Ed           An Example Op-Ed\n#> 1  Hospitals in NYC Are Making an Example  Hospitals Make an Example\n#> 2    An Example Team Wins an Example Game          Example Team Wins\n#> 3                   An Example Wire Story                        NaN\nauthors = pd.json_normalize(meta, record_path=['byline', 'person'],\n                            meta=['web_url', 'section_name', 'pub_date'])\nauthors[['firstname', 'middlename', 'lastname', 'section_name']]\n#>   firstname middlename lastname section_name\n#> 0       Bob          M      Doe      Opinion\n#> 1      Mary       Jane    Smith     New York\n#> 2       Ana        NaN    Lopez     New York\n#> 3       Wei        NaN     Chen     New York\n#> 4      Mary       Jane    Smith       Sports",
    "comment": "**Not in the slides; use the loop on his exam questions unless told otherwise.** It's good for checking your loop's answer.\n\n- `pd.json_normalize(meta)`: one row per article, nested dicts **spread into columns** with dotted names (`headline.main`, `headline.print_headline`, `byline.person`). 28 columns. Lists (`byline.person`) stay as lists in a cell.\n- `record_path=['byline', 'person']`: one row per item **of that list** (one per author), the same as the loop. `meta=[...]` copies article-level fields onto each row.\n\n**Differences from `step_two`:** missing middle names are `NaN`, not `''`; all person fields come along (`rank`, `role`, …); the author-less article is dropped, same as the loop. Nested `meta` fields like `['headline', 'main']` fail with `KeyError` here because `record_path` goes through `byline`; take the headline from the first call and merge on `web_url` if you need it.\n\n**R version:** `tidyr::unnest_wider()` / `unnest_longer()`, or `jsonlite::fromJSON(flatten = TRUE)`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-22-prac1",
    "label": "Practice 1 · predict the output (string slicing and .str on titles)",
    "question": "Without running it, what does each line print?",
    "code": "t = \"Toy Story (1995)\"\nt[-6:]\n#> '(1995)'\nt[-5:-1]\n#> '1995'\nt[:-7]\n#> 'Toy Story'\ns = pd.Series([\"Heat (1995)\", \"Fargo (1996)\", \"Psycho (1960)\"])\ns.str[-5:-1].astype(int) + 1\n#> 0    1996\n#> 1    1997\n#> 2    1961\n#> dtype: int64",
    "comment": "- `t[-6:]` → `'(1995)'`: the last 6 characters.\n- `t[-5:-1]` → `'1995'`: start 5 from the end, **stop before** the last one (the `)`). The stop position is never included.\n- `t[:-7]` → `'Toy Story'`: everything **except** the last 7 characters (the space + `(1995)`).\n- `.str[-5:-1]` does the same slice on every value of a Series; after `.astype(int)` you can do arithmetic, so `+ 1` gives 1996, 1997, 1961.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-22-prac2",
    "label": "Practice 2 · flatten nested records: one row per course/instructor",
    "question": "`courses` is a list of dicts like the NYT data. (a) Write a function that turns one course into a list of dicts, one per instructor, with columns course, building, first, last, then build a DataFrame for all courses. How many rows? (b) What happens to C303?",
    "code": "courses = [\n  {\"course\": \"A101\", \"room\": {\"building\": \"Uris\", \"number\": 326},\n   \"instructors\": [{\"first\": \"Ann\", \"last\": \"Lee\"}, {\"first\": \"Raj\", \"last\": \"Rao\"}]},\n  {\"course\": \"B202\", \"room\": {\"building\": \"Pupin\", \"number\": 428},\n   \"instructors\": [{\"first\": \"Tom\", \"last\": \"Kim\"}]},\n  {\"course\": \"C303\", \"room\": {\"building\": \"Hamilton\", \"number\": 702},\n   \"instructors\": []},\n]\ndef one_course(c):\n  record = {\"course\": c[\"course\"], \"building\": c[\"room\"][\"building\"]}\n  rows = []\n  for p in c[\"instructors\"]:\n    r = record.copy()\n    r.update({\"first\": p[\"first\"], \"last\": p[\"last\"]})\n    rows.append(r)\n  return rows\nrecords = []\nfor c in courses:\n  records.extend(one_course(c))\npd.DataFrame(records)\n#>   course building first last\n#> 0   A101     Uris   Ann  Lee\n#> 1   A101     Uris   Raj  Rao\n#> 2   B202    Pupin   Tom  Kim",
    "comment": "Same three steps as `step_two`: the course-level dict (with `c[\"room\"][\"building\"]` dug out of a nested dict), one `.copy()` per instructor, and `extend` over all courses.\n\n**(a)** 3 rows: A101 twice (two instructors), B202 once. **(b)** C303 has no instructors, so the loop never runs and it's **dropped**. To keep it, use the `if not rows:` fix from the *Data loss* card.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-22-prac3",
    "label": "Practice 3 · predict the output (.copy(), append vs. extend)",
    "question": "(a) What is the list of names at the end? (b) What are len(out1) and len(out2), and what's inside each?",
    "code": "base = {\"id\": 1}\nrows = []\nfor name in [\"a\", \"b\", \"c\"]:\n  base[\"name\"] = name\n  rows.append(base)\n[r[\"name\"] for r in rows]\n#> ['c', 'c', 'c']\nout1, out2 = [], []\nfor piece in [[1, 2], [3], []]:\n  out1.append(piece)\n  out2.extend(piece)\nlen(out1), len(out2)\n#> (3, 3)",
    "comment": "**(a)** `['c', 'c', 'c']`: no `.copy()`, so the list holds the same dict three times and it ends with `name = \"c\"`. Fix: `rows.append({**base, \"name\": name})` or `base.copy()` inside the loop.\n\n**(b)** `append` adds each piece as **one** item, even the empty list → 3. `extend` adds the **elements** → 1, 2, 3 → 3 too here, by coincidence. Look at the contents: `out1` is `[[1, 2], [3], []]`, `out2` is `[1, 2, 3]`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-22-prac4",
    "label": "Practice 4 · MovieLens: mean rating and number of ratings by decade",
    "question": "With `data` and its integer `year` column from the cards above: (a) make a `decade` column (1975 → 1970). (b) Make a table of the mean rating and number of ratings per decade. Which decade has the highest mean, and what's odd about the 2000s row?",
    "code": "data['decade'] = data.year // 10 * 10\nby_dec = data.groupby('decade')['rating'].agg(['mean', 'size'])\nby_dec\n#>             mean    size\n#> decade\n#> 1910    3.466667      45\n#> 1920    3.999410    1696\n#> 1930    4.022076   12729\n#> 1940    4.051160   21501\n#> 1950    3.959469   35232\n#> 1960    3.918113   48555\n#> 1970    3.831742   82552\n#> 1980    3.594999  224056\n#> 1990    3.466730  532843\n#> 2000    3.373341   41000\nby_dec['mean'].idxmax()\n#> np.int64(1940)",
    "comment": "- `data.year // 10 * 10`: integer division drops the last digit (1975 // 10 = 197), times 10 → **1970**. Needs `year` as an **int** (the `.astype(int)` step).\n- `.agg(['mean', 'size'])`: both numbers per decade in one table (Py 21).\n- **Highest mean: the 1940s** (4.05; the 1920s–30s are close), based on 21,501 ratings vs. 532,843 for the 1990s. Same selection story as the scatterplot: old movies that still get rated are the classics.\n- The **2000s** \"decade\" is only the year 2000 (the data ends there), and the **1910s** row is only 1919: 45 ratings.\n\nR: `data |> mutate(decade = year %/% 10 * 10) |> group_by(decade) |> summarise(mean = mean(rating), n = n())`.",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "py-23": {
  "type": "py",
  "num": "23",
  "title": "Statistics in Python: SciPy distributions, t and KS tests, AR(1) with statsmodels, and linear models (patsy, sm.OLS, smf.ols)",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "scipy",
   "scipy.stats",
   "bernoulli",
   "poisson",
   "Normal",
   "norm",
   "pmf",
   "pdf",
   "cdf",
   "ppf",
   "icdf",
   "rvs",
   "sample",
   "mean",
   "var",
   "standard_deviation",
   "ttest_1samp",
   "ttest_ind",
   "equal_var",
   "ks_2samp",
   "p-value",
   "t.test",
   "ks.test",
   "dbinom",
   "dpois",
   "dnorm",
   "pnorm",
   "qnorm",
   "rnorm",
   "statsmodels",
   "AutoReg",
   "autoregressive",
   "AR(1)",
   "lag",
   "sunspots",
   "time series",
   "conf_int",
   "patsy",
   "dmatrices",
   "standardize",
   "scale",
   "sm.OLS",
   "add_constant",
   "smf.ols",
   "formula",
   "lm",
   "summary",
   "params",
   "predict",
   "resid",
   "R-squared",
   "scikit-learn",
   "virtualenv_install",
   "reticulate",
   "final exam"
  ],
  "pdfs": [
   {
    "name": "Lecture23 slides - Statistics.html",
    "size": 3486761,
    "type": "text/html"
   },
   {
    "name": "tips.csv",
    "size": 6545,
    "type": "text/csv"
   }
  ],
  "notes": "Professor Goodrich's slides **Lecture23.html** (\"UN2102: Statistics\"): the Python versions of things you did in R in the first half (d/p/q/r functions, `t.test`, `ks.test`, `lm`), plus one new model, the **AR(1)**. Every output below came from running the code (Python 3.13, SciPy 1.18, statsmodels 0.15, pandas 3.0). Random draws (`rvs`, `sample`) differ every run, so mine won't match his slide numbers; I set a seed where it matters.\n\n**Scheduling (slide 2):** no recitation this week; homework due Sunday; answers discussed Monday.\n\n**Before anything runs: install the packages (slide 3).** In the class RStudio Project, in the **R** console:\n```r\nlibrary(reticulate)\nenv_path <- file.path(getwd(), \".venv\")\nvirtualenv_install(env_path, packages = c(\"scipy\", \"statsmodels\", \"scikit-learn\"))\n```\nCheck it worked with `reticulate::py_module_available(\"statsmodels\")` → `TRUE`. Needs internet; do it **before** the final, not in the room.\n\n**R → Python, everything in this lecture:**\n\n| Task | R | Python |\n|---|---|---|\n| probability of exactly k | `dbinom(k, 1, p)`, `dpois(k, mu)` | `scipy.stats.bernoulli.pmf(k, p=)`, `scipy.stats.poisson.pmf(k, mu=)` |\n| density of a normal | `dnorm(x, m, s)` | `scipy.stats.Normal(mu=m, sigma=s).pdf(x)` or `scipy.stats.norm.pdf(x, loc=m, scale=s)` |\n| P(X ≤ x) | `pnorm`, `ppois` | `.cdf(x)` |\n| quantile | `qnorm(0.975)` | `.icdf(0.975)` (Normal) / `.ppf(0.975)` (norm, poisson…) |\n| random draws | `rnorm(10, m, s)`, `rbinom(10, 1, p)` | `.sample(shape=10)` (Normal) / `.rvs(size=10, ...)` |\n| one-sample t test | `t.test(x, mu = m)` | `scipy.stats.ttest_1samp(x, popmean=m)` |\n| two-sample t test | `t.test(x, x0, var.equal = TRUE)` | `scipy.stats.ttest_ind(x, x0)` |\n| KS test | `ks.test(x, x0)` | `scipy.stats.ks_2samp(x, x0)` |\n| AR(1) | `ar(y, order.max = 1)` / `lm(y ~ lag(y))` | `AutoReg(y, lags=[1]).fit()` |\n| regression | `lm(y ~ x0 + x1, data)` | `smf.ols('y ~ x0 + x1', data=data).fit()` |\n| `coef()`, `fitted()`, `resid()`, `summary()`, `confint()` | | `.params`, `.predict()` / `.fittedvalues`, `.resid`, `.summary()`, `.conf_int()` |\n\n**Five traps in this lecture** (each explained in its card):\n1. **Two APIs in SciPy.** `bernoulli`/`poisson` use the old style (`.pmf(k, p=)`, `.rvs(size=)`); `Normal` is the **new** style (`Normal(mu=, sigma=)`, `.sample(shape=)`, `.standard_deviation()`, `.icdf()`). Mixing their argument names gives errors. `Normal` needs SciPy 1.15 or newer: check `scipy.__version__`.\n2. **`ttest_ind` assumes equal variances by default** (R's `t.test` does the opposite). Add `equal_var=False` for Welch's test, R's default.\n3. A big p-value means \"no evidence of a difference\", **not** \"same distribution\". The KS test catches differences in spread that the t test misses.\n4. **patsy's `standardize()` (and its `scale()`) divide by the SD with n, R's `scale()` by n − 1.** Same t and p-values, different coefficient on the standardized variable.\n5. **`sm.OLS(y, X)` adds no intercept by itself.** Slide 12 has one only because `patsy.dmatrices` built an `Intercept` column. With your own columns, use `sm.add_constant(X)` or the formula version `smf.ols`.\n\n**Textbook:** *Python for Data Analysis*, [Chapter 12, Introduction to Modeling Libraries in Python](https://wesmckinney.com/book/modeling.html) (patsy, `dmatrices`, `standardize`, statsmodels OLS and AR, scikit-learn). SciPy's distributions: [scipy.stats](https://docs.scipy.org/doc/scipy/reference/stats.html).",
  "takeaways": [
   "Install once, from R in the class Project: reticulate::virtualenv_install(file.path(getwd(), '.venv'), packages = c('scipy', 'statsmodels', 'scikit-learn')). Then import scipy.stats / statsmodels.api as sm.",
   "Discrete random variables (bernoulli, poisson): K.pmf(k=, p=) = Pr(K = k); K.cdf(k, ...) = Pr(K ≤ k); K.mean(), K.var(), K.std(); K.rvs(..., size=n) = random draws. R: dbinom/dpois, pbinom/ppois, rbinom/rpois.",
   "Bernoulli(p): Pr(1) = p, Pr(0) = 1 − p; mean p, variance p(1 − p). Poisson(μ): Pr(k) = μ^k e^(−μ) / k!; mean = variance = μ.",
   "New-style normal: X = scipy.stats.Normal(mu=, sigma=) then X.pdf(x), X.cdf(x), X.icdf(q), X.mean(), X.standard_deviation(), X.sample(shape=n). Old style: scipy.stats.norm.pdf(x, loc=, scale=), .ppf(q), .rvs(size=).",
   "R's d/p/q/r → .pmf or .pdf / .cdf / .ppf (old) or .icdf (Normal) / .rvs or .sample.",
   "scipy.stats.ttest_1samp(x, popmean=m): H0 mean = m. Gives statistic, pvalue, df (= n − 1) and .confidence_interval().",
   "scipy.stats.ttest_ind(x, x0): H0 the two population means are equal. Default equal_var=True (pooled, df = n1 + n2 − 2). Welch (R's default): equal_var=False.",
   "scipy.stats.ks_2samp(x, x0): H0 both samples come from the same distribution. Compares the whole distribution (center, spread, shape), not only the mean.",
   "Small p-value (< 0.05): evidence against H0. Large p-value: no evidence against H0, which is NOT proof that H0 is true (n = 10 can't detect much).",
   "AR(1): Y_t = α + ρ·Y_(t−1) + ε_t, a regression of the outcome on its own previous value. Long-run mean μ = α / (1 − ρ). AutoReg(y, lags=[1]).fit() → .params, .conf_int(), .summary(), .predict().",
   "Sunspots AR(1): ρ ≈ 0.82, 95% CI 0.76 to 0.89 → this year's activity strongly depends on last year's. One observation is lost to the lag (308 used of 309).",
   "Linear model y = Xβ + ε: y is n numbers, X is n × p (p ≤ n), β is p coefficients. statsmodels + patsy = R-like and statistical; scikit-learn = Pythonic, predictions, fewer statistics.",
   "y, X = patsy.dmatrices('y ~ x0 + standardize(x1)', data): R-formula → outcome matrix + design matrix with an Intercept column. Then sm.OLS(y, X).fit().params → a plain array.",
   "smf.ols('y ~ x0 + x1', data=data).fit() is the R lm(). .params, .predict(), .resid, .summary(), .conf_int(), .rsquared, .pvalues all have names.",
   "sm.OLS with your own columns has NO intercept: wrap X in sm.add_constant(X). The formula versions add it automatically.",
   "Reading summary(): coef, std err, t = coef / std err, P>|t|, [0.025 0.975] CI. R-squared 0.042 with n = 5 and 3 coefficients: adjusted R² negative (−0.915), nothing significant.",
   "patsy standardize(x) = (x − mean) / SD computed with n (ddof=0); R's scale() uses n − 1. Same fit, slightly different coefficient (−0.443 vs −0.495)."
  ],
  "updatedAt": "2026-12-14T17:00:00Z",
  "chunks": [
   {
    "id": "py-23-install",
    "label": "Install scipy, statsmodels and scikit-learn into the class environment (run in R)",
    "question": "",
    "code": "# This is R code: run it in the R console of the class RStudio Project\n# library(reticulate)\n# env_path <- file.path(getwd(), \".venv\")\n# virtualenv_install(env_path,\n#                    packages = c(\"scipy\", \"statsmodels\", \"scikit-learn\"))\n# reticulate::py_module_available(\"statsmodels\")\n#> [1] TRUE\n# then, in Python:\nimport scipy, statsmodels\nscipy.__version__, statsmodels.__version__\n#> ('1.18.1', '0.15.0')",
    "comment": "**What slide 3 does:** your Python for this class lives in a virtual environment, the `.venv` folder inside the class Project. `virtualenv_install()` puts three new packages into **that** environment:\n\n- `scipy`: probability distributions and tests (`scipy.stats`)\n- `statsmodels`: R-like statistical models (OLS, AR) with summary tables. `patsy` (formulas) comes with it.\n- `scikit-learn`: machine-learning-style models\n\n**Why from R:** the class runs Python through `reticulate`, so R knows where `.venv` is. `getwd()` must be the Project folder: open the `.Rproj` first, or the path points to the wrong place.\n\n**Check:** `py_module_available(\"statsmodels\")` returns `TRUE`, or `import statsmodels` works in Python. `scipy.stats.Normal` (later cards) needs SciPy **1.15 or newer**.\n\n**R version:** `install.packages(\"...\")`. Same idea: download once, then load it in every session with `import` (Python) / `library()` (R).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-23-bern",
    "label": "Bernoulli random variable: scipy.stats.bernoulli .pmf / .mean / .var / .rvs",
    "question": "",
    "code": "import scipy.stats\nimport numpy as np\nK = scipy.stats.bernoulli # a Random Variable\nK.pmf(k = 0, p = 0.25)\n#> np.float64(0.75)\nK.pmf(k = 1, p = 0.25)\n#> np.float64(0.25)\nK.mean(p = 0.25)\n#> np.float64(0.25)\nnp.sqrt(K.var(p = 0.25))\n#> np.float64(0.4330127018922193)\nK.std(p = 0.25)                  # same thing in one step\n#> np.float64(0.4330127018922193)\nnp.random.seed(2102)\nk = K.rvs(p = 0.25, size = 10)\nk\n#> array([0, 0, 0, 0, 0, 1, 0, 1, 1, 0])",
    "comment": "**The idea (slide 4):** a Bernoulli variable is one yes/no trial. It's 1 with probability p and 0 with probability 1 − p:\n\n**Pr(k | p) = p if k = 1, and 1 − p if k = 0**\n\n**Line by line:**\n- `K = scipy.stats.bernoulli`: **not** a number. `K` is the whole distribution; you pass `p` to each method.\n- `K.pmf(k=0, p=0.25)` → **0.75**: the probability mass function, Pr(K = 0) = 1 − 0.25.\n- `K.mean(p=0.25)` → **0.25**: the mean of a Bernoulli is p.\n- `np.sqrt(K.var(p=0.25))` → **0.433**: variance is p(1 − p) = 0.1875; its square root is the SD. `K.std(p=0.25)` gives it directly.\n- `K.rvs(p=0.25, size=10)`: **r**andom **v**ariate**s**: 10 simulated trials, about a quarter of them 1. Yours differ every run; `np.random.seed()` (or `random_state=`) fixes them.\n\n**R version:** `dbinom(0, 1, 0.25)` (Bernoulli = binomial with size 1), `rbinom(10, 1, 0.25)`. Mean and variance you computed by hand in R.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-23-pois",
    "label": "Poisson random variable: scipy.stats.poisson .pmf / .cdf / mean = var",
    "question": "",
    "code": "K = scipy.stats.poisson\nmu = np.sqrt(2)\nK.pmf(k = 3, mu = mu)\n#> np.float64(0.11460632769224124)\nmu**3 * np.exp(-mu) / 6          # the formula by hand: 3! = 6\n#> np.float64(0.11460632769224127)\nK.mean(mu = mu)\n#> np.float64(1.4142135623730951)\nK.var(mu = mu)\n#> np.float64(1.4142135623730951)\nK.pmf(k = [0, 1, 2, 3, 4], mu = mu)\n#> array([0.24311673, 0.34381898, 0.24311673, 0.11460633, 0.04051946])\nK.cdf(3, mu = mu)                  # Pr(K <= 3)\n#> np.float64(0.9446587796373934)\nk = K.rvs(mu = mu, size = 10, random_state = 2102)\nk\n#> array([1, 4, 4, 1, 0, 0, 3, 1, 2, 2])",
    "comment": "**The idea (slide 5):** a Poisson variable counts events (0, 1, 2, …) that happen at average rate μ: goals in a game, calls per hour.\n\n**Pr(k | μ) = μᵏ e^(−μ) / k!**\n\n- `K.pmf(k=3, mu=√2)` → **0.1146**: the chance of exactly 3. The by-hand line plugs into the formula and agrees (the last digit is rounding).\n- `K.mean()` and `K.var()` are **both μ = 1.414**: for a Poisson, mean = variance. That's its signature.\n- `.pmf` takes a list of k's and returns one probability each (like R's `dpois(0:4, mu)`).\n- `.cdf(3)` = Pr(K ≤ 3) = sum of the pmf for 0 to 3 = 0.9447 (R's `ppois`).\n\n**Argument name:** the Poisson parameter is called `mu`, Bernoulli's is `p`. Each distribution has its own names; check with `help(scipy.stats.poisson)`.\n\n**R version:** `dpois(3, sqrt(2))`, `ppois(3, sqrt(2))`, `rpois(10, sqrt(2))`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-23-normal",
    "label": "Normal random variable (new SciPy style): scipy.stats.Normal(mu=, sigma=) .pdf / .cdf / .icdf / .sample",
    "question": "",
    "code": "sigma = 1 / mu\nX = scipy.stats.Normal(mu = mu, sigma = sigma)\nX.pdf(x = 0)\n#> np.float64(0.0763547570885821)\nX.mean()\n#> np.float64(1.4142135623730951)\nX.standard_deviation()\n#> np.float64(0.7071067811865475)\nX.cdf(0)                           # Pr(X <= 0), R: pnorm\n#> np.float64(0.022750131948179177)\nX.icdf(0.975)                      # 97.5% quantile, R: qnorm\n#> np.float64(2.800117386722773)\nx = X.sample(shape = 10, rng = 2102)\nx\n#> array([1.2695143 , 1.12311529, 2.91009268, 0.76627471, 2.18859549,\n#>        1.38884826, 2.08802236, 0.72848363, 1.53610331, 1.67234961])",
    "comment": "**The idea (slide 6):** the normal density with mean μ and SD σ\n\n**f(x | μ, σ) = 1 / (σ√(2π)) · e^(−½ ((x − μ) / σ)²)**\n\nHere μ = √2 ≈ 1.414 and σ = 1/√2 ≈ 0.707.\n\n**Notice the different style** from the Bernoulli and Poisson cards. `Normal` is SciPy's **new** distribution interface: you set the parameters **once** when you create `X`, then call methods with no parameters:\n- `X.pdf(x=0)` → 0.0764: the **density** at 0 (a height, not a probability; continuous variables have Pr(X = 0) = 0).\n- `X.mean()`, `X.standard_deviation()` (not `.std()`), `X.variance()`.\n- `X.cdf(0)` → 0.0228: Pr(X ≤ 0). 0 is 2 SDs below the mean, so about 2.3%.\n- `X.icdf(0.975)` → 2.80 = μ + 1.96σ (the \"inverse cdf\"; old style calls it `.ppf`).\n- `X.sample(shape=10)` (not `size=`); `rng=` fixes the draws.\n\n**Version trap:** `scipy.stats.Normal` exists only in **SciPy ≥ 1.15**. Older SciPy: `AttributeError`. Use the old style (next card) or reinstall.\n\n**R version:** `dnorm(0, sqrt(2), 1/sqrt(2))`, `pnorm(0, ...)`, `qnorm(0.975, ...)`, `rnorm(10, ...)`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-23-oldnorm",
    "label": "The same normal, old style: scipy.stats.norm(loc=, scale=) and the d/p/q/r translation",
    "question": "",
    "code": "N = scipy.stats.norm(loc = mu, scale = sigma)\nN.pdf(0), N.cdf(0), N.ppf(0.975)\n#> (np.float64(0.0763547570885821), np.float64(0.022750131948179177), np.float64(2.800117386722773))\nN.rvs(size = 3, random_state = 2102)\n#> array([2.2763522 , 0.4046707 , 2.48818479])\nscipy.stats.norm.pdf(0, loc = mu, scale = sigma)   # without making N first\n#> np.float64(0.0763547570885821)\n# mixing up the two styles:\nscipy.stats.Normal(mean = 1, sd = 2)\n#> ValueError: The `StandardNormal` distribution family does not accept parameters, but parameters `{'mean', 'sd'}` were provided.\nscipy.stats.norm.pdf(0, mu = 1)\n#> TypeError: _parse_args() got an unexpected keyword argument 'mu'",
    "comment": "**Same numbers as the `Normal` card**, with the interface `bernoulli` and `poisson` use. You'll see this one in the textbook and online:\n\n| R | old style (`norm`, `poisson`, `bernoulli`, `binom`, `t`) | new style (`Normal`) |\n|---|---|---|\n| `dnorm` / `dpois` | `.pdf(x, ...)` / `.pmf(k, ...)` | `.pdf(x)` / `.pmf(k)` |\n| `pnorm` | `.cdf(x, ...)` | `.cdf(x)` |\n| `qnorm` | `.ppf(q, ...)` | `.icdf(q)` |\n| `rnorm` | `.rvs(..., size=n)` | `.sample(shape=n)` |\n| mean, sd | `loc=`, `scale=` | `mu=`, `sigma=` |\n\n**The errors show why names matter:** `Normal` only knows `mu` and `sigma` (with `mean=`/`sd=` it thinks you meant a standard normal with extra junk). `norm` only knows `loc` and `scale`. Neither knows R's `mean =`/`sd =`.\n\n**Useful old-style extras:** `.sf(x)` = 1 − cdf (upper tail); `scipy.stats.t.ppf(0.975, df=9)` = the t critical value (2.262), like `qt(0.975, 9)`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-23-t1",
    "label": "One-sample t test: scipy.stats.ttest_1samp(x, popmean=)",
    "question": "",
    "code": "x  # the 10 draws from the Normal card (true mean = mu = 1.414)\n#> array([1.2695143 , 1.12311529, 2.91009268, 0.76627471, 2.18859549,\n#>        1.38884826, 2.08802236, 0.72848363, 1.53610331, 1.67234961])\nr = scipy.stats.ttest_1samp(x, popmean = mu)\nr\n#> TtestResult(statistic=np.float64(0.7134249768810796), pvalue=np.float64(0.4936659652958144), df=np.int64(9))\nr.statistic, r.pvalue, r.df\n#> (np.float64(0.7134249768810796), np.float64(0.4936659652958144), np.int64(9))\nr.confidence_interval()\n#> ConfidenceInterval(low=np.float64(1.082234660168593), high=np.float64(2.0520452682887833))\n# the t statistic by hand\nt = (x.mean() - mu) / (x.std(ddof = 1) / np.sqrt(10))\nt, 2 * scipy.stats.t.sf(abs(t), df = 9)\n#> (np.float64(0.7134249768810796), np.float64(0.4936659652958144))\nscipy.stats.ttest_1samp(x, popmean = 0).pvalue    # a wrong mean\n#> np.float64(4.5114707880104884e-05)",
    "comment": "**Question it answers:** could these 10 numbers come from a population whose mean is `popmean`? H0: population mean = 1.414.\n\n**Reading the result:**\n- `statistic` = t = (sample mean − popmean) / (s / √n) = 0.71. The by-hand line uses `x.std(ddof=1)`: the **n − 1** SD, R's `sd()`. NumPy's default `ddof=0` would give a wrong t.\n- `df` = n − 1 = 9.\n- `pvalue` = 0.49: if H0 were true, a t this far from 0 happens about half the time → **no evidence against H0**. Correct here: the data really came from mean √2.\n- `.confidence_interval()` → 1.08 to 2.05, which contains 1.414.\n- Testing `popmean=0` instead: p = 0.00005 → reject.\n\nHis slide shows t = −0.35, p = 0.74: different random draws, same conclusion.\n\n**R version:** `t.test(x, mu = sqrt(2))`, which prints all of this at once.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-23-t2",
    "label": "Two-sample t test: scipy.stats.ttest_ind(x, x0) assumes equal variances (R does not)",
    "question": "",
    "code": "x0 = X.sample(shape = 10, rng = rng)      # a second sample, same distribution\nscipy.stats.ttest_ind(x, x0)\n#> TtestResult(statistic=np.float64(-0.09949217952425321), pvalue=np.float64(0.9218471923621747), df=np.float64(18.0))\nscipy.stats.ttest_ind(x, x0, equal_var = False)     # Welch: R's default\n#> TtestResult(statistic=np.float64(-0.09949217952425321), pvalue=np.float64(0.9218639424979039), df=np.float64(17.727769905104825))\n# a sample whose true mean is 1 higher\ny = scipy.stats.Normal(mu = mu + 1, sigma = sigma).sample(10, rng = rng)\nscipy.stats.ttest_ind(x, y)\n#> TtestResult(statistic=np.float64(-3.408020492066378), pvalue=np.float64(0.0031353129587185983), df=np.float64(18.0))",
    "comment": "**Question it answers:** do two groups have the same population mean? H0: μ₁ = μ₂. (His slide says \"assuming the same population mean\": that's the null hypothesis being tested.)\n\n**`df = 18.0` tells you which test ran:** n₁ + n₂ − 2 = 18 means the **pooled** (equal-variance) t test. That's SciPy's default, `equal_var=True`.\n\n**⚠ R does the opposite:** `t.test(x, x0)` is **Welch's** test by default (df = 17.73, not a whole number). To match R in Python: `equal_var=False`. To match SciPy in R: `t.test(x, x0, var.equal = TRUE)`. Here the p-values barely differ because the SDs are equal; with unequal spreads and group sizes they can differ a lot. If unsure, Welch is the safer choice.\n\n**Reading it:** x vs x0, p = 0.92: no evidence of different means (true: same distribution). x vs y (true means 1 apart), p = 0.003: reject H0.\n\nMy numbers differ from his slide (t = −0.38, p = 0.71) because the draws are random.\n\n`rng` here: `rng = np.random.default_rng(2102)`, created before `x` was drawn.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-23-ks",
    "label": "KS test: scipy.stats.ks_2samp(x, x0) compares whole distributions, not just means",
    "question": "",
    "code": "scipy.stats.ks_2samp(x, x0)\n#> KstestResult(statistic=np.float64(0.30000000000000004), pvalue=np.float64(0.7869297884777761), statistic_location=np.float64(1.2695143022770008), statistic_sign=np.int8(1))\n# same mean, 3 times the spread: the t test can't see it, KS can\nv = X.sample(200, rng = rng)\nw = scipy.stats.Normal(mu = mu, sigma = 3 * sigma).sample(200, rng = rng)\nscipy.stats.ttest_ind(v, w).pvalue\n#> np.float64(0.8255762041424324)\nscipy.stats.ks_2samp(v, w).pvalue\n#> np.float64(4.6128382074998843e-07)",
    "comment": "**Kolmogorov–Smirnov two-sample test.** H0: both samples come from the **same distribution** (same center, spread and shape).\n\n**How it works:** sort each sample and draw its empirical CDF (the fraction of values ≤ each point). `statistic` = the **biggest vertical gap** between the two curves (0.30 here: at 1.27, 30 percentage points more of one sample sits below it). `statistic_location` is where that gap is. A big gap → small p-value.\n\n**Here:** p = 0.79 → no evidence the distributions differ. (His slide also got 0.30 and 0.787: with n = 10 each, the gap can only take a few values.)\n\n**Why it's not the same as a t test:** the second example has equal means but SD 3 times larger. The t test (means only) gives p = 0.83; KS gives p < 0.000001. Use KS when the question is \"same distribution?\", the t test when it's \"same mean?\".\n\n**A large p-value never proves the samples are the same:** with 10 values each, neither test can detect small differences.\n\n**R version:** `ks.test(x, x0)`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-23-ar",
    "label": "Autoregressive model AR(1): AutoReg(data, lags=[1]).fit() on yearly sunspots",
    "question": "",
    "code": "import statsmodels.api as sm\nfrom statsmodels.tsa.ar_model import AutoReg\ndata = sm.datasets.sunspots.load_pandas().data['SUNACTIVITY']\ndata.shape\n#> (309,)\nres = AutoReg(data, lags = [1]).fit()\nres.conf_int()\n#>                        0          1\n#> const           4.720911  12.852972\n#> SUNACTIVITY.L1  0.760438   0.887136\nres.params\n#> const             8.786942\n#> SUNACTIVITY.L1    0.823787\n#> dtype: float64\nalpha, rho = res.params\nalpha / (1 - rho), data.mean()     # long-run mean vs. sample mean\n#> (np.float64(49.865527882208795), np.float64(49.75210355987054))\nres.nobs\n#> 308",
    "comment": "**The model (slides 9–10):**\n\n**Yₜ = μ(1 − ρ) + ρ·Yₜ₋₁ + εₜ**, where the intercept α = μ(1 − ρ)\n\n\"A regression where the only predictor is the **lagged** (previous) value of the outcome.\" ρ says how much of last year carries over: 0 = no memory, near 1 = strong memory.\n\n**The data:** yearly sunspot counts 1700–2008, built into statsmodels (no download). `['SUNACTIVITY']` picks the column as a Series.\n\n[![Sunspots 1700-2008 and this year vs. last year with the AR(1) line](files/plots/lec23-sunspots-ar1.png)](files/plots/lec23-sunspots-ar1.png)\n\n**Reading the output:**\n- `AutoReg(data, lags=[1])` sets up the model (`lags=[1]`: use 1 year back; `lags=2` would use 1 and 2). `.fit()` estimates it. You call `.conf_int()` on the **fit**, not the model.\n- `SUNACTIVITY.L1` = ρ̂ = **0.82**, 95% CI 0.76 to 0.89: strongly positive, so a high year is usually followed by a high year. The CI excludes 0.\n- `const` = α̂ = 8.79. Solve α = μ(1 − ρ) for μ: 8.79 / (1 − 0.82) = **49.9**, close to the sample mean 49.8.\n- `nobs` = 308: the first year has no previous year, so it's dropped.\n\n**\"Stronger assumptions about the error term, but iid normal satisfies them\":** the ε's must be unrelated over time; independent normal noise qualifies.\n\n**R version:** `arima(y, order = c(1, 0, 0))`, or `lm(y[-1] ~ y[-length(y)])`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-23-arols",
    "label": "AR(1) is just OLS on the lagged column: check it with .shift(1) and smf.ols",
    "question": "",
    "code": "import pandas as pd\nimport statsmodels.formula.api as smf\ndf = pd.DataFrame({'y': data, 'ylag': data.shift(1)}).dropna()\nsmf.ols('y ~ ylag', data = df).fit().params\n#> Intercept    8.786942\n#> ylag         0.823787\n#> dtype: float64\nres.bse                     # AutoReg standard errors\n#> const             2.074544\n#> SUNACTIVITY.L1    0.032321\n#> dtype: float64\nres.predict(start = len(data), end = len(data) + 2)    # forecast 2009-2011\n#> 309    11.175925\n#> 310    17.993526\n#> 311    23.609779\n#> dtype: float64\nAutoReg(data, lags = 2).fit().params.round(4)\n#> const             14.9071\n#> SUNACTIVITY.L1     1.3918\n#> SUNACTIVITY.L2    -0.6903\n#> dtype: float64",
    "comment": "**Why this card:** to see that slide 9's \"like a regression\" is literal.\n\n- `data.shift(1)` moves every value down one row: row t holds Y from year t − 1 (R: `dplyr::lag(y)`). The first row becomes NaN, `.dropna()` removes it → the same 308 years.\n- OLS of `y` on `ylag` gives **exactly** the same coefficients (8.787, 0.824). The confidence intervals differ in the 2nd decimal: AutoReg uses normal (z) intervals, OLS uses t.\n\n**Forecasting:** `.predict(start=, end=)` past the end of the data. The last value is 2.9 (2008), so 2009 = 8.79 + 0.82 × 2.9 = 11.2, then each forecast feeds the next, drifting toward the long-run mean 49.9.\n\n**AR(2):** `lags=2` adds Y two years back. The negative L2 coefficient (−0.69) captures the up-and-down sunspot cycle that AR(1) can't. Not in the slides.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-23-lm",
    "label": "Linear models: y = Xβ + ε, and which Python library to use",
    "question": "",
    "code": "import numpy as np\n# n = 5 observations, p = 3 columns (intercept, x0, x1)\nX = np.array([[1, 1,  0.01], [1, 2, -0.01], [1, 3, 0.25], [1, 4, -4.1], [1, 5, 0.]])\ny = np.array([-1.5, 0., 3.6, 1.3, -2.])\nX.shape, y.shape\n#> ((5, 3), (5,))\nbeta = np.linalg.solve(X.T @ X, X.T @ y)     # least squares by hand\nbeta\n#> array([ 0.31290976, -0.07910564, -0.26546384])",
    "comment": "**Slide 11 in words:**\n\n**y = Xβ + ε = β₀ + β₁x₁ + β₂x₂ + … + βₚxₚ + ε**\n\n- **y**: the outcome, n numbers (one per row).\n- **X**: the **design matrix**, n rows × p columns, p ≤ n. A column of 1s gives the intercept β₀.\n- **β**: p coefficients. **ε**: n errors.\n\nOLS picks the β that makes the squared errors smallest; the formula is β̂ = (XᵀX)⁻¹Xᵀy, which is what `np.linalg.solve` computes (`@` = matrix multiply, `.T` = transpose, Py 16). You never do this by hand: the libraries do it and add standard errors.\n\n**Slide 12, which library:**\n- **statsmodels + patsy**: like R's `lm()`: formulas, `summary()` tables, p-values, CIs. Use for statistics questions.\n- **scikit-learn**: \"more Pythonic, less statistical\": `.fit()` / `.predict()`, no p-values. Built for prediction.\n\nThe coefficients here are on raw `x1`; the next cards standardize `x1`, which changes its coefficient (and the intercept) but not the fit.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-23-patsy",
    "label": "Patsy: patsy.dmatrices('y ~ x0 + standardize(x1)', data) builds y and X from an R formula",
    "question": "",
    "code": "import patsy\nimport pandas as pd\ndata = pd.DataFrame({'x0': [1, 2, 3, 4, 5],\n                     'x1': [0.01, -0.01, 0.25, -4.1, 0.],\n                     'y': [-1.5, 0., 3.6, 1.3, -2.]})\ny, X = patsy.dmatrices('y ~ x0 + standardize(x1)', data) # like R\ny.shape, X.shape\n#> ((5, 1), (5, 3))\nX.design_info.column_names\n#> ['Intercept', 'x0', 'standardize(x1)']\nnp.asarray(X)\n#> array([[ 1.        ,  1.        ,  0.46767499],\n#>        [ 1.        ,  2.        ,  0.45568332],\n#>        [ 1.        ,  3.        ,  0.61157498],\n#>        [ 1.        ,  4.        , -1.99661244],\n#>        [ 1.        ,  5.        ,  0.46167915]])\n((data.x1 - data.x1.mean()) / data.x1.std(ddof = 0)).values   # what standardize did\n#> array([ 0.46767499,  0.45568332,  0.61157498, -1.99661244,  0.46167915])",
    "comment": "**What `dmatrices` does:** turns an R-style formula plus a DataFrame into the two matrices of the model:\n- `y`: 5 × 1, the column left of `~`.\n- `X`: 5 × 3: an **`Intercept` column of 1s added automatically** (like R), `x0`, and `standardize(x1)`.\n- It returns **two things**, unpacked with `y, X = ...` (tuple unpacking, Py 15).\n\n**`standardize(x1)`** = (x1 − mean) / SD, so the new column has mean 0, SD 1. Useful when a predictor's units are weird (x1 has one big outlier, −4.1).\n\n**⚠ Not R's `scale()`:** patsy divides by the SD computed with **n** (`ddof=0`), R's `scale()` uses **n − 1**. The last line shows patsy's values match `ddof=0`. patsy also has a `scale()`, which is the same as its `standardize()`, still n. Consequence in the next cards.\n\n**Formula pieces you know from R:** `y ~ a + b`, `a:b` (interaction), `a * b`, `C(g)` for a categorical (R's `factor(g)`), `- 1` to drop the intercept, `np.log(x)` inside the formula.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-23-ols",
    "label": "Statsmodels: sm.OLS(y, X).fit() and reading results.summary()",
    "question": "",
    "code": "import statsmodels.api as sm\nmodel = sm.OLS(y, X)\nresults = model.fit()\nresults.params\n#> array([ 0.51731691, -0.07910564, -0.44274721])\nresults.summary()\n#>                             OLS Regression Results\n#> ==============================================================================\n#> Dep. Variable:                      y   R-squared:                       0.042\n#> Model:                            OLS   Adj. R-squared:                 -0.915\n#> Method:                 Least Squares   F-statistic:                   0.04431\n#> Date:                Mon, 14 Dec 2026   Prob (F-statistic):              0.958\n#> Time:                        11:46:22   Log-Likelihood:                -10.515\n#> No. Observations:                   5   AIC:                             27.03\n#> Df Residuals:                       2   BIC:                             25.86\n#> Df Model:                           2\n#> Covariance Type:            nonrobust\n#> ===================================================================================\n#>                       coef    std err          t      P>|t|      [0.025      0.975]\n#> -----------------------------------------------------------------------------------\n#> Intercept           0.5173      3.467      0.149      0.895     -14.401      15.436\n#> x0                 -0.0791      1.057     -0.075      0.947      -4.628       4.470\n#> standardize(x1)    -0.4427      1.495     -0.296      0.795      -6.876       5.990\n#> ==============================================================================\n#> Omnibus:                          nan   Durbin-Watson:                   1.653\n#> Prob(Omnibus):                    nan   Jarque-Bera (JB):                0.702\n#> Skew:                           0.875   Prob(JB):                        0.704\n#> Kurtosis:                       2.447   Cond. No.                         8.94\n#> ==============================================================================\n#>\n#> Notes:\n#> [1] Standard Errors assume that the covariance matrix of the errors is correctly specified.\n#> (with a ValueWarning: omni_normtest is not valid with less than 8 observations; 5 samples were given.)",
    "comment": "**Two steps, like every statsmodels model:** `sm.OLS(y, X)` *describes* the model (outcome first, then design matrix); `.fit()` *estimates* it and returns a results object.\n\n`results.params` here is a **plain array** with no names, because `y` and `X` came from patsy as matrices. The order is X's columns: intercept 0.517, x0 −0.079, standardize(x1) −0.443.\n\n**Reading the summary (same as R's `summary(lm)`):**\n- **coef**: β̂. **std err**: its uncertainty. **t** = coef / std err (0.5173 / 3.467 = 0.149). **P>|t|**: p-value for H0 β = 0. **[0.025 0.975]**: 95% CI.\n- **R-squared 0.042**: the model explains 4% of the variation in y. **Adj. R-squared −0.915**: penalized for using 2 predictors with only 5 rows; negative means worse than just the mean.\n- **Df Residuals 2** = n − p = 5 − 3. **Prob (F-statistic) 0.958**: no evidence that x0 and x1 together predict y.\n- Nothing is significant: every CI contains 0, every p > 0.79. With 5 rows that's expected.\n\nThe **warning** (and `nan` for Omnibus) is only because the normality test needs ≥ 8 rows. Not an error.\n\n**R version:** `summary(lm(y ~ x0 + scale(x1), data))` (its x1 coefficient differs a bit: next card).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-23-smf",
    "label": "The more R-like way: smf.ols('y ~ ...', data=data).fit() → named .params, .predict(), .resid",
    "question": "",
    "code": "import statsmodels.formula.api as smf\nresults = smf.ols('y ~ x0 + standardize(x1)', data=data).fit()\nresults.params\n#> Intercept          0.517317\n#> x0                -0.079106\n#> standardize(x1)   -0.442747\n#> dtype: float64\nresults.predict()\n#> array([ 0.23114948,  0.15735312,  0.00922688,  1.08488895, -0.08261843])\nresults.resid\n#> 0   -1.731149\n#> 1   -0.157353\n#> 2    3.590773\n#> 3    0.215111\n#> 4   -1.917382\n#> dtype: float64\nresults.rsquared, results.pvalues['x0'], results.conf_int().loc['x0'].tolist()\n#> (np.float64(0.042426616741264134), np.float64(0.9471633976852003), [-4.627800389645182, 4.469589113590451])\nresults.predict(pd.DataFrame({'x0': [6], 'x1': [0.5]}))     # a new row\n#> 0   -0.294456\n#> dtype: float64",
    "comment": "**One line instead of three:** formula + DataFrame + `.fit()`, the way you'd write `lm()` in R. Same numbers as `sm.OLS`, but everything comes back **labeled** (a Series indexed by term name), so `results.params['x0']` works.\n\n**The pieces:**\n- `.params`: coefficients (R `coef()`).\n- `.predict()` with nothing inside: fitted values for the data you fit on (R `fitted()`); `results.fittedvalues` is the same.\n- `.resid`: y − fitted (R `resid()`). Check: row 0 is −1.5 − 0.231 = −1.731.\n- `.rsquared`, `.pvalues`, `.bse` (std errors), `.conf_int()`: each piece of the summary table on its own, ready to use in code.\n- `.predict(new_df)`: predictions for new rows, R's `predict(fit, newdata)`. You give **raw** `x1`; patsy remembers the training mean and SD and standardizes 0.5 the same way.\n\n`smf` = `statsmodels.formula.api` (lowercase `ols`). `sm` = `statsmodels.api` (capital `OLS`, takes matrices).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-23-traps",
    "label": "Two regression traps: sm.OLS has no automatic intercept; patsy standardize ≠ R scale",
    "question": "",
    "code": "# 1. your own columns + sm.OLS: no intercept unless you add one\nsm.OLS(data.y, data[['x0', 'x1']]).fit().params\n#> x0    0.009254\n#> x1   -0.254854\n#> dtype: float64\nsm.OLS(data.y, sm.add_constant(data[['x0', 'x1']])).fit().params\n#> const    0.312910\n#> x0      -0.079106\n#> x1      -0.265464\n#> dtype: float64\n# 2. standardizing with n (patsy) vs n - 1 (R's scale)\nsmf.ols('y ~ x0 + scale(x1)', data=data).fit().params['scale(x1)']   # patsy's scale = standardize\n#> np.float64(-0.4427472097311122)\ndata['z'] = (data.x1 - data.x1.mean()) / data.x1.std()                 # n - 1, like R\nsmf.ols('y ~ x0 + z', data=data).fit().params['z']\n#> np.float64(-0.49500642890356167)",
    "comment": "**Trap 1, no intercept:** `sm.OLS` fits exactly the columns you give it. Slide 13 had an intercept only because `patsy.dmatrices` added one. With DataFrame columns, the first fit is forced through 0 and **all** coefficients change (x0 goes from −0.079 to +0.009). Fix: `sm.add_constant(X)` adds a `const` column of 1s. The formula versions (`smf.ols`, `dmatrices`) add it for you, like R.\n\n**Trap 2, standardizing:** patsy's `standardize()` and `scale()` both divide by the SD with **n** (pandas `.std(ddof=0)`). R's `scale()` and pandas' default `.std()` use **n − 1**. Standardized values are a constant factor apart (√(4/5)), so:\n- the coefficient changes: **−0.443** (patsy) vs **−0.495** (R);\n- t, p-values, R² and predictions are **identical**.\n\nIf your answer must match R output, standardize yourself with `.std()` (n − 1) or use `standardize(x1, ddof=1)`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-23-sklearn",
    "label": "scikit-learn version: LinearRegression().fit(X, y): same fit, no p-values",
    "question": "",
    "code": "from sklearn.linear_model import LinearRegression\nm = LinearRegression().fit(data[['x0', 'x1']], data['y'])\nm.intercept_, m.coef_\n#> (np.float64(0.31290975768046303), array([-0.07910564, -0.26546384]))\nm.score(data[['x0', 'x1']], data['y'])        # R-squared\n#> 0.042426616741264134\nm.predict(pd.DataFrame({'x0': [6], 'x1': [0.5]}))\n#> array([-0.2944563])",
    "comment": "**Not code from the slides**; slide 12 only names scikit-learn as the \"more Pythonic, less statistical\" option, and you installed it on slide 3. Here's what that means:\n\n- No formula: pass a DataFrame of predictors (`X`, **double** brackets so it stays 2-D) and the outcome (`y`) separately.\n- Intercept included by default (`fit_intercept=True`), unlike `sm.OLS`.\n- Same coefficients as `sm.OLS(... sm.add_constant(...))` and the same R² (0.042), and the same prediction as the `smf` card (−0.294).\n- **No standard errors, t, p-values or summary table.** For \"is this coefficient significant?\" use statsmodels.\n\nAttributes ending in `_` (`coef_`, `intercept_`) exist only after `.fit()`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-23-prac1",
    "label": "Practice 1 · translate R's d/p/q/r into scipy.stats",
    "question": "Write the Python for each R line. What does each return?",
    "code": "# (a) dpois(2, 3)     (b) ppois(2, 3)     (c) qnorm(0.975)\n# (d) rbinom(5, 1, 0.3)   (e) 1 - pnorm(130, 100, 15)\nscipy.stats.poisson.pmf(2, mu = 3)\n#> np.float64(0.22404180765538775)\nscipy.stats.poisson.cdf(2, mu = 3)\n#> np.float64(0.42319008112684364)\nscipy.stats.Normal().icdf(0.975)          # or scipy.stats.norm.ppf(0.975)\n#> np.float64(1.959963984540054)\nscipy.stats.bernoulli.rvs(p = 0.3, size = 5, random_state = 1)\n#> array([0, 1, 0, 0, 0])\n1 - scipy.stats.Normal(mu = 100, sigma = 15).cdf(130)   # or norm.sf(130, loc=100, scale=15)\n#> np.float64(0.02275013194817921)",
    "comment": "- **d** → `.pmf` (discrete) / `.pdf` (continuous); **p** → `.cdf`; **q** → `.ppf` (old) / `.icdf` (`Normal`); **r** → `.rvs(size=)` / `.sample(shape=)`.\n- (c) `Normal()` with no arguments is the **standard** normal (mean 0, SD 1), like `qnorm`'s defaults.\n- (d) `rbinom(n, 1, p)` is n Bernoulli trials; your 0s and 1s will differ unless you use the same `random_state`.\n- (e) 130 is 2 SDs above 100 → upper tail ≈ 2.3%. `.sf()` (\"survival function\") = 1 − cdf.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-23-prac2",
    "label": "Practice 2 · t test and KS test on the tips data: do smokers tip differently?",
    "question": "(a) Test whether the mean tip differs between smokers and non-smokers, the way R's t.test would. (b) Run a KS test too. What do you conclude?",
    "code": "import pandas as pd, scipy.stats\ntips = pd.read_csv('files/tips.csv')\ntips.groupby('smoker').tip.agg(['mean', 'std', 'size'])\n#>             mean       std  size\n#> smoker\n#> No      2.991854  1.377190   151\n#> Yes     3.008710  1.401468    93\na = tips.loc[tips.smoker == 'Yes', 'tip']\nb = tips.loc[tips.smoker == 'No', 'tip']\nscipy.stats.ttest_ind(a, b, equal_var = False)\n#> TtestResult(statistic=np.float64(0.09184420123861653), pvalue=np.float64(0.9269174486592786), df=np.float64(192.26340852641283))\nscipy.stats.ks_2samp(a, b)\n#> KstestResult(statistic=np.float64(0.07156590472121338), pvalue=np.float64(0.9025966039492076), statistic_location=np.float64(2.83), statistic_sign=np.int8(-1))",
    "comment": "**(a)** Split with `.loc[condition, 'tip']` (Py 18), then `ttest_ind`. Welch (`equal_var=False`) matches R's `t.test(tip ~ smoker, data = tips)`; the pooled version gives p = 0.927 too, since the SDs are almost equal.\n\n**(b)** p = 0.93 and p = 0.90: **no evidence** that smokers and non-smokers tip differently, in mean or in distribution. Mean tips $3.01 vs $2.99.\n\n**Careful wording:** \"no evidence of a difference\", not \"they tip the same\". \n\nThe `tips.csv` here is the same file as Py 18 (in `files/`).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-23-prac3",
    "label": "Practice 3 · regression on tips: smf.ols('tip ~ total_bill + size')",
    "question": "(a) Interpret the total_bill and size coefficients. (b) Are they significant at 5%? (c) Predict the tip for a $30 bill and a party of 2.",
    "code": "m = smf.ols('tip ~ total_bill + size', data = tips).fit()\nm.params.round(4)\n#> Intercept     0.6689\n#> total_bill    0.0927\n#> size          0.1926\n#> dtype: float64\nm.rsquared.round(3)\n#> np.float64(0.468)\nm.pvalues.round(4)\n#> Intercept     0.0006\n#> total_bill    0.0000\n#> size          0.0249\n#> dtype: float64\nm.conf_int().round(3)\n#>                 0      1\n#> Intercept   0.288  1.050\n#> total_bill  0.075  0.111\n#> size        0.025  0.361\nm.predict(pd.DataFrame({'total_bill': [30], 'size': [2]}))\n#> 0    3.83554\n#> dtype: float64",
    "comment": "**(a)** Holding party size fixed, each extra **$1 of bill → 9.3¢ more tip**; each extra person (same bill) → 19¢ more. R² = 0.47: bill and size explain about half the variation in tips.\n\n**(b)** Both p < 0.05 (bill p < 0.0001, size p = 0.025) and neither CI contains 0 → both are significant.\n\n**(c)** 0.669 + 0.0927 × 30 + 0.1926 × 2 = **$3.84**. `.predict` needs a DataFrame with the **same column names** as the formula.\n\n**R:** `m <- lm(tip ~ total_bill + size, data = tips); coef(m); summary(m); predict(m, data.frame(total_bill = 30, size = 2))`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "py-23-prac4",
    "label": "Practice 4 · predict the output: intercepts, df and the two SciPy styles",
    "question": "Without running: what does each line return, or what goes wrong?",
    "code": "# (a)\nsm.OLS(tips.tip, tips[['total_bill', 'size']]).fit().params.index.tolist()\n#> ['total_bill', 'size']\n# (b)\nscipy.stats.ttest_ind(a, b).df\n#> np.float64(242.0)\n# (c)\nscipy.stats.poisson.mean(mu = 4) == scipy.stats.poisson.var(mu = 4)\n#> np.True_\n# (d)\nscipy.stats.Normal(mu = 0, sigma = 1).sample(size = 3)\n#> TypeError: UnivariateDistribution.sample() got an unexpected keyword argument 'size'",
    "comment": "- **(a)** Only `['total_bill', 'size']`: `sm.OLS` with your own columns has **no intercept**. Add `sm.add_constant(...)` or use `smf.ols`.\n- **(b)** 242 = 93 + 151 − 2: the default `ttest_ind` is the pooled test. Welch would give a non-whole df (192.3).\n- **(c)** `True`: for a Poisson, mean = variance = μ.\n- **(d)** Error: the **new** `Normal` uses `shape=`, not `size=` (that's `.rvs` in the old style).",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "py-24": {
  "type": "py",
  "num": "24",
  "title": "Review: linear models with patsy and statsmodels, plus a map of what to review for the final",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "review",
   "final exam",
   "patsy",
   "dmatrices",
   "standardize",
   "statsmodels",
   "sm.OLS",
   "smf.ols",
   "formula",
   "lm",
   "summary",
   "params",
   "predict",
   "resid",
   "std err",
   "t statistic",
   "p-value",
   "confidence interval",
   "R-squared",
   "missing values",
   "Uris 326"
  ],
  "pdfs": [
   {
    "name": "Lecture24 slides - Review.html",
    "size": 3470477,
    "type": "text/html"
   }
  ],
  "notes": "Professor Goodrich's slides **Lecture24.html** (\"UN2102: Review\").\n\n**There is no new code in this lecture.** Slides 3 to 6 repeat the last four slides of Lecture 23: patsy, `sm.OLS`, the summary table and `smf.ols`, with the same five rows of data. Py 23 explains them in full. The cards here are the short version, plus one problem that the slides don't mention.\n\n**Final exam (slide 2):** Monday, December 21, 8:30 AM, in **Uris 326**, not Chandler. Make sure you can plug in at the tables without blocking other people: [photos of the Uris classrooms](https://registrar.columbia.edu/content/uris-classroom-information-and-photos). Recitation is happening this week.\n\n**How to use this page:** do **Quiz 24** first. It covers everything from Py 14 to Py 24 on new data. Then go back only to the lectures you missed:\n\n| If you missed | Review | What it tests |\n|---|---|---|\n| 1, 2, 3 | Py 15, Py 16, Py 20 | dictionaries, copies, loops, functions, `raise` |\n| 4 | Py 16 | NumPy masks, `axis=` |\n| 5, 6, 7 | Py 18 | missing values, new columns, `.loc` with `.idxmax()` |\n| 8, 9 | Py 21 | `pivot_table`, `melt` |\n| 10 | Py 19 | scatterplots |\n| 11 | Py 22 | nested lists and dicts to one row each |\n| 12, 13 | Py 21, Rec 12 | `groupby`, `merge` |\n| 14, 15 | Py 23 | tests, the normal distribution |\n| 16 to 20 | Py 24, Py 23 | patsy, `sm.OLS`, `smf.ols`, reading the summary |",
  "takeaways": [
   "Final exam: Monday Dec 21, 8:30 AM, Uris 326 (not Chandler). Check that you can reach an outlet.",
   "y, X = patsy.dmatrices('y ~ x0 + standardize(x1)', data): one formula string, then the DataFrame. Returns two things and adds the Intercept column.",
   "sm.OLS(y, X).fit(): outcome first, then the matrix. Results are on the fitted object, not on the model.",
   "smf.ols('y ~ x0 + x1', data=data).fit() is R's lm(): intercept included, results have names.",
   "Summary table: t = coef / std err; Df Residuals = observations − coefficients, counting the intercept; significant at 5% ⇔ p < 0.05 ⇔ the 95% interval leaves out 0.",
   ".predict() = fitted values, .predict(new_df) = new rows with the raw values, .resid = y − fitted.",
   "standardize() in a formula with missing values drops every row. Use .dropna() first and check X.shape."
  ],
  "updatedAt": "2026-12-17T17:30:00Z",
  "chunks": [
   {
    "id": "py-24-patsy",
    "label": "Patsy: from an R-style formula to the matrices y and X",
    "question": "",
    "code": "import patsy\nimport pandas as pd\n\ndata = pd.DataFrame({'x0': [1, 2, 3, 4, 5],\n                     'x1': [0.01, -0.01, 0.25, -4.1, 0.],\n                     'y': [-1.5, 0., 3.6, 1.3, -2.]})\ny, X = patsy.dmatrices('y ~ x0 + standardize(x1)', data) # like R\nX.shape\n#> (5, 3)\nX.design_info.column_names\n#> ['Intercept', 'x0', 'standardize(x1)']",
    "comment": "**Slide 3.** A regression needs two things: the outcome **y** (5 numbers) and the design matrix **X** (one row per observation, one column per coefficient). `dmatrices` builds both from a formula.\n\n- Left of `~` is the outcome, right of it are the predictors, as in R's `lm()`.\n- The column names are in quotes inside **one** string. The DataFrame comes second.\n- X has **3** columns for 2 predictors, because patsy adds the `Intercept` column of 1s.\n- `standardize(x1)` is (x1 − mean) / SD, with the SD dividing by n.\n- It returns two things, so write `y, X =`.\n\nThe last two lines aren't on the slide. They're how you check what you built.\n\n*More detail: Py 23 → Patsy.*",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-24-ols",
    "label": "Statsmodels: sm.OLS(y, X), then .fit()",
    "question": "",
    "code": "import statsmodels.api as sm\nmodel = sm.OLS(y, X)\nresults = model.fit()\nresults.params\n#> array([ 0.51731691, -0.07910564, -0.44274721])",
    "comment": "**Slide 4.** Two steps:\n\n1. `sm.OLS(y, X)` describes the model. The outcome comes **first**. Nothing is estimated yet.\n2. `.fit()` estimates it. Everything you want (`.params`, `.summary()`) is on `results`, not on `model`.\n\nThe three numbers have no names. They follow the columns of X: intercept 0.517, x0 −0.079, standardized x1 −0.443.\n\n**⚠** `sm.OLS` has an intercept here only because patsy made that column. With your own columns, add it with `sm.add_constant(X)`.\n\n*More detail: Py 23 → Statsmodels; Two regression traps.*",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-24-summary",
    "label": "Summaries of OLS: check every column of the table yourself",
    "question": "",
    "code": "results.params / results.bse             # t = coef / std err\n#> array([ 0.14919654, -0.07482676, -0.29613541])\nresults.pvalues                          # P>|t|\n#> array([0.89508435, 0.9471634 , 0.79504586])\nresults.conf_int()                       # [0.025  0.975]\n#> array([[-14.40149453,  15.43612836],\n#>        [ -4.62780039,   4.46958911],\n#>        [ -6.87557302,   5.9900786 ]])\nresults.rsquared, results.df_resid\n#> (np.float64(0.042426616741264134), np.float64(2.0))",
    "comment": "**Slide 5** shows `results.summary()`. These lines give the same numbers one piece at a time (the full table is in Py 23).\n\n| In the table | What it is | Here |\n|---|---|---|\n| `coef` | the estimate | x0: −0.0791 |\n| `std err` | how uncertain the estimate is | 1.057 |\n| `t` | coef / std err | −0.0791 / 1.057 = −0.075 |\n| `P>\\|t\\|` | p-value for \"the true coefficient is 0\" | 0.947 |\n| `[0.025  0.975]` | 95% confidence interval | −4.628 to 4.470 |\n| `R-squared` | share of the variation in y that the model accounts for | 0.042 |\n| `Df Residuals` | observations − coefficients | 5 − 3 = 2 |\n\n**What it says:** nothing is significant. Every p-value is above 0.05, and every interval contains 0. With 5 observations and 3 coefficients that's no surprise, and the adjusted R² is even negative (−0.915).\n\n`nan` for Omnibus only means that test needs at least 8 observations.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-24-smf",
    "label": "The more R-like way: smf.ols(formula, data=data).fit()",
    "question": "",
    "code": "import statsmodels.formula.api as smf\nresults = smf.ols('y ~ x0 + standardize(x1)', data=data).fit()\nresults.params\n#> Intercept          0.517317\n#> x0                -0.079106\n#> standardize(x1)   -0.442747\n#> dtype: float64\nresults.predict()\n#> array([ 0.23114948,  0.15735312,  0.00922688,  1.08488895, -0.08261843])\nresults.resid\n#> 0   -1.731149\n#> 1   -0.157353\n#> 2    3.590773\n#> 3    0.215111\n#> 4   -1.917382\n#> dtype: float64\nnp.allclose(data.y - results.predict(), results.resid)   # y - fitted\n#> True",
    "comment": "**Slide 6.** The formula and the DataFrame go straight into `smf.ols`, so you don't need patsy or X. Same estimates as `sm.OLS`, now with names.\n\n| | `sm.OLS(y, X)` | `smf.ols(formula, data=)` |\n|---|---|---|\n| import | `statsmodels.api as sm` | `statsmodels.formula.api as smf` |\n| name | capital `OLS` | lowercase `ols` |\n| you give it | two matrices | a formula and a DataFrame |\n| intercept | only if X has one | added for you |\n| `.params` | array without names (from patsy matrices) | Series with names |\n\n- `.predict()` with nothing inside gives the fitted values.\n- `.resid` is y − fitted, one per row (the only output shown on the slide).\n\n**Which to use:** `smf.ols`, unless the question asks for the matrices.\n\n*More detail: Py 23 → The more R-like way.*",
    "key": true,
    "lang": "python"
   },
   {
    "id": "py-24-nan",
    "label": "Watch out: standardize() in a formula with missing values",
    "question": "",
    "code": "import numpy as np\nd = pd.DataFrame({'y': [1., 2., 3., 5.], 'x': [1., 2., np.nan, 5.]})\npatsy.dmatrices('y ~ x', d)[1].shape                 # drops the 1 bad row\n#> (3, 2)\npatsy.dmatrices('y ~ standardize(x)', d)[1].shape    # drops ALL the rows\n#> (0, 2)\nsmf.ols('y ~ standardize(x)', data=d).fit()\n#> ValueError: zero-size array to reduction operation maximum which has no identity\nsmf.ols('y ~ standardize(x)', data=d.dropna()).fit().params.round(3)\n#> Intercept         2.667\n#> standardize(x)    1.700\n#> dtype: float64",
    "comment": "**Not on the slides.** I found it while testing Quiz 24 on real data.\n\nHis example has no missing values. If yours does, a plain formula drops only the incomplete rows. With `standardize(x)`, the mean of `x` is `NaN`, so every standardized value is `NaN` and patsy drops **every** row. `dmatrices` gives no error, only 0 rows. `smf.ols` fails with a message about a \"zero-size array\" that never mentions missing values.\n\n**Fix:** `.dropna()` on the columns you use before the formula. Check `X.shape` after `dmatrices`.",
    "key": true,
    "lang": "python"
   }
  ]
 },
 "rec-10": {
  "type": "rec",
  "num": "10",
  "title": "Pandas: Series, DataFrames, .loc / .iloc, masks, missing values and label alignment",
  "date": "",
  "exams": [
   "Python Quiz"
  ],
  "topics": [
   "pandas",
   "series",
   "dataframe",
   "loc",
   "iloc",
   "slicing",
   "boolean mask",
   "isin",
   "copy",
   "new column",
   "reindex",
   "drop",
   "alignment",
   "fill_value",
   "isna",
   "fillna",
   "axis",
   "skipna",
   "count",
   "sort_values",
   "rank",
   "unique",
   "value_counts",
   "map",
   "apply",
   "corr"
  ],
  "pdfs": [
   {
    "name": "Recitation 10 - Pandas Data Structures and Basic Operations.html",
    "size": 73278,
    "type": "text/html"
   }
  ],
  "notes": "**Recitation 10** (\"Pandas: Data Structures and Basic Operations\"). One small table of 8 fictional students (section, study hours, two quiz scores, two missing values) used to practice everything you need on a pandas quiz: Series and DataFrames, `.loc` / `.iloc`, Boolean filters, new columns, missing values, summaries by column or row, sorting, `map` / `apply`, and how pandas **lines values up by label**. Every output below came from running the code.\n\n**The four ideas that trip people up:**\n1. `df[\"quiz_1\"]` is a Series; `df[[\"quiz_1\"]]` is a one-column DataFrame.\n2. `.loc` uses **labels** and its slices **include** the end; `.iloc` uses **positions** and its slices **exclude** the end.\n3. Combine conditions with `&`, `|`, `~` and parentheses, never `and` / `or`.\n4. Arithmetic between two Series matches **labels**, not positions. A label that's missing on one side gives `NaN`.\n\n**R ↔ pandas, from the handout:**\n\n| Operation | R | pandas |\n|---|---|---|\n| column as a vector | `df$quiz_1` | `df[\"quiz_1\"]` |\n| one-column table | `df[\"quiz_1\"]` | `df[[\"quiz_1\"]]` |\n| first row | `df[1, ]` | `df.iloc[0]` (Series) / `df.iloc[[0]]` (DataFrame) |\n| missing? | `is.na(x)` | `x.isna()` |\n| mean skipping NA | `mean(x, na.rm = TRUE)` | `x.mean()` (skips by default) |\n| counts | `table(x)` | `x.value_counts()` |\n\n**Defaults that differ from R:** pandas `mean()` **skips** missing values (R gives `NA` unless `na.rm = TRUE`), and Series arithmetic **aligns by label** (R adds by position).",
  "takeaways": [
   "df[\"col\"] → Series, shape (8,); df[[\"col\"]] → DataFrame, shape (8, 1).",
   ".loc[107, \"student\"] uses labels; .iloc[2, 0] uses positions. df.loc[0] is a KeyError when no row is labeled 0.",
   ".loc[104:110] includes 110; .iloc[1:3] excludes position 3.",
   "Masks: (cond1) & (cond2), (cond1) | (cond2), ~cond; .isin([...]) for 'is one of'.",
   "NaN >= 3 is False, so rows with missing values drop out of a filter.",
   "practice = df.copy() before changing columns; practice = df would change df too.",
   "Change some rows only: df.loc[mask, \"col\"] = new values.",
   "Series + Series lines up LABELS; labels on only one side give NaN. .add(other, fill_value=0) fills the gap; .reindex(index) keeps a chosen roster.",
   "Test missing with .isna() / .notna(), never == np.nan; .isna().sum() counts them.",
   "mean() skips NaN by default; skipna=False makes it NaN; .count() gives the non-missing count.",
   "axis=0 / \"index\" (default) → one result per column; axis=1 / \"columns\" → one result per row.",
   "sort_values(\"col\", ascending=False) keeps the original labels; sort_values([\"a\", \"b\"], ascending=[False, True]) breaks ties.",
   "rank(ascending=False): highest = 1, ties get the average rank (2.5).",
   ".map({\"AM\": \"Morning\"}) recodes values; df.apply(f, axis=\"columns\") passes each row to f."
  ],
  "updatedAt": "2026-11-14T20:00:00Z",
  "chunks": [
   {
    "id": "rec-10-series",
    "label": "1 · A Series: values with an index (student IDs)",
    "question": "",
    "code": "import numpy as np\nimport pandas as pd\nscores = pd.Series([60, 82, 75], index=[101, 104, 107], name=\"quiz_1\")\nprint(scores)\n#> 101    60\n#> 104    82\n#> 107    75\n#> Name: quiz_1, dtype: int64\nprint(scores.index.tolist())\n#> [101, 104, 107]\nprint(scores.loc[107])\n#> 75\nprint(scores + 5)\n#> 101    65\n#> 104    87\n#> 107    80\n#> Name: quiz_1, dtype: int64\nprint(scores >= 75)\n#> 101    False\n#> 104     True\n#> 107     True\n#> Name: quiz_1, dtype: bool",
    "comment": "A **Series** pairs each value with a **label** (here a student ID). `name=\"quiz_1\"` names the Series itself; it's not the index.\n\n- `scores.loc[107]` looks up the **label** 107 (Cam's score, 75). It is *not* position 107.\n- `scores + 5` and `scores >= 75` work on every value at once and **keep the labels**, like R's vectorized math.\n\n`.tolist()` turns the index into a plain Python list.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-10-df",
    "label": "1 · A DataFrame from a dict, with student IDs as the index",
    "question": "",
    "code": "df = pd.DataFrame({\n    \"student\": [\"Ari\", \"Bo\", \"Cam\", \"Dev\", \"Eli\", \"Fay\", \"Gia\", \"Han\"],\n    \"section\": [\"AM\", \"PM\", \"AM\", \"PM\", \"AM\", \"PM\", \"AM\", \"PM\"],\n    \"hours\": [2.0, 4.5, 3.0, 5.0, 1.5, 4.0, np.nan, 2.5],\n    \"quiz_1\": [60, 82, 75, 90, 55, 88, 70, 68],\n    \"quiz_2\": [68, 85, np.nan, 94, 64, 91, 78, 72]\n}, index=[101, 104, 107, 110, 113, 116, 119, 122])\ndf.index.name = \"student_id\"\nprint(df)\n#>            student section  hours  quiz_1  quiz_2\n#> student_id\n#> 101            Ari      AM    2.0      60    68.0\n#> 104             Bo      PM    4.5      82    85.0\n#> 107            Cam      AM    3.0      75     NaN\n#> 110            Dev      PM    5.0      90    94.0\n#> 113            Eli      AM    1.5      55    64.0\n#> 116            Fay      PM    4.0      88    91.0\n#> 119            Gia      AM    NaN      70    78.0\n#> 122            Han      PM    2.5      68    72.0\nprint(df.shape)\n#> (8, 5)\nprint(df.columns.tolist())\n#> ['student', 'section', 'hours', 'quiz_1', 'quiz_2']\nprint(df.head(2))\n#>            student section  hours  quiz_1  quiz_2\n#> student_id\n#> 101            Ari      AM    2.0      60    68.0\n#> 104             Bo      PM    4.5      82    85.0",
    "comment": "A dict of equal-length lists becomes a DataFrame: **keys → column names**, lists → columns (Py 17). `index=[...]` sets the row labels; `df.index.name = \"student_id\"` names that index.\n\n`np.nan` marks a missing value. Gia's hours and Cam's quiz 2 are missing, and `quiz_2` prints as decimals (`68.0`) because a column with `NaN` must be float.\n\nThe index (`student_id`) is **not** one of the 5 columns, so `.shape` is `(8, 5)`. Cam has **label** 107 and **position** 2.\n\n**Watch out:** all lists must have the same length, or you get `ValueError: All arrays must be of the same length`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-10-brackets",
    "label": "2 · df[\"quiz_1\"] (Series) vs df[[\"quiz_1\"]] (DataFrame)",
    "question": "",
    "code": "one_series = df[\"quiz_1\"]\none_column = df[[\"quiz_1\"]]\nprint(type(one_series).__name__, one_series.shape)\n#> Series (8,)\nprint(type(one_column).__name__, one_column.shape)\n#> DataFrame (8, 1)\nprint(df[[\"student\", \"quiz_1\"]].head(3))\n#>            student  quiz_1\n#> student_id\n#> 101            Ari      60\n#> 104             Bo      82\n#> 107            Cam      75",
    "comment": "The number of brackets decides what comes back:\n\n| Code | Returns | Shape | R |\n|---|---|---|---|\n| `df[\"quiz_1\"]` | Series | `(8,)` | `df$quiz_1` |\n| `df[[\"quiz_1\"]]` | DataFrame | `(8, 1)` | `df[\"quiz_1\"]` |\n| `df[[\"student\", \"quiz_1\"]]` | DataFrame | `(8, 2)` | `df[c(\"student\", \"quiz_1\")]` |\n\nThe inner brackets make a **list**; the outer ones select. Note the R and pandas meanings of single vs double brackets are **reversed**.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-10-locil",
    "label": "2 · .loc (labels) vs .iloc (positions), and slicing",
    "question": "",
    "code": "print(df.loc[107, \"student\"])\n#> Cam\nprint(df.iloc[2, 0])\n#> Cam\nprint(df.iloc[-1, 0])\n#> Han\nprint(df.loc[[101, 107], [\"student\", \"quiz_1\"]])\n#>            student  quiz_1\n#> student_id\n#> 101            Ari      60\n#> 107            Cam      75\nprint(df.loc[104:110, [\"student\", \"quiz_1\"]])   # label slice: 110 INCLUDED\n#>            student  quiz_1\n#> student_id\n#> 104             Bo      82\n#> 107            Cam      75\n#> 110            Dev      90\nprint(df.iloc[1:3, [0, 3]])                     # position slice: 3 EXCLUDED\n#>            student  quiz_1\n#> student_id\n#> 104             Bo      82\n#> 107            Cam      75",
    "comment": "Both take `[rows, columns]`:\n\n| Selection | Means |\n|---|---|\n| `df.loc[107, \"student\"]` | row **label** 107, column student |\n| `df.iloc[2, 0]` | row **position** 2, column position 0 |\n| `df.iloc[-1, 0]` | last row (negative counts from the end) |\n| `df.loc[[101, 107], [\"student\", \"quiz_1\"]]` | listed labels |\n| `df.loc[:, \"quiz_1\"]` | every row, one column |\n\n**Slices differ:** `.loc[104:110]` includes **both ends** (3 rows: 104, 107, 110). `.iloc[1:3]` stops **before** 3 (2 rows).\n\n**Watch out:** `df.loc[0]` is a **KeyError** here (no row is labeled 0); `df.iloc[0]` is the first row. If the table is re-sorted, `.loc[107]` still finds Cam, but `.iloc[2]` is whoever is third now.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-10-mask",
    "label": "3 · Filtering rows with a Boolean mask, &, | and .isin()",
    "question": "",
    "code": "mask = df[\"hours\"] >= 3\nprint(df.loc[mask, [\"student\", \"hours\"]])\n#>            student  hours\n#> student_id\n#> 104             Bo    4.5\n#> 107            Cam    3.0\n#> 110            Dev    5.0\n#> 116            Fay    4.0\nmask = (df[\"hours\"] >= 3) & (df[\"quiz_1\"] >= 80)\nprint(df.loc[mask, [\"student\", \"hours\", \"quiz_1\"]])\n#>            student  hours  quiz_1\n#> student_id\n#> 104             Bo    4.5      82\n#> 110            Dev    5.0      90\n#> 116            Fay    4.0      88\nis_morning = df[\"section\"].isin([\"AM\"])\nprint(df.loc[is_morning, [\"student\", \"section\"]])\n#>            student section\n#> student_id\n#> 101            Ari      AM\n#> 107            Cam      AM\n#> 113            Eli      AM\n#> 119            Gia      AM",
    "comment": "A comparison on a column gives a **True/False Series** (a *mask*); `.loc[mask]` keeps the True rows.\n\n| Operator | Means | Example |\n|---|---|---|\n| `&` | both | `(df[\"hours\"] >= 3) & (df[\"quiz_1\"] >= 80)` |\n| `\\|` | either | `(df[\"section\"] == \"AM\") \\| (df[\"quiz_1\"] >= 90)` |\n| `~` | not | `~(df[\"section\"] == \"AM\")` |\n| `.isin([...])` | is one of | `df[\"section\"].isin([\"AM\"])` (R `%in%`) |\n\nGia's hours are `NaN`, and **`NaN >= 3` is False**, so she's dropped from the first filter. Cam passes the hours test but not quiz 1 ≥ 80.\n\n**Watch out:** put **each condition in parentheses**. `df[\"hours\"] >= 3 & df[\"quiz_1\"] >= 80` runs `3 & df[\"quiz_1\"]` first and fails. And `and` / `or` raise `ValueError: The truth value of a Series is ambiguous`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-10-assign",
    "label": "4 · New columns, .copy(), and changing some rows with .loc",
    "question": "",
    "code": "practice = df.copy()\npractice[\"gain\"] = practice[\"quiz_2\"] - practice[\"quiz_1\"]\nprint(practice[[\"student\", \"quiz_1\", \"quiz_2\", \"gain\"]])\n#>            student  quiz_1  quiz_2  gain\n#> student_id\n#> 101            Ari      60    68.0   8.0\n#> 104             Bo      82    85.0   3.0\n#> 107            Cam      75     NaN   NaN\n#> 110            Dev      90    94.0   4.0\n#> 113            Eli      55    64.0   9.0\n#> 116            Fay      88    91.0   3.0\n#> 119            Gia      70    78.0   8.0\n#> 122            Han      68    72.0   4.0\npractice[\"adjusted_quiz_1\"] = practice[\"quiz_1\"]\nis_am = practice[\"section\"] == \"AM\"\npractice.loc[is_am, \"adjusted_quiz_1\"] = (\n    practice.loc[is_am, \"adjusted_quiz_1\"] + 2\n)\nprint(practice[[\"student\", \"section\", \"quiz_1\", \"adjusted_quiz_1\"]])\n#>            student section  quiz_1  adjusted_quiz_1\n#> student_id\n#> 101            Ari      AM      60               62\n#> 104             Bo      PM      82               82\n#> 107            Cam      AM      75               77\n#> 110            Dev      PM      90               90\n#> 113            Eli      AM      55               57\n#> 116            Fay      PM      88               88\n#> 119            Gia      AM      70               72\n#> 122            Han      PM      68               68",
    "comment": "- `practice[\"gain\"] = ...` adds a column computed from two others, every row at once. Cam's gain is `NaN` because one score is missing (anything + NaN = NaN).\n- `df.copy()` makes a **separate** table, so `df` is untouched. `practice = df` would just be a second name for the same table (Py 16, shallow copies).\n- `practice.loc[is_am, \"adjusted_quiz_1\"] = ...` changes **only the AM rows** of that column: the left side picks the cells, the right side computes the new values. R: `practice$adj[is_am] <- practice$adj[is_am] + 2`.\n\n**Watch out:** `practice[is_am][\"adjusted_quiz_1\"] = ...` (two separate brackets) does **not** change `practice`. Always do it in one `.loc[rows, col]`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-10-reindex",
    "label": "5 · .reindex() and .drop()",
    "question": "",
    "code": "reordered = df.reindex([122, 101, 125])\nprint(reordered[[\"student\", \"quiz_1\"]])\n#>            student  quiz_1\n#> student_id\n#> 122            Han    68.0\n#> 101            Ari    60.0\n#> 125            NaN     NaN\nwithout_hours = df.drop(columns=\"hours\")\nwithout_han = df.drop(index=122)\nprint(without_hours.columns.tolist())\n#> ['student', 'section', 'quiz_1', 'quiz_2']\nprint(without_han.shape)\n#> (7, 5)\nprint(df.shape)\n#> (8, 5)",
    "comment": "- `.reindex([labels])` returns rows **in that order**; a label that doesn't exist (125) becomes a row of `NaN`.\n- `.drop(columns=\"hours\")` removes a column; `.drop(index=122)` removes a row. Both return a **new** DataFrame: `df` still has shape `(8, 5)`.\n\nR: `df[, names(df) != \"hours\"]` and `df[rownames(df) != \"122\", ]`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-10-align",
    "label": "5 · Arithmetic matches labels: base + bonus, .add(fill_value=0), reindex",
    "question": "",
    "code": "base = df.loc[[101, 104, 107], \"quiz_1\"]\nbonus = pd.Series([3, 5, 2], index=[107, 101, 125])\nprint(base + bonus)\n#> student_id\n#> 101    65.0\n#> 104     NaN\n#> 107    78.0\n#> 125     NaN\n#> dtype: float64\nprint(base.add(bonus, fill_value=0))\n#> student_id\n#> 101    65.0\n#> 104    82.0\n#> 107    78.0\n#> 125     2.0\n#> dtype: float64\nroster_bonus = bonus.reindex(base.index)\nprint(base + roster_bonus.fillna(0))\n#> student_id\n#> 101    65.0\n#> 104    82.0\n#> 107    78.0\n#> dtype: float64",
    "comment": "**pandas adds by label, not by position.** 101 gets 60 + 5 = 65 and 107 gets 75 + 3 = 78, even though the bonuses were typed in a different order. The result has the **union** of labels: 104 (no bonus) and 125 (no base score) come out `NaN`.\n\n| Goal | Code |\n|---|---|\n| plain sum, NaN where a label is missing | `base + bonus` |\n| treat a missing side as 0 (keeps 125!) | `base.add(bonus, fill_value=0)` |\n| exactly the students in `base`, no bonus = 0 | `base + bonus.reindex(base.index).fillna(0)` |\n\n**Watch out:** this is the biggest R difference. R's `c(a = 1, b = 2) + c(b = 10, a = 20)` adds by **position** and gives a = 11, b = 22; pandas, matching labels, gives a = 21, b = 12.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-10-na",
    "label": "6 · Missing values: .isna(), .notna(), .isna().sum()",
    "question": "",
    "code": "print(df.loc[df[\"hours\"].isna(), [\"student\", \"hours\"]])\n#>            student  hours\n#> student_id\n#> 119            Gia    NaN\nprint(df[\"quiz_2\"].isna().sum())\n#> 1\nprint(df[\"quiz_2\"].notna().sum())\n#> 7\nprint(df[\"quiz_2\"] == np.nan)\n#> student_id\n#> 101    False\n#> 104    False\n#> 107    False\n#> 110    False\n#> 113    False\n#> 116    False\n#> 119    False\n#> 122    False\n#> Name: quiz_2, dtype: bool",
    "comment": "| pandas | Gives | R |\n|---|---|---|\n| `x.isna()` | True where missing | `is.na(x)` |\n| `x.notna()` | True where present | `!is.na(x)` |\n| `x.isna().sum()` | how many missing | `sum(is.na(x))` |\n| `df.isna().sum()` | missing per column | `colSums(is.na(df))` |\n| `x.fillna(0)` | replace missing | `x[is.na(x)] <- 0` |\n\n**Watch out:** `x == np.nan` is **always False**, even for missing values (last line). Always use `.isna()`. And don't fill a missing quiz with 0 unless a missing score really means zero.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-10-axis",
    "label": "6 · Summaries per column or per row: axis=, skipna=False, .count()",
    "question": "",
    "code": "quizzes = df[[\"quiz_1\", \"quiz_2\"]]\nprint(quizzes.mean())                         # one mean per column\n#> quiz_1    73.500000\n#> quiz_2    78.857143\n#> dtype: float64\nprint(quizzes.mean(axis=\"columns\"))           # one mean per student (row)\n#> student_id\n#> 101    64.0\n#> 104    83.5\n#> 107    75.0\n#> 110    92.0\n#> 113    59.5\n#> 116    89.5\n#> 119    74.0\n#> 122    70.0\n#> dtype: float64\nprint(quizzes.mean(axis=\"columns\", skipna=False))\n#> student_id\n#> 101    64.0\n#> 104    83.5\n#> 107     NaN\n#> 110    92.0\n#> 113    59.5\n#> 116    89.5\n#> 119    74.0\n#> 122    70.0\n#> dtype: float64\nprint(quizzes.count())\n#> quiz_1    8\n#> quiz_2    7\n#> dtype: int64",
    "comment": "| Argument | Collapses | Result | R |\n|---|---|---|---|\n| `axis=0` / `axis=\"index\"` (default) | the rows | one value **per column** | `colMeans(q, na.rm = TRUE)` |\n| `axis=1` / `axis=\"columns\"` | the columns | one value **per row** | `rowMeans(q, na.rm = TRUE)` |\n\npandas **skips `NaN` by default**: the quiz 2 mean (78.86) uses 7 scores, and Cam's row mean is 75 from his one score. `skipna=False` makes any row with a missing value `NaN` instead (R's default). `.count()` gives the non-missing count per column (8 and 7), the denominators of the means.\n\nOther summaries take the same arguments: `.sum()`, `.min()`, `.max()`, `.std()`, `.median()`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-10-sort",
    "label": "7 · sort_values(), rank(), unique(), value_counts()",
    "question": "",
    "code": "observed = df.loc[df[\"quiz_2\"].notna(), [\"student\", \"quiz_2\"]]\nprint(observed.sort_values(\"quiz_2\", ascending=False).head(3))\n#>            student  quiz_2\n#> student_id\n#> 110            Dev    94.0\n#> 116            Fay    91.0\n#> 104             Bo    85.0\ntied = pd.Series([88, 95, 88], index=[\"Ari\", \"Bo\", \"Cam\"])\nprint(tied.rank(ascending=False))\n#> Ari    2.5\n#> Bo     1.0\n#> Cam    2.5\n#> dtype: float64\nprint(df[\"section\"].unique())\n#> <StringArray>\n#> ['AM', 'PM']\n#> Length: 2, dtype: str\nprint(df[\"section\"].value_counts())\n#> section\n#> AM    4\n#> PM    4\n#> Name: count, dtype: int64",
    "comment": "| pandas | Does | R |\n|---|---|---|\n| `df.sort_values(\"col\")` | sort rows by a column | `df[order(df$col), ]` / `arrange()` |\n| `ascending=False` | largest first | `order(-x)` / `desc()` |\n| `sort_values([\"a\", \"b\"], ascending=[False, True])` | sort by a, ties by b | `arrange(desc(a), b)` |\n| `df.sort_index()` | sort by the labels | |\n| `x.rank(ascending=False)` | 1 = highest, ties averaged | `rank(-x)` |\n| `x.unique()` | distinct values | `unique(x)` |\n| `x.value_counts()` | counts, most common first | `table(x)` |\n\nSorting **keeps the original labels** (110, 116, 104): it doesn't renumber. `rank` doesn't reorder; Ari and Cam tie for 2nd/3rd and both get 2.5.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-10-map",
    "label": "8 · .map({...}) to recode, .apply(f, axis=\"columns\") for a row function",
    "question": "",
    "code": "section_names = df[\"section\"].map({\"AM\": \"Morning\", \"PM\": \"Afternoon\"})\nprint(section_names)\n#> student_id\n#> 101      Morning\n#> 104    Afternoon\n#> 107      Morning\n#> 110    Afternoon\n#> 113      Morning\n#> 116    Afternoon\n#> 119      Morning\n#> 122    Afternoon\n#> Name: section, dtype: str\ndef score_range(row):\n    return row.max() - row.min()\nranges = quizzes.apply(score_range, axis=\"columns\")\nprint(ranges)\n#> student_id\n#> 101    8.0\n#> 104    3.0\n#> 107    0.0\n#> 110    4.0\n#> 113    9.0\n#> 116    3.0\n#> 119    8.0\n#> 122    4.0\n#> dtype: float64",
    "comment": "- `Series.map(dict)` replaces each value using the dictionary (R: `recode()` or a named vector lookup). A value with no key becomes `NaN`.\n- `DataFrame.apply(f, axis=\"columns\")` passes **each row** (as a Series) to your function `f`; `axis=0` (default) passes each column. Here `f` returns the spread of a student's two scores.\n\nCam's range is 0 because `max()` and `min()` both skip his missing quiz 2 and see only 75; it doesn't mean his scores were equal.\n\n**Use apply only when you need a whole row at a time.** For simple math, `df[\"quiz_2\"] - df[\"quiz_1\"]` is clearer.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-10-corr",
    "label": "9 · Duplicate labels and .corr()",
    "question": "",
    "code": "marks = pd.Series([70, 80, 90], index=[\"lab\", \"lab\", \"exam\"])\nprint(marks.index.is_unique)\n#> False\nprint(marks.loc[\"lab\"])\n#> lab    70\n#> lab    80\n#> dtype: int64\ncomplete = quizzes.notna().all(axis=\"columns\")\nprint(complete.sum())\n#> 7\nprint(round(df[\"quiz_1\"].corr(df[\"quiz_2\"]), 4))\n#> 0.9922",
    "comment": "- An index **can repeat** labels; `.loc[\"lab\"]` then returns **all** matches (a Series, not one number). `.index.is_unique` checks.\n- `x.corr(y)` is Pearson correlation (R `cor(x, y, use = \"complete.obs\")`): it lines the two up by label and uses only the 7 pairs where both are present. `.notna().all(axis=\"columns\")` is True for complete rows.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-10-report",
    "label": "11 · Worked example: a report of quiz improvements",
    "question": "",
    "code": "report = df.copy()\nreport[\"gain\"] = report[\"quiz_2\"] - report[\"quiz_1\"]\nkeep = report[\"quiz_2\"].notna() & (report[\"gain\"] >= 5)\nreport = report.loc[keep, [\"student\", \"section\", \"gain\"]]\nreport = report.sort_values(\n    [\"gain\", \"student\"], ascending=[False, True]\n)\nprint(report)\n#>            student section  gain\n#> student_id\n#> 113            Eli      AM   9.0\n#> 101            Ari      AM   8.0\n#> 119            Gia      AM   8.0",
    "comment": "The whole recitation in five lines, the shape most quiz questions take:\n\n1. **copy** the table,\n2. **compute** a new column,\n3. build a **mask** (combined with `&`),\n4. **select** rows and columns with `.loc[mask, [cols]]`,\n5. **sort**, breaking ties by name.\n\nR (tidyverse): `df |> mutate(gain = quiz_2 - quiz_1) |> filter(!is.na(quiz_2), gain >= 5) |> select(student, section, gain) |> arrange(desc(gain), student)`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-10-ex1",
    "label": "Exercise 1 · Selecting and summarizing quiz scores",
    "question": "Using df: (a) which student IDs do df.loc[107:116] and df.iloc[2:5] return, and why do they differ? (b) Select PM students with Quiz 2 ≥ 80, keep student, quiz_1, quiz_2, sorted by Quiz 2 from highest. Store it as selected. (c) Find the mean Quiz 2 among them.",
    "code": "print(df.loc[107:116].index.tolist())\n#> [107, 110, 113, 116]\nprint(df.iloc[2:5].index.tolist())\n#> [107, 110, 113]\neligible = (df[\"section\"] == \"PM\") & (df[\"quiz_2\"] >= 80)\nselected = df.loc[eligible, [\"student\", \"quiz_1\", \"quiz_2\"]]\nselected = selected.sort_values(\"quiz_2\", ascending=False)\nprint(selected)\n#>            student  quiz_1  quiz_2\n#> student_id\n#> 110            Dev      90    94.0\n#> 116            Fay      88    91.0\n#> 104             Bo      82    85.0\nprint(selected[\"quiz_2\"].mean())\n#> 90.0",
    "comment": "(a) The **label** slice includes both ends: 107, 110, 113, 116 (4 rows). The **position** slice 2:5 is positions 2, 3, 4: 107, 110, 113 (3 rows).\n\n(b, c) Dev 94, Fay 91, Bo 85; mean (94 + 91 + 85) / 3 = **90**.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-10-ex2",
    "label": "Exercise 2 · Matching bonuses to student IDs",
    "question": "exercise_scores = pd.Series([72, 84, 66], index=[201, 204, 207]) and exercise_bonus = pd.Series([4, 3, 2], index=[207, 201, 210]). Predict exercise_scores + exercise_bonus. Then compute adjusted scores for exactly the students in exercise_scores (missing bonus = 0, original order). Why doesn't .add(..., fill_value=0) alone do this?",
    "code": "exercise_scores = pd.Series([72, 84, 66], index=[201, 204, 207])\nexercise_bonus = pd.Series([4, 3, 2], index=[207, 201, 210])\nprint(exercise_scores + exercise_bonus)\n#> 201    75.0\n#> 204     NaN\n#> 207    70.0\n#> 210     NaN\n#> dtype: float64\naligned_bonus = exercise_bonus.reindex(exercise_scores.index)\nadjusted_scores = exercise_scores + aligned_bonus.fillna(0)\nprint(adjusted_scores)\n#> 201    75.0\n#> 204    84.0\n#> 207    70.0\n#> dtype: float64\nprint(exercise_scores.add(exercise_bonus, fill_value=0))\n#> 201    75.0\n#> 204    84.0\n#> 207    70.0\n#> 210     2.0\n#> dtype: float64",
    "comment": "Plain `+` matches IDs: 201 → 72 + 3 = 75, 207 → 66 + 4 = 70; 204 and 210 appear on only one side → `NaN`.\n\n`reindex` to the score roster, then `fillna(0)`: 75, 84, 70. `add(fill_value=0)` also keeps student **210** (value 2), who isn't on the roster.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-10-p1-prac",
    "label": "Practice: a problem just like it (Exercise 1 · filter, select, sort)",
    "question": "Using df, list AM students who studied at least 2 hours, showing student, hours and quiz_1, sorted by quiz_1 from lowest to highest. Then give their mean quiz_1 and how many there are.",
    "code": "am = df.loc[(df[\"section\"] == \"AM\") & (df[\"hours\"] >= 2), [\"student\", \"hours\", \"quiz_1\"]]\nam = am.sort_values(\"quiz_1\")\nprint(am)\n#>            student  hours  quiz_1\n#> student_id\n#> 101            Ari    2.0      60\n#> 107            Cam    3.0      75\nprint(am[\"quiz_1\"].mean(), am.shape[0])\n#> 67.5 2",
    "comment": "Same steps as Exercise 1: mask with `&` and parentheses, `.loc[mask, [cols]]`, `sort_values`. Gia (hours NaN) and Eli (1.5 hours) drop out.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-10-p2-prac",
    "label": "Practice: a problem just like it (Exercise 2 · label alignment)",
    "question": "hw = pd.Series([90, 75, 88], index=['Ari', 'Bo', 'Cam']) and late = pd.Series([5, 10], index=['Cam', 'Dev']) (points lost). Predict hw - late. Then compute final scores for exactly Ari, Bo and Cam, where no late entry means 0 points lost.",
    "code": "hw = pd.Series([90, 75, 88], index=[\"Ari\", \"Bo\", \"Cam\"])\nlate = pd.Series([5, 10], index=[\"Cam\", \"Dev\"])\nprint(hw - late)\n#> Ari     NaN\n#> Bo      NaN\n#> Cam    83.0\n#> Dev     NaN\n#> dtype: float64\nprint(hw - late.reindex(hw.index).fillna(0))\n#> Ari    90.0\n#> Bo     75.0\n#> Cam    83.0\n#> dtype: float64",
    "comment": "Subtraction lines up names: only Cam is on both sides (88 − 5 = 83); Ari, Bo and Dev get `NaN`. Reindexing `late` to `hw`'s names and filling with 0 keeps exactly the roster: 90, 75, 83.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-10-p3-prac",
    "label": "Practice: a problem just like it (Sections 6 and 8 · row summaries and map)",
    "question": "Make a column best with each student's higher quiz score (skip missing), and a column level that maps section AM to 'early' and PM to 'late'. Then count the students in each level whose best score is at least 80.",
    "code": "p = df.copy()\np[\"best\"] = p[[\"quiz_1\", \"quiz_2\"]].max(axis=\"columns\")\np[\"level\"] = p[\"section\"].map({\"AM\": \"early\", \"PM\": \"late\"})\nprint(p[[\"student\", \"best\", \"level\"]])\n#>            student  best  level\n#> student_id\n#> 101            Ari  68.0  early\n#> 104             Bo  85.0   late\n#> 107            Cam  75.0  early\n#> 110            Dev  94.0   late\n#> 113            Eli  64.0  early\n#> 116            Fay  91.0   late\n#> 119            Gia  78.0  early\n#> 122            Han  72.0   late\nprint(p.loc[p[\"best\"] >= 80, \"level\"].value_counts())\n#> level\n#> late    3\n#> Name: count, dtype: int64",
    "comment": "`max(axis=\"columns\")` gives one value per row and skips Cam's missing quiz. `.map(dict)` recodes; `.value_counts()` on the filtered column counts per level. Three PM students (Bo, Dev, Fay) reach 80; Han's best is 72, and no AM student gets there.",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "rec-12": {
  "type": "rec",
  "num": "12",
  "title": "Joins and reshaping in pandas: concat, merge (audit with indicator / validate), pivot, pivot_table, melt and mean gain by section",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "concat",
   "assign",
   "ignore_index",
   "duplicated",
   "keep=False",
   "multiindex",
   "set_index",
   "reset_index",
   "xs",
   "merge",
   "join",
   "left join",
   "inner join",
   "outer join",
   "right join",
   "indicator",
   "_merge",
   "validate",
   "one_to_one",
   "many_to_one",
   "many-to-many",
   "left_on",
   "right_on",
   "suffixes",
   "pivot",
   "pivot_table",
   "aggfunc",
   "melt",
   "stack",
   "unstack",
   "groupby",
   "agg",
   "named aggregation",
   "size",
   "count",
   "dropna",
   "combine_first",
   "reindex",
   "long",
   "wide",
   "reshape",
   "bind_rows",
   "left_join",
   "pivot_wider",
   "pivot_longer"
  ],
  "pdfs": [
   {
    "name": "Recitation 12 - Intermediate Data Wrangling with pandas.html",
    "size": 80057,
    "type": "text/html"
   }
  ],
  "notes": "**Recitation 12** (\"Intermediate Data Wrangling with pandas\"). One fictional class of 8 students, a roster and two quiz exports, used to **combine** files (`concat`), **join** them by student ID (`merge`, `join`), **reshape** long ↔ wide (`pivot`, `pivot_table`, `melt`, `stack`/`unstack`) and build a **mean gain by section** report. It picks up exactly where **Rec 10** stopped (same students, same \"pandas lines things up by label\" idea) and uses the same tools as **Lec 11** (`left_join`) and **Lec 12** (`pivot_wider` / `pivot_longer`) in R. Every output below came from running the code.\n\n**The one idea behind the whole recitation:** match scores by **student ID**, never by row position. Quiz 2 arrived in a different order, so row 0 minus row 0 gives Fay's 91 − Ari's 60 = 31: correct arithmetic on the wrong people.\n\n**Where the numbers come from (check yourself against these):**\n\n| Step | Count |\n|---|---|\n| stacked scores (`concat`) | 16 rows |\n| roster ⟷ Quiz 2 joins: inner / left / right / outer | 7 / 8 / 8 / 9 |\n| enrolled scores (inner join with roster) | 15 (ID 125 dropped) |\n| wide gradebook | 8 students × 2 quizzes, Cam's Quiz 2 = `NaN` |\n| melted back | 16 cells, 15 observed |\n| **Report:** AM mean gain (3 pairs) / PM mean gain (4 pairs) | **8.33 / 3.50** |\n| with Ari's retake, highest-score rule | AM 15.0 (averaging attempts would give 11.67) |\n| with the verified backup filling Cam | AM 7.5 (4 pairs) |\n\n**R ↔ pandas, from the handout:**\n\n| Operation | pandas | R |\n|---|---|---|\n| append batches with matching columns | `pd.concat([a, b], ignore_index=True)` | `dplyr::bind_rows(a, b)` |\n| keep every roster row | `roster.merge(quiz2, on=\"student_id\", how=\"left\")` | `left_join(roster, quiz2, by = \"student_id\")` |\n| quiz names → columns | `enrolled.pivot(index=\"student_id\", columns=\"quiz\", values=\"score\")` | `pivot_wider(enrolled, id_cols = student_id, names_from = quiz, values_from = score)` |\n| quiz columns → rows | `book.melt(id_vars=\"student_id\", value_vars=[\"quiz_1\", \"quiz_2\"], var_name=\"quiz\", value_name=\"score\")` | `pivot_longer(book, cols = c(quiz_1, quiz_2), names_to = \"quiz\", values_to = \"score\")` |\n| primary value, else backup | `a.combine_first(b)` | `coalesce(a, b)` |\n\n**Textbook:** McKinney, *Python for Data Analysis* (3rd ed.), [Chapter 8: Data Wrangling: Join, Combine, and Reshape](https://wesmckinney.com/book/data-wrangling). pandas guides: [MultiIndex](https://pandas.pydata.org/docs/user_guide/advanced.html), [merging and concatenating](https://pandas.pydata.org/docs/user_guide/merging.html), [reshaping and pivot tables](https://pandas.pydata.org/docs/user_guide/reshaping.html).",
  "takeaways": [
   "Match by ID, never by row position: two files can list the same students in a different order.",
   "Label each batch with .assign(quiz=\"quiz_1\") BEFORE pd.concat, or you lose which file a row came from. ignore_index=True renumbers the rows.",
   "df[\"id\"].duplicated() and df.duplicated([\"id\", \"quiz\"]) answer different questions. A repeated ID is fine (two quizzes); a repeated (ID, quiz) pair is not. Unique ≠ complete.",
   "MultiIndex: .loc[101] → all of 101's rows; .loc[(101, \"quiz_2\"), \"score\"] → one value; .xs(\"quiz_2\", level=\"quiz\") → inner level; .reset_index() → back to columns.",
   "merge how=: inner (both) / left (all left) / right (all right) / outer (either). Left and right can have the same row count with DIFFERENT people: check who, not just how many.",
   "indicator=True adds _merge = both / left_only / right_only: left_only = enrolled, no submission; right_only = submission, not enrolled.",
   "validate=\"one_to_one\" / \"many_to_one\" raises an error when a key repeats where it shouldn't, instead of silently multiplying rows.",
   "A join on too small a key multiplies rows (2 scores × 2 reviews = 4) and changes means. Fix the key (on=[\"student_id\", \"quiz\"]), not with drop_duplicates().",
   "pivot(index=row, columns=column, values=cell). Needs unique pairs, else ValueError: Index contains duplicate entries. Missing cells are NaN; never fill a missing score with 0.",
   "pivot_table(..., aggfunc=\"max\") applies a rule to repeats. The DEFAULT aggfunc is \"mean\", so always write it.",
   "melt(id_vars, value_vars, var_name, value_name): rows = students × value columns (16), including NaN cells; .count() gives the observed scores (15).",
   "groupby(\"section\").agg(enrolled=(\"student\", \"size\"), complete_pairs=(\"gain\", \"count\"), mean_gain=(\"gain\", \"mean\")): size counts rows, count skips NaN, mean skips NaN.",
   "Mean of gains (8.33) ≠ mean(Q2) − mean(Q1) on all available scores (5.0) when different students are in each average. Use the same students: dropna(subset=[...]).",
   "pd.concat([s1, s2], axis=1) lines Series up by INDEX label (set_index(\"student_id\") first); result is the union of IDs.",
   "a.combine_first(b): a wins, b only fills a's NaN. Then .reindex(roster ids) to drop labels only the backup had."
  ],
  "updatedAt": "2026-12-04T20:30:00Z",
  "chunks": [
   {
    "id": "rec-12-setup",
    "label": "1 · The roster and two quiz exports (and the row-order trap)",
    "question": "",
    "code": "import pandas as pd\nroster = pd.DataFrame({\n    \"student_id\": [101, 104, 107, 110, 113, 116, 119, 122],\n    \"student\": [\"Ari\", \"Bo\", \"Cam\", \"Dev\", \"Eli\", \"Fay\", \"Gia\", \"Han\"],\n    \"section\": [\"AM\", \"PM\", \"AM\", \"PM\", \"AM\", \"PM\", \"AM\", \"PM\"],\n})\nquiz1 = pd.DataFrame({\n    \"student_id\": [101, 104, 107, 110, 113, 116, 119, 122],\n    \"score\": [60, 82, 75, 90, 55, 88, 70, 68],\n})\nquiz2 = pd.DataFrame({\n    \"student_id\": [116, 101, 122, 104, 113, 119, 110, 125],\n    \"score\": [91, 68, 72, 85, 64, 78, 94, 86],\n})\nprint(roster.head(3).to_string(index=False))\n#>  student_id student section\n#>         101     Ari      AM\n#>         104      Bo      PM\n#>         107     Cam      AM\nprint(quiz2.head(3).to_string(index=False))\n#>  student_id  score\n#>         116     91\n#>         101     68\n#>         122     72\n# The trap: subtracting row by row pairs DIFFERENT people\nprint(quiz2[\"score\"].iloc[0] - quiz1[\"score\"].iloc[0])\n#> 31\n# Follow ID 101 in both files instead\nprint(quiz2.loc[quiz2[\"student_id\"].eq(101), \"score\"].item()\n      - quiz1.loc[quiz1[\"student_id\"].eq(101), \"score\"].item())\n#> 8",
    "comment": "Three small tables share one column, **`student_id`**. That ID, not the row number, is what tells you whose score you're looking at.\n\n**The trap the whole recitation is built on:** Quiz 2 arrived in a different order. Row 0 of `quiz1` is Ari (101) but row 0 of `quiz2` is Fay (116). Subtracting row by row gives 91 − 60 = **31**, arithmetic that's correct on two real scores that belong to **different people**. Following ID 101 in both files gives Ari's true gain, 68 − 60 = **8**.\n\n**Also notice before you combine anything:**\n- Both quiz files have 8 rows, but the IDs differ. Cam (**107**) is only in Quiz 1; **125** is only in Quiz 2 and isn't on the roster.\n- `to_string(index=False)` only hides the 0, 1, 2 row numbers when printing.\n- `.eq(101)` is the same as `== 101`; `.item()` pulls the single number out of a one-value Series.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-12-concat",
    "label": "2 · Stack the two quiz files with pd.concat() (label each batch first)",
    "question": "",
    "code": "scores = pd.concat(\n    [quiz1.assign(quiz=\"quiz_1\"), quiz2.assign(quiz=\"quiz_2\")],\n    ignore_index=True,\n)\nkey = [\"student_id\", \"quiz\"]\nprint(scores.loc[scores[\"student_id\"].eq(101)].to_string(index=False))\n#>  student_id  score   quiz\n#>         101     60 quiz_1\n#>         101     68 quiz_2\nprint(\"Score rows:\", len(scores))\n#> Score rows: 16\nprint(\"Repeated student IDs:\", scores[\"student_id\"].duplicated().any())\n#> Repeated student IDs: True\nprint(\"Repeated student–quiz pairs:\", scores.duplicated(key).any())\n#> Repeated student–quiz pairs: False",
    "comment": "**Goal:** one table, one row per recorded score (8 + 8 = **16** rows).\n\n**Step by step:**\n1. `.assign(quiz=\"quiz_1\")` adds a column with the same label on every row. Do this **before** stacking: once the rows are mixed, the file name (the only thing saying which quiz a score came from) is gone.\n2. `pd.concat([a, b])` puts `b`'s rows **under** `a`'s and lines up columns **by name** (R: `bind_rows(a, b)`).\n3. `ignore_index=True` renumbers rows 0–15. Without it you'd get two row 0s, two row 1s, and so on.\n\n**Two duplicate checks, two different questions:**\n\n| Check | Asks | Here |\n|---|---|---|\n| `scores[\"student_id\"].duplicated().any()` | does any ID appear twice? | `True`, and that's **fine**: Ari took two quizzes |\n| `scores.duplicated(key).any()` | does any (ID, quiz) **pair** appear twice? | `False` |\n\nSo `[\"student_id\", \"quiz\"]` is a **key**: given a student and a quiz there's at most one score. Deleting rows just because the ID repeats would throw away real scores.\n\n**Watch out:** uniqueness only says nothing is recorded twice. It says nothing about what's **missing** (Cam has no Quiz 2 row and the check still passes).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-12-multiindex",
    "label": "2 · A two-level index: set_index([id, quiz]), .loc[(101, \"quiz_2\")], .xs()",
    "question": "",
    "code": "indexed = scores.set_index(key).sort_index()\nprint(indexed.loc[101])\n#>         score\n#> quiz\n#> quiz_1     60\n#> quiz_2     68\nprint(indexed.loc[(101, \"quiz_2\"), \"score\"])\n#> 68\nprint(indexed.reset_index().columns.tolist())\n#> ['student_id', 'quiz', 'score']\nsecond_scores = indexed.xs(\"quiz_2\", level=\"quiz\")[\"score\"]\nprint(second_scores.sort_values(ascending=False).head(3))\n#> student_id\n#> 110    94\n#> 116    91\n#> 125    86\n#> Name: score, dtype: int64",
    "comment": "`set_index([\"student_id\", \"quiz\"])` moves both columns into the **row labels**. A row index with more than one level is a **MultiIndex**. `.sort_index()` groups each student's rows together.\n\n| Code | What you give | What you get |\n|---|---|---|\n| `indexed.loc[101]` | the **outer** level only | all of Ari's rows, labeled by quiz |\n| `indexed.loc[(101, \"quiz_2\"), \"score\"]` | the full pair in **parentheses** (a tuple), then the column | one number, `68` |\n| `indexed.xs(\"quiz_2\", level=\"quiz\")` | a value of the **inner** level | every student's Quiz 2 row, indexed by ID |\n| `indexed.reset_index()` | nothing | the levels become ordinary columns again |\n\n**Read the last output carefully:** ID 125 is the third-highest Quiz 2 score (86). The score really is in the export, but sorting doesn't prove anyone is **enrolled**. That needs the roster, which is the next section.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-12-audit",
    "label": "3 · Audit a join: how=\"outer\", indicator=True, validate=",
    "question": "",
    "code": "audit = roster.merge(\n    quiz2, on=\"student_id\", how=\"outer\",\n    validate=\"one_to_one\", indicator=True,\n)\nunmatched = audit.loc[audit[\"_merge\"].ne(\"both\"), [\"student_id\", \"_merge\"]]\nprint(unmatched.sort_values(\"student_id\").to_string(index=False))\n#>  student_id     _merge\n#>         107  left_only\n#>         125 right_only\nprint(\"Matched IDs:\", audit[\"_merge\"].eq(\"both\").sum())\n#> Matched IDs: 7",
    "comment": "A **join** pairs rows from two tables that share a key value, **regardless of row order**. Here `roster` is the **left** table (before the dot), `quiz2` is the **right** table, and `on=\"student_id\"` is the key.\n\n**Why outer + indicator for an audit:** `how=\"outer\"` keeps every ID from either file, and `indicator=True` adds a `_merge` column saying where each ID came from:\n\n| `_merge` | Meaning here | What to do |\n|---|---|---|\n| `both` | on roster **and** submitted (7 IDs) | normal |\n| `left_only` | 107, Cam: enrolled, no Quiz 2 | send a reminder |\n| `right_only` | 125: submitted, not on roster | check enrollment before reporting the 86 |\n\nDon't assume 107 and 125 are the same person just because each file has one leftover. Nothing in the data links them.\n\n**`validate=` is a separate safety check.** `\"one_to_one\"` means each ID may appear **at most once on each side**; if not, pandas raises a `MergeError` instead of quietly multiplying rows. Being absent from one side is allowed. `.ne(\"both\")` means `!= \"both\"`; `.eq(\"both\").sum()` counts the `True`s.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-12-joins",
    "label": "3 · The four join types: inner, left, right, outer (count rows AND who's in them)",
    "question": "",
    "code": "for how in [\"inner\", \"left\", \"right\", \"outer\"]:\n    j = roster.merge(quiz2, on=\"student_id\", how=how)\n    print(how, len(j), sorted(set(j[\"student_id\"]) ^ set(roster[\"student_id\"])))\n#> inner 7 [107]\n#> left 8 []\n#> right 8 [107, 125]\n#> outer 9 [125]\nquiz2_roster = roster.merge(quiz2, on=\"student_id\", how=\"left\", validate=\"one_to_one\")\nprint(\"Roster rows:\", len(quiz2_roster))\n#> Roster rows: 8\nprint(\"Recorded Quiz 2 scores:\", quiz2_roster[\"score\"].count())\n#> Recorded Quiz 2 scores: 7",
    "comment": "The join type only decides **which IDs survive**:\n\n| `how=` | Keeps | Rows | R |\n|---|---|---|---|\n| `\"inner\"` | IDs in **both** | 7 | `inner_join()` |\n| `\"left\"` | every **left** (roster) ID | 8 (7 + Cam) | `left_join()` |\n| `\"right\"` | every **right** (quiz) ID | 8 (7 + 125) | `right_join()` |\n| `\"outer\"` | IDs in **either** | 9 | `full_join()` |\n\nThe list on each line shows the IDs that differ from the roster (`^` means \"in one set but not the other\"): `inner` drops Cam, `outer` adds 125, and `right` drops Cam **and** adds 125.\n\n**The trap:** `left` and `right` both have 8 rows, but **different people**. Comparing `len()` alone would miss that. Check *who*, not just *how many*.\n\nFor a class list, the **roster defines the population**, so use a **left join from the roster**: 8 rows, and `.count()` (non-missing values) shows 7 scores. Cam's score is `NaN`.\n\nThese counts assume one row per ID in each file. When a key repeats, joins can **multiply** rows (see \"many-to-many\" below).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-12-lefton",
    "label": "3 · Different key names: left_on= / right_on=",
    "question": "",
    "code": "platform = quiz2.rename(columns={\"student_id\": \"learner_number\"})\nmatched = roster.merge(\n    platform, left_on=\"student_id\", right_on=\"learner_number\",\n    how=\"left\", validate=\"one_to_one\",\n)\nprint(matched[[\"student\", \"student_id\", \"learner_number\", \"score\"]]\n      .head(3).to_string(index=False))\n#> student  student_id  learner_number  score\n#>     Ari         101           101.0   68.0\n#>      Bo         104           104.0   85.0\n#>     Cam         107             NaN    NaN",
    "comment": "When the same ID has a **different column name** in each file, name each side separately: `left_on=` for the left table, `right_on=` for the right one. (R: `by = c(\"student_id\" = \"learner_number\")`.)\n\nBoth ID columns stay in the result, which makes it easy to trace: Cam has a roster ID (107) but `learner_number` is `NaN`, meaning there was no match on the right.\n\n`learner_number` prints as `101.0` because a column with a `NaN` must be float. Same reason `score` shows `68.0`.\n\n**Alternative:** rename once when you read the file (`.rename(columns={...})`), then use `on=\"student_id\"` everywhere.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-manyone",
    "label": "3 · Attach a section to every score: many_to_one + inner join (16 → 15 rows)",
    "question": "",
    "code": "enrolled = scores.merge(\n    roster, on=\"student_id\", how=\"inner\", validate=\"many_to_one\",\n)\nprint(\"Recorded scores:\", len(scores))\n#> Recorded scores: 16\nprint(\"Enrolled scores:\", len(enrolled))\n#> Enrolled scores: 15\nprint(enrolled.loc[enrolled[\"student_id\"].eq(101),\n                   [\"student\", \"section\", \"quiz\", \"score\"]].to_string(index=False))\n#> student section   quiz  score\n#>     Ari      AM quiz_1     60\n#>     Ari      AM quiz_2     68",
    "comment": "Now `scores` (both quizzes stacked) is on the **left** and `roster` on the **right**.\n\n- **Left side:** Ari's ID appears twice (two quizzes). That's expected.\n- **Right side:** Ari appears once, so **both** of Ari's scores get the same section, `AM`.\n\nThat shape is **many-to-one**, and `validate=\"many_to_one\"` enforces it: if the roster ever listed the same ID twice, pandas would raise an error instead of silently duplicating scores.\n\n**Why inner:** a score needs a roster match to have a section. 16 → **15**. The one row lost is ID 125's 86 (not enrolled). Cam's Quiz 1 score **stays**: Cam is enrolled; Cam just can't have a gain yet.\n\n| `validate=` | Left may repeat? | Right may repeat? |\n|---|---|---|\n| `\"one_to_one\"` | no | no |\n| `\"one_to_many\"` | no | yes |\n| `\"many_to_one\"` | yes | no |\n| `\"many_to_many\"` | yes | yes (no check) |",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-12-manymany",
    "label": "3 · A join that doubles the rows (many-to-many) and the fix: join on both keys",
    "question": "",
    "code": "ari = scores.loc[scores[\"student_id\"].eq(101)]\nreviews = pd.DataFrame({\n    \"student_id\": [101, 101],\n    \"quiz\": [\"quiz_1\", \"quiz_2\"],\n    \"reviewer\": [\"Lee\", \"Pat\"],\n})\nby_id = ari.merge(reviews, on=\"student_id\", suffixes=(\"_score\", \"_review\"))\nprint(by_id[[\"quiz_score\", \"quiz_review\", \"reviewer\"]].to_string(index=False))\n#> quiz_score quiz_review reviewer\n#>     quiz_1      quiz_1      Lee\n#>     quiz_1      quiz_2      Pat\n#>     quiz_2      quiz_1      Lee\n#>     quiz_2      quiz_2      Pat\nchecked = ari.merge(reviews, on=key, validate=\"one_to_one\")\nprint(checked[[\"quiz\", \"score\", \"reviewer\"]].to_string(index=False))\n#>   quiz  score reviewer\n#> quiz_1     60      Lee\n#> quiz_2     68      Pat",
    "comment": "**What went wrong:** joining on `student_id` alone. Ari has 2 scores and 2 reviews, and **every** score matches **every** review with ID 101: 2 × 2 = **4 rows**. Row 2 pairs the Quiz 1 score with Pat's Quiz 2 review, a pairing neither file contains.\n\n`suffixes=(\"_score\", \"_review\")` renames the two clashing `quiz` columns so you can see the mismatch (default suffixes are `_x`, `_y`).\n\n**Why it matters:** extra rows change averages. Ari's 60 and 68 plus Bo's 82 average 70. Duplicate Ari's two scores and the mean becomes 338 / 5 = **67.6**: every number looks fine, but Ari now counts twice.\n\n**The fix is the key, not `drop_duplicates()`.** The 4 rows all differ somewhere, so dropping identical rows removes nothing. A review belongs to one **student and quiz**, so join on both: `on=[\"student_id\", \"quiz\"]` → back to 2 rows, and `validate=\"one_to_one\"` would catch it if not.\n\n**Rule:** the join key must identify what each row in the lookup table describes. Section belongs to a student (ID is enough); a review belongs to a student's quiz (ID + quiz).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-12-pivot",
    "label": "4 · Long → wide with .pivot(index=, columns=, values=)",
    "question": "",
    "code": "wide = enrolled.pivot(index=\"student_id\", columns=\"quiz\", values=\"score\")\nprint(wide)\n#> quiz        quiz_1  quiz_2\n#> student_id\n#> 101           60.0    68.0\n#> 104           82.0    85.0\n#> 107           75.0     NaN\n#> 110           90.0    94.0\n#> 113           55.0    64.0\n#> 116           88.0    91.0\n#> 119           70.0    78.0\n#> 122           68.0    72.0\nprint(\"Shape:\", wide.shape)\n#> Shape: (8, 2)",
    "comment": "**Long:** one row per score (15 rows). **Wide:** one row per student, one column per quiz, so `quiz_2 - quiz_1` works for everyone at once.\n\nRead the three arguments as the address of **one cell**:\n\n| Argument | Decides | Ari's 2nd score |\n|---|---|---|\n| `index=\"student_id\"` | which **row** | 101 |\n| `columns=\"quiz\"` | which **column** | `quiz_2` |\n| `values=\"score\"` | what goes **in** the cell | 68 |\n\n- Shape is `(8, 2)`: the IDs are the **index**, not a data column. The word `quiz` in the top-left corner just names the column axis.\n- Cam's `quiz_2` is **`NaN`**: the wide layout makes a slot for every student × quiz, and no score exists for that one. **Never fill it with 0**: that would invent a 75-point drop.\n- R: `pivot_wider(names_from = quiz, values_from = score)`.\n\n**Watch out:** `.pivot()` needs each (index, columns) pair to be **unique**. Two scores for Ari's Quiz 2 raise `ValueError: Index contains duplicate entries, cannot reshape`, even if the two scores are equal. That's where `pivot_table` comes in (Section 6).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-12-melt",
    "label": "4 · Wide → long with .melt(): 16 cells, 15 observed scores",
    "question": "",
    "code": "long_again = wide.reset_index().melt(\n    id_vars=\"student_id\",\n    value_vars=[\"quiz_1\", \"quiz_2\"],\n    var_name=\"quiz\",\n    value_name=\"score\",\n)\nprint(long_again.loc[long_again[\"student_id\"].eq(107)].to_string(index=False))\n#>  student_id   quiz  score\n#>         107 quiz_1   75.0\n#>         107 quiz_2    NaN\nprint(\"Student–quiz cells:\", len(long_again))\n#> Student–quiz cells: 16\nprint(\"Observed scores:\", long_again[\"score\"].count())\n#> Observed scores: 15",
    "comment": "`.melt()` undoes the pivot (R: `pivot_longer()`):\n\n| Argument | Role |\n|---|---|\n| `id_vars=\"student_id\"` | copied onto every new row (must be a **column**, hence `reset_index()` first) |\n| `value_vars=[...]` | the columns to gather |\n| `var_name=\"quiz\"` | new column holding the **old column names** |\n| `value_name=\"score\"` | new column holding the **cell values** |\n\n**Count check:** 8 students × 2 quiz columns = **16 rows**, one per cell. `.count()` skips Cam's `NaN`, giving **15**, the same information we started with. The extra row is a slot the wide table created, not a score.\n\n`dropna(subset=[\"score\"])` would get you back to 15 rows here. In real gradebooks a blank score can mean \"submitted, not graded yet\", so dropping it can erase evidence of a submission.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-12-gain",
    "label": "5 · Worked example: roster.join(wide) and a gain column",
    "question": "",
    "code": "gradebook = roster.set_index(\"student_id\").join(wide, how=\"left\", validate=\"one_to_one\")\ngradebook[\"gain\"] = gradebook[\"quiz_2\"] - gradebook[\"quiz_1\"]\nprint(gradebook[[\"student\", \"section\", \"quiz_1\", \"quiz_2\", \"gain\"]])\n#>            student section  quiz_1  quiz_2  gain\n#> student_id\n#> 101            Ari      AM    60.0    68.0   8.0\n#> 104             Bo      PM    82.0    85.0   3.0\n#> 107            Cam      AM    75.0     NaN   NaN\n#> 110            Dev      PM    90.0    94.0   4.0\n#> 113            Eli      AM    55.0    64.0   9.0\n#> 116            Fay      PM    88.0    91.0   3.0\n#> 119            Gia      AM    70.0    78.0   8.0\n#> 122            Han      PM    68.0    72.0   4.0",
    "comment": "**`.join()` vs `.merge()`:** `.join()` matches on the **index** of both tables. `wide` already has `student_id` as its index, so put it in the roster's index too with `set_index(\"student_id\")`. (`roster.merge(wide, left_on=\"student_id\", right_index=True)` would do the same thing.)\n\n**Roster on the left + `how=\"left\"`** keeps all 8 enrolled students, including Cam, so this one table gives you both the **enrollment count** and the **students with two scores**.\n\n`gain = quiz_2 − quiz_1`, row by row, in quiz points (positive = improved). Bo: 85 − 82 = 3. Cam: `NaN − 75 = NaN`. A missing value in, a missing value out, which is exactly what you want.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-12-report",
    "label": "5 · Mean gain by section: groupby().agg(name=(col, func))",
    "question": "",
    "code": "report = gradebook.groupby(\"section\").agg(\n    enrolled=(\"student\", \"size\"),\n    complete_pairs=(\"gain\", \"count\"),\n    mean_gain=(\"gain\", \"mean\"),\n)\nprint(report.round(2))\n#>          enrolled  complete_pairs  mean_gain\n#> section\n#> AM              4               3       8.33\n#> PM              4               4       3.50",
    "comment": "**Named aggregation**: inside `.agg()`, each `new_name=(\"source_column\", \"function\")` makes one column of the report (R: `summarise(enrolled = n(), ...)`).\n\n| Function | Counts / computes | AM |\n|---|---|---|\n| `\"size\"` | **every** row in the group | 4 |\n| `\"count\"` | **non-missing** values | 3 (Cam's gain is `NaN`) |\n| `\"mean\"` | average, **skipping** `NaN` | 25 / 3 = 8.33 |\n\nPM: four gains 3 + 4 + 3 + 4 = 14, so 14 / 4 = **3.50**.\n\n`mean` and `count` skip the same missing values, so `complete_pairs` is exactly the denominator of `mean_gain`. Report them together so a reader knows **how many students** each average is based on.\n\n`.round(2)` only changes the **display**; `gradebook[\"gain\"]` still holds the exact values.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-12-paired",
    "label": "5 · Mean of gains ≠ difference of available means (unless same students)",
    "question": "",
    "code": "am = gradebook.loc[gradebook[\"section\"].eq(\"AM\")]\nprint(am[[\"quiz_1\", \"quiz_2\"]].agg([\"count\", \"mean\"]))\n#>        quiz_1  quiz_2\n#> count     4.0     3.0\n#> mean     65.0    70.0\nprint(\"Difference of available-score means:\", am[\"quiz_2\"].mean() - am[\"quiz_1\"].mean())\n#> Difference of available-score means: 5.0\npaired_am = am.dropna(subset=[\"quiz_1\", \"quiz_2\"])\nprint(paired_am[[\"quiz_1\", \"quiz_2\"]].mean().round(2))\n#> quiz_1    61.67\n#> quiz_2    70.00\n#> dtype: float64\nprint(\"Mean of paired gains:\", round(paired_am[\"gain\"].mean(), 2))\n#> Mean of paired gains: 8.33",
    "comment": "Two calculations that sound the same out loud but aren't:\n\n| Calculation | Quiz 1 mean uses | Quiz 2 mean uses | AM result |\n|---|---|---|---|\n| mean(Q2) − mean(Q1), every available score | 4 students (incl. Cam's 75): 260/4 = 65 | 3 students: 210/3 = 70 | **5.0** |\n| mean of each student's gain | same 3 students | same 3 students | **8.33** |\n\nThe 5.0 compares **different groups**: Cam's 75 is a quarter of the Quiz 1 average but missing from the Quiz 2 average.\n\n**Fix:** keep only students with both scores, `dropna(subset=[\"quiz_1\", \"quiz_2\"])`. Then the Quiz 1 mean is 185/3 = 61.67, and 70 − 61.67 = 8.33, exactly the mean of the paired gains. With the **same** students in both averages, \"difference of means\" = \"mean of differences.\"",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-12-retake",
    "label": "6 · Retakes: duplicated(keep=False) to see them, pivot_table(aggfunc=\"max\") to resolve them",
    "question": "",
    "code": "retake = pd.DataFrame({\"student_id\": [101], \"quiz\": [\"quiz_2\"], \"score\": [88]})\nattempts = pd.concat([enrolled[key + [\"score\"]], retake], ignore_index=True)\nrepeated = attempts.duplicated(key, keep=False)\nprint(attempts.loc[repeated].to_string(index=False))\n#>  student_id   quiz  score\n#>         101 quiz_2     68\n#>         101 quiz_2     88\nprint(len(attempts), \"attempts;\", len(attempts.drop_duplicates(key)), \"student–quiz pairs\")\n#> 16 attempts; 15 student–quiz pairs\nbest = attempts.pivot_table(\n    index=\"student_id\", columns=\"quiz\", values=\"score\", aggfunc=\"max\",\n)\ngains = best[\"quiz_2\"] - best[\"quiz_1\"]\nam_ids = roster.loc[roster[\"section\"].eq(\"AM\"), \"student_id\"]\nprint(gains.reindex(am_ids).rename(\"gain\"))\n#> student_id\n#> 101    28.0\n#> 107     NaN\n#> 113     9.0\n#> 119     8.0\n#> Name: gain, dtype: float64\nprint(\"AM complete pairs:\", gains.reindex(am_ids).count())\n#> AM complete pairs: 3\nprint(\"AM mean gain:\", gains.reindex(am_ids).mean())\n#> AM mean gain: 15.0",
    "comment": "Ari retakes Quiz 2 and gets 88. The rule: **keep the higher score**. Now a row is an **attempt**, and Ari has two in the same cell.\n\n**See every member of a repeated key:** `duplicated(key, keep=False)` marks **all** copies (`keep=\"first\"`, the default, leaves the first one unmarked, so you'd only see the 88).\n\n**Why not the obvious fixes:**\n- `.pivot()` → error (two values for one cell).\n- `.drop_duplicates(key)` → keeps whichever row comes **first** in the file, here the 68. The grade depends on row order, not on the rule.\n\n**`pivot_table(..., aggfunc=\"max\")`** is the grading rule written in code: same index/columns/values as `pivot`, plus a function that turns all attempts in a cell into one number. One attempt → that score; Ari's cell → max(68, 88) = 88.\n\nAri's gain: 88 − 60 = **28**. AM gains 28 + 9 + 8 = 45, so 45 / 3 = **15.0**. PM is unchanged at 3.50.\n\n`gains.reindex(am_ids)` picks the AM students **in roster order** by label (Rec 10).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-12-aggfunc",
    "label": "6 · Why you write aggfunc= yourself: the default is mean",
    "question": "",
    "code": "avg = attempts.pivot_table(index=\"student_id\", columns=\"quiz\", values=\"score\")\nprint(avg.loc[101])\n#> quiz\n#> quiz_1    60.0\n#> quiz_2    78.0\n#> Name: 101, dtype: float64\navg_gain = (avg[\"quiz_2\"] - avg[\"quiz_1\"]).reindex(am_ids)\nprint(\"AM mean gain if attempts are averaged:\", round(avg_gain.mean(), 2))\n#> AM mean gain if attempts are averaged: 11.67",
    "comment": "`pivot_table` with **no** `aggfunc` **averages** the attempts: (68 + 88) / 2 = 78 for Ari, so the gain is 18 and the AM mean is 35 / 3 = **11.67**.\n\nSame 8 students, same 2 columns, same 3 complete pairs, and a different answer (11.67 vs 15). The only difference is how one pair of attempts was resolved. **Always pass `aggfunc=` to match the grading rule** (`\"max\"`, `\"min\"`, `\"first\"`, `\"last\"`, `\"mean\"`...).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-stack",
    "label": "7 · .unstack(\"quiz\") / .stack(): move a level between rows and columns",
    "question": "",
    "code": "two_students = indexed.loc[[101, 104], \"score\"]\ntwo_wide = two_students.unstack(\"quiz\")\nprint(two_wide)\n#> quiz        quiz_1  quiz_2\n#> student_id\n#> 101             60      68\n#> 104             82      85\nprint(two_wide.stack().rename(\"score\"))\n#> student_id  quiz\n#> 101         quiz_1    60\n#>             quiz_2    68\n#> 104         quiz_1    82\n#>             quiz_2    85\n#> Name: score, dtype: int64",
    "comment": "When the labels are already in a **MultiIndex** (not columns), you don't need `pivot`:\n\n| Method | Moves | Result |\n|---|---|---|\n| `.unstack(\"quiz\")` | the `quiz` **row** level up into the **columns** | wide: one row per student |\n| `.stack()` | the column labels back down into the **row** index | long Series |\n\nNo arithmetic happens. It only rearranges the same four numbers (60, 68, 82, 85).\n\n**Reading the stacked output:** the blank under `101` is just pandas not reprinting the outer label. It still means 101, and both of Ari's scores are present. Don't confuse that blank with a missing value (`NaN`).\n\n**Rule of thumb:** labels in **columns** → `pivot` / `melt`. Labels in the **index** → `unstack` / `stack`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-concat1",
    "label": "7 · Line up two score columns by ID: pd.concat([s1, s2], axis=1)",
    "question": "",
    "code": "first = quiz1.set_index(\"student_id\")[\"score\"].rename(\"quiz_1\")\nsecond = quiz2.set_index(\"student_id\")[\"score\"].rename(\"quiz_2\")\nside_by_side = pd.concat([first, second], axis=1)\nprint(side_by_side.loc[[101, 107, 125]])\n#>             quiz_1  quiz_2\n#> student_id\n#> 101           60.0    68.0\n#> 107           75.0     NaN\n#> 125            NaN    86.0\nprint(side_by_side.reindex(roster[\"student_id\"]).shape)\n#> (8, 2)",
    "comment": "`pd.concat(..., axis=1)` puts Series **side by side** and lines them up **by index label**, the same label alignment as `s1 + s2` in Rec 10.\n\n**The important step is `set_index(\"student_id\")` first.** That makes the IDs the labels, so:\n- **101** is in both → 60 and 68 land on the same row, even though Ari is row 0 in one file and row 1 in the other.\n- **107** only in Quiz 1 → `quiz_2` is `NaN`.\n- **125** only in Quiz 2 → `quiz_1` is `NaN`.\n\nThe result is the **union** of IDs (like an outer join). `.reindex(roster[\"student_id\"])` keeps just the 8 enrolled students in roster order → shape `(8, 2)`.\n\n**Watch out:** do this on the **default** 0–7 row numbers and you're back to the opening trap: both files have a row 0, and they're different people.\n\n| `pd.concat` | Stacks | Lines up by |\n|---|---|---|\n| `axis=0` (default) | rows under rows | column names |\n| `axis=1` | columns beside columns | row labels |",
    "key": true,
    "lang": "python"
   },
   {
    "id": "rec-12-combine",
    "label": "7 · Fill gaps from a backup: primary.combine_first(backup)",
    "question": "",
    "code": "primary = wide[\"quiz_2\"]\nbackup = pd.Series({101: 69, 107: 80, 125: 86}, name=\"quiz_2\")\nfilled = primary.combine_first(backup).reindex(roster[\"student_id\"])\nsource_check = pd.concat(\n    [primary.rename(\"primary\"), backup.rename(\"backup\"), filled.rename(\"official\")],\n    axis=1,\n)\nprint(source_check.loc[[101, 107, 125]])\n#>      primary  backup  official\n#> 101     68.0    69.0      68.0\n#> 107      NaN    80.0      80.0\n#> 125      NaN    86.0       NaN\nrevised = roster.set_index(\"student_id\").join(wide[[\"quiz_1\"]])\nrevised[\"quiz_2\"] = filled\nrevised[\"gain\"] = revised[\"quiz_2\"] - revised[\"quiz_1\"]\nprint(revised.groupby(\"section\")[\"gain\"].agg([\"count\", \"mean\"]))\n#>          count  mean\n#> section\n#> AM           4   7.5\n#> PM           4   3.5",
    "comment": "The office rule: **the primary grade wins; the backup only fills a missing primary grade.** That is exactly `a.combine_first(b)`: use `a`'s value, and take `b`'s only where `a` is `NaN` (R: `dplyr::coalesce(a, b)`).\n\n| ID | primary | backup | official | why |\n|---|---|---|---|---|\n| 101 | 68 | 69 | **68** | primary exists, so it wins (even though 69 is higher) |\n| 107 | NaN | 80 | **80** | primary missing, so backup fills it |\n| 125 | NaN | 86 | **NaN** | dropped by `.reindex(roster)`: not enrolled |\n\n**Don't use `max` here.** That's the **retake** rule; it would give Ari 69. This rule is about which **source** to trust.\n\n`combine_first` returns the **union** of labels, so it brings in 125 from the backup; `.reindex(roster[\"student_id\"])` removes it.\n\n**Result:** Cam now has a gain of 80 − 75 = 5. AM: (25 + 5) / 4 = **7.5**. The AM average went **down** even though Cam improved, because 5 is below the old average of 8.33.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-p1-prac",
    "label": "Practice: a problem just like it (Section 3 · audit a join)",
    "question": "A Quiz 3 export arrived: `quiz3 = pd.DataFrame({\"student_id\": [104, 101, 110, 128, 116, 122, 113], \"score\": [80, 74, 97, 90, 85, 77, 70]})`. (a) Which enrolled students have no Quiz 3 score, and which IDs submitted but aren't on the roster? (b) Report, by section, the number enrolled, the number of Quiz 3 scores, and the mean Quiz 3 score for enrolled students only.",
    "code": "quiz3 = pd.DataFrame({\n    \"student_id\": [104, 101, 110, 128, 116, 122, 113],\n    \"score\": [80, 74, 97, 90, 85, 77, 70],\n})\ncheck = roster.merge(quiz3, on=\"student_id\", how=\"outer\",\n                     validate=\"one_to_one\", indicator=True)\nprint(check[\"_merge\"].value_counts())\n#> _merge\n#> both          6\n#> left_only     2\n#> right_only    1\n#> Name: count, dtype: int64\nprint(check.loc[check[\"_merge\"].ne(\"both\"), [\"student_id\", \"student\", \"_merge\"]]\n      .to_string(index=False))\n#>  student_id student     _merge\n#>         107     Cam  left_only\n#>         119     Gia  left_only\n#>         128     NaN right_only\nq3 = roster.merge(quiz3, on=\"student_id\", how=\"left\", validate=\"one_to_one\")\nprint(q3.groupby(\"section\")[\"score\"].agg([\"size\", \"count\", \"mean\"]))\n#>          size  count   mean\n#> section\n#> AM          4      2  72.00\n#> PM          4      4  84.75",
    "comment": "**Steps:** outer join + `indicator=True` to **find** the problems, then a **left join from the roster** for the report (only enrolled students count).\n\n- `left_only`: Cam (107) and Gia (119) have no Quiz 3 → reminders.\n- `right_only`: 128 has a 90 but isn't enrolled → enrollment check, and it stays out of the report.\n\nIn the report, `size` = enrolled (4 each), `count` = scores used in the mean. AM uses only 2 of 4 students (74 and 70), so say so when you report the 72.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-p2-prac",
    "label": "Practice: a problem just like it (Sections 4–6 · pivot_table with a rule, then gain by section)",
    "question": "`tries = pd.DataFrame({\"student_id\": [101, 101, 104, 104, 107, 110, 110, 110], \"quiz\": [\"quiz_1\", \"quiz_2\", \"quiz_1\", \"quiz_2\", \"quiz_1\", \"quiz_1\", \"quiz_2\", \"quiz_2\"], \"score\": [60, 68, 82, 85, 75, 90, 94, 99]})` lists quiz attempts in the order they were taken. The rule is: **the latest attempt counts**. Show the repeated attempts, build a one-row-per-student table under that rule, and report the number of complete pairs and the mean gain (quiz_2 − quiz_1) by section.",
    "code": "tries = pd.DataFrame({\n    \"student_id\": [101, 101, 104, 104, 107, 110, 110, 110],\n    \"quiz\": [\"quiz_1\", \"quiz_2\", \"quiz_1\", \"quiz_2\", \"quiz_1\", \"quiz_1\", \"quiz_2\", \"quiz_2\"],\n    \"score\": [60, 68, 82, 85, 75, 90, 94, 99],\n})\nprint(tries.loc[tries.duplicated([\"student_id\", \"quiz\"], keep=False)].to_string(index=False))\n#>  student_id   quiz  score\n#>         110 quiz_2     94\n#>         110 quiz_2     99\nlatest = tries.pivot_table(index=\"student_id\", columns=\"quiz\",\n                           values=\"score\", aggfunc=\"last\")\nprint(latest)\n#> quiz        quiz_1  quiz_2\n#> student_id\n#> 101           60.0    68.0\n#> 104           82.0    85.0\n#> 107           75.0     NaN\n#> 110           90.0    99.0\nbook = roster.set_index(\"student_id\").join(latest, how=\"inner\")\nbook[\"gain\"] = book[\"quiz_2\"] - book[\"quiz_1\"]\nprint(book.groupby(\"section\")[\"gain\"].agg([\"count\", \"mean\"]))\n#>          count  mean\n#> section\n#> AM           1   8.0\n#> PM           2   6.0",
    "comment": "**Steps:**\n1. `duplicated(key, keep=False)` shows **both** of Dev's Quiz 2 attempts (94, 99).\n2. The rule is \"**latest** attempt counts\" (attempts are in time order), so `aggfunc=\"last\"` → Dev's Quiz 2 = 99. (`\"max\"` gives the same here only by coincidence; a later, *lower* score would differ.)\n3. `.join(..., how=\"inner\")` attaches sections for students who have attempts; Cam's `quiz_2` is `NaN`, so his gain is `NaN` and `count` skips it.\n\nAM: only Ari (8) → mean 8.0 from **1** pair. PM: Bo 3 and Dev 9 → 6.0 from 2 pairs.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-p3-prac",
    "label": "Practice: a problem just like it (Section 3 · fix a join that multiplies rows)",
    "question": "A `comments` table has one comment per student per quiz for Ari and Bo. Join it to their four scores in `scores`. Show what goes wrong when you join on `student_id` only (row count and mean), then fix it.",
    "code": "comments = pd.DataFrame({\n    \"student_id\": [101, 101, 104, 104],\n    \"quiz\": [\"quiz_1\", \"quiz_2\", \"quiz_1\", \"quiz_2\"],\n    \"comment\": [\"late\", \"ok\", \"ok\", \"great\"],\n})\ntwo = scores.loc[scores[\"student_id\"].isin([101, 104])]\nbad = two.merge(comments, on=\"student_id\")\nprint(len(two), \"scores ->\", len(bad), \"rows; mean\", bad[\"score\"].mean())\n#> 4 scores -> 8 rows; mean 73.75\ngood = two.merge(comments, on=[\"student_id\", \"quiz\"], validate=\"one_to_one\")\nprint(len(good), \"rows; mean\", good[\"score\"].mean())\n#> 4 rows; mean 73.75\nprint(good[[\"student_id\", \"quiz\", \"score\", \"comment\"]].to_string(index=False))\n#>  student_id   quiz  score comment\n#>         101 quiz_1     60    late\n#>         104 quiz_1     82      ok\n#>         101 quiz_2     68      ok\n#>         104 quiz_2     85   great",
    "comment": "Joining on `student_id` alone: each student has 2 scores × 2 comments = 4 rows, so 4 scores become **8** rows. Here the mean happens to stay the same (both students are doubled equally), which is exactly why a wrong join can go unnoticed. Check `len()` before and after.\n\nJoin on the key that describes a comment: **student + quiz** → 4 rows, each comment on the right quiz. `validate=\"one_to_one\"` would raise an error if any pair still repeated.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-guide-exp",
    "label": "Explained · How to read these cards (and every pandas line)",
    "question": "",
    "code": "",
    "key": false,
    "lang": "python",
    "comment": "\nEvery card on this tab takes the code from one card on the **Answers** tab and translates it piece by piece: **what is this line doing, and what comes back?** The code is repeated underneath with its output, so you can match each row of the table to a printed result.\n\n**Read a pandas line from the inside out, left to right.** Every dot hands the result of the left side to the next method:\n\n```\ngradebook.groupby(\"section\")[\"gain\"].mean()\n```\n\n| Piece | In plain English | You get back |\n|---|---|---|\n| `gradebook` | start with the whole table | DataFrame (8 rows) |\n| `.groupby(\"section\")` | sort the rows into piles by section (AM pile, PM pile). Nothing is calculated yet | a GroupBy object (a \"plan\") |\n| `[\"gain\"]` | in each pile, only look at the gain column | SeriesGroupBy |\n| `.mean()` | average each pile, skipping missing values | **Series**: index = section names, values = the means |\n\n**The four things a line can give back.** Knowing which one you have tells you what you can do next:\n\n| You get back | Looks like | Example from Rec 12 | What you can do with it |\n|---|---|---|---|\n| **DataFrame** | a table: row labels (index) + named columns | `wide` (8 × 2) | `df[\"col\"]`, `.loc[...]`, `.merge()`, `.groupby()` |\n| **Series** | one column: index on the left, values on the right | `wide[\"quiz_2\"]` | math (`s1 - s2`), `.mean()`, `.count()`, `.sort_values()` |\n| **a single value** (scalar) | one number / word / True | `indexed.loc[(101, \"quiz_2\"), \"score\"]` → `68` | print it, compare it |\n| **a True/False Series** (mask) | a Series of True/False | `audit[\"_merge\"].ne(\"both\")` | put inside `.loc[ ]` to keep the True rows; `.sum()` counts the Trues; `.any()` asks \"is at least one True?\" |\n\n**Words used on every card:**\n- **index** = the row labels on the left (here usually `student_id`). It isn't counted as a column in `.shape`.\n- **key** = the column(s) used to match rows (`student_id`, or `student_id` + `quiz`).\n- **NaN** = a missing value. `.count()`, `.mean()` and `.sum()` skip it; `\"size\"` and `len()` don't.\n- **long** = one row per score. **wide** = one row per student, one column per quiz.\n"
   },
   {
    "id": "rec-12-setup-exp",
    "label": "Explained · 1 · Building the three tables and the row-order trap",
    "question": "",
    "code": "import pandas as pd\nroster = pd.DataFrame({\n    \"student_id\": [101, 104, 107, 110, 113, 116, 119, 122],\n    \"student\": [\"Ari\", \"Bo\", \"Cam\", \"Dev\", \"Eli\", \"Fay\", \"Gia\", \"Han\"],\n    \"section\": [\"AM\", \"PM\", \"AM\", \"PM\", \"AM\", \"PM\", \"AM\", \"PM\"],\n})\nquiz1 = pd.DataFrame({\n    \"student_id\": [101, 104, 107, 110, 113, 116, 119, 122],\n    \"score\": [60, 82, 75, 90, 55, 88, 70, 68],\n})\nquiz2 = pd.DataFrame({\n    \"student_id\": [116, 101, 122, 104, 113, 119, 110, 125],\n    \"score\": [91, 68, 72, 85, 64, 78, 94, 86],\n})\nprint(roster.head(3).to_string(index=False))\n#>  student_id student section\n#>         101     Ari      AM\n#>         104      Bo      PM\n#>         107     Cam      AM\nprint(quiz2.head(3).to_string(index=False))\n#>  student_id  score\n#>         116     91\n#>         101     68\n#>         122     72\n# The trap: subtracting row by row pairs DIFFERENT people\nprint(quiz2[\"score\"].iloc[0] - quiz1[\"score\"].iloc[0])\n#> 31\n# Follow ID 101 in both files instead\nprint(quiz2.loc[quiz2[\"student_id\"].eq(101), \"score\"].item()\n      - quiz1.loc[quiz1[\"student_id\"].eq(101), \"score\"].item())\n#> 8",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `import pandas as pd` | load pandas and call it `pd` so every function is `pd.something` | nothing printed |\n| `pd.DataFrame({...})` | build a table from a dict: each **key** becomes a column name, each **list** becomes that column (lists must be the same length) | DataFrame; `roster` is 8 rows × 3 columns |\n| `roster.head(3)` | keep only the first 3 rows | DataFrame (3 × 3) |\n| `.to_string(index=False)` | turn the table into text for printing, without the 0, 1, 2 row numbers | a string (just for display) |\n| `quiz2[\"score\"]` | take the score column out of quiz 2 | Series (8 values) |\n| `.iloc[0]` | take the value in **position** 0 (the first row), whoever it belongs to | one number: 91 (Fay's!) |\n| `quiz2[\"score\"].iloc[0] - quiz1[\"score\"].iloc[0]` | first row minus first row: 91 − 60 | `31`: the **wrong** answer, two different students |\n| `quiz2[\"student_id\"].eq(101)` | for each row, ask \"is the ID 101?\" | True/False Series (8 values, one True) |\n| `quiz2.loc[mask, \"score\"]` | keep the rows where the mask is True, and only the score column | Series with **one** value (68) |\n| `.item()` | pull the single value out of a one-value Series | the plain number `68` |\n| (68) − (60) | Ari's Quiz 2 minus Ari's Quiz 1 | `8`: the right answer |\n\n**In one sentence:** we built a roster and two quiz files, then showed that subtracting by **row position** pairs different people (31), while looking each score up by **ID** gives Ari's real gain (8).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-concat-exp",
    "label": "Explained · 2 · pd.concat(): stacking the two quiz files",
    "question": "",
    "code": "scores = pd.concat(\n    [quiz1.assign(quiz=\"quiz_1\"), quiz2.assign(quiz=\"quiz_2\")],\n    ignore_index=True,\n)\nkey = [\"student_id\", \"quiz\"]\nprint(scores.loc[scores[\"student_id\"].eq(101)].to_string(index=False))\n#>  student_id  score   quiz\n#>         101     60 quiz_1\n#>         101     68 quiz_2\nprint(\"Score rows:\", len(scores))\n#> Score rows: 16\nprint(\"Repeated student IDs:\", scores[\"student_id\"].duplicated().any())\n#> Repeated student IDs: True\nprint(\"Repeated student–quiz pairs:\", scores.duplicated(key).any())\n#> Repeated student–quiz pairs: False",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `quiz1.assign(quiz=\"quiz_1\")` | make a copy of quiz 1 with a new column `quiz` that says `\"quiz_1\"` on every row | DataFrame (8 × 3); `quiz1` itself is unchanged |\n| `quiz2.assign(quiz=\"quiz_2\")` | same for quiz 2, labeled `\"quiz_2\"` | DataFrame (8 × 3) |\n| `[ ..., ... ]` | put the two labeled tables in a list, since `concat` takes a list | a list of 2 DataFrames |\n| `pd.concat([...], ignore_index=True)` | put quiz 2's rows **underneath** quiz 1's rows, matching columns by name, and renumber the rows 0–15 | DataFrame `scores` (16 × 3) |\n| `key = [\"student_id\", \"quiz\"]` | save the two column names in a list so we can reuse them | a Python list |\n| `scores.loc[scores[\"student_id\"].eq(101)]` | keep only Ari's rows (all columns) | DataFrame (2 × 3) |\n| `len(scores)` | count the rows | `16` |\n| `scores[\"student_id\"].duplicated()` | go down the ID column; mark True if this ID **already appeared above** | True/False Series (16) |\n| `.any()` | is **at least one** of those True? | `True` (Ari, Bo... each appear twice, which is fine) |\n| `scores.duplicated(key)` | mark True if this **(ID, quiz) pair** already appeared above | True/False Series (16) |\n| `.any()` | is any pair repeated? | `False`: every student–quiz pair appears once |\n\n**In one sentence:** we labeled each file with its quiz name, stacked them into one 16-row table, and checked that no student has two scores **for the same quiz**.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-multiindex-exp",
    "label": "Explained · 2 · set_index / .loc / .xs / reset_index: the two-level index",
    "question": "",
    "code": "indexed = scores.set_index(key).sort_index()\nprint(indexed.loc[101])\n#>         score\n#> quiz\n#> quiz_1     60\n#> quiz_2     68\nprint(indexed.loc[(101, \"quiz_2\"), \"score\"])\n#> 68\nprint(indexed.reset_index().columns.tolist())\n#> ['student_id', 'quiz', 'score']\nsecond_scores = indexed.xs(\"quiz_2\", level=\"quiz\")[\"score\"]\nprint(second_scores.sort_values(ascending=False).head(3))\n#> student_id\n#> 110    94\n#> 116    91\n#> 125    86\n#> Name: score, dtype: int64",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `scores.set_index(key)` | move `student_id` and `quiz` out of the columns and make them the **row labels** (two levels) | DataFrame (16 × 1): only `score` is left as a column |\n| `.sort_index()` | sort by those labels, so each student's rows sit together | DataFrame `indexed` (16 × 1) |\n| `indexed.loc[101]` | look up the **outer** label 101: every row that belongs to Ari | DataFrame (2 × 1), labeled `quiz_1`, `quiz_2` |\n| `indexed.loc[(101, \"quiz_2\"), \"score\"]` | look up the exact row (101, quiz_2) — the parentheses hold both labels — then the score column | one number: `68` |\n| `indexed.reset_index()` | undo `set_index`: the two labels become ordinary columns again | DataFrame (16 × 3) |\n| `.columns.tolist()` | list the column names | `['student_id', 'quiz', 'score']` |\n| `indexed.xs(\"quiz_2\", level=\"quiz\")` | take a **cross-section**: every row whose `quiz` label is `quiz_2`, and drop that level | DataFrame (8 × 1), index = student IDs |\n| `[...][\"score\"]` | take the score column | Series `second_scores` (8 values) |\n| `.sort_values(ascending=False)` | sort from highest to lowest score; the ID labels move with their scores | Series (8) |\n| `.head(3)` | keep the top 3 | Series: 110 → 94, 116 → 91, 125 → 86 |\n\n**In one sentence:** we made (student, quiz) the row address, looked up one student, one exact score, and every Quiz 2 score, then listed the three highest Quiz 2 scores (one belongs to 125, who isn't enrolled).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-audit-exp",
    "label": "Explained · 3 · merge(how=\"outer\", indicator=True): checking who matched",
    "question": "",
    "code": "audit = roster.merge(\n    quiz2, on=\"student_id\", how=\"outer\",\n    validate=\"one_to_one\", indicator=True,\n)\nunmatched = audit.loc[audit[\"_merge\"].ne(\"both\"), [\"student_id\", \"_merge\"]]\nprint(unmatched.sort_values(\"student_id\").to_string(index=False))\n#>  student_id     _merge\n#>         107  left_only\n#>         125 right_only\nprint(\"Matched IDs:\", audit[\"_merge\"].eq(\"both\").sum())\n#> Matched IDs: 7",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `roster.merge(quiz2, ...)` | join two tables: `roster` is the **left** table, `quiz2` is the **right** table | DataFrame |\n| `on=\"student_id\"` | match rows that have the **same ID** (row order doesn't matter) | |\n| `how=\"outer\"` | keep **every ID from either table**, even if it has no match | |\n| `validate=\"one_to_one\"` | first check each ID appears at most once on each side; stop with an error if not | |\n| `indicator=True` | add a column `_merge` saying where each row came from: `both`, `left_only`, `right_only` | DataFrame `audit` (9 × 5) |\n| `audit[\"_merge\"]` | take the `_merge` column | Series (9 values) |\n| `.ne(\"both\")` | \"**n**ot **e**qual to both\": True where the ID did **not** match | True/False Series (9) |\n| `audit.loc[mask, [\"student_id\", \"_merge\"]]` | keep the unmatched rows, and only these two columns | DataFrame `unmatched` (2 × 2) |\n| `.sort_values(\"student_id\")` | order those rows by ID | DataFrame: 107 `left_only`, 125 `right_only` |\n| `audit[\"_merge\"].eq(\"both\")` | True where the ID is in **both** tables | True/False Series (9) |\n| `.sum()` | add up the Trues (True counts as 1) | `7` |\n\n**In one sentence:** we kept every ID from both files and labeled each one, which showed 7 matches, one enrolled student with no submission (Cam, 107), and one submission with no enrolled student (125).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-joins-exp",
    "label": "Explained · 3 · The four join types, and counting the scores",
    "question": "",
    "code": "for how in [\"inner\", \"left\", \"right\", \"outer\"]:\n    j = roster.merge(quiz2, on=\"student_id\", how=how)\n    print(how, len(j), sorted(set(j[\"student_id\"]) ^ set(roster[\"student_id\"])))\n#> inner 7 [107]\n#> left 8 []\n#> right 8 [107, 125]\n#> outer 9 [125]\nquiz2_roster = roster.merge(quiz2, on=\"student_id\", how=\"left\", validate=\"one_to_one\")\nprint(\"Roster rows:\", len(quiz2_roster))\n#> Roster rows: 8\nprint(\"Recorded Quiz 2 scores:\", quiz2_roster[\"score\"].count())\n#> Recorded Quiz 2 scores: 7",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `for how in [...]:` | repeat the indented lines once for each join type | |\n| `roster.merge(quiz2, on=\"student_id\", how=how)` | join using this pass's type (inner, left, right or outer) | DataFrame `j` |\n| `len(j)` | count the rows of that join | 7 / 8 / 8 / 9 |\n| `set(j[\"student_id\"])` | the IDs in the join, as a set (no order, no repeats) | a set |\n| `set(...) ^ set(roster[\"student_id\"])` | IDs that are in the join **or** the roster, **but not both** = who was dropped or added compared to the roster | a set |\n| `sorted(...)` | put those IDs in order so they print neatly | a list, e.g. `[107, 125]` |\n| `roster.merge(quiz2, ..., how=\"left\", ...)` | keep **every roster student**; give `NaN` where there's no Quiz 2 score | DataFrame `quiz2_roster` (8 × 4) |\n| `quiz2_roster[\"score\"].count()` | count the **non-missing** scores | `7` (Cam's NaN is skipped) |\n\n**In one sentence:** the join type decides who stays (inner 7, left 8, right 8, outer 9), and two joins can have the same number of rows with different people in them, so check the IDs, not just the count.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-lefton-exp",
    "label": "Explained · 3 · left_on / right_on: matching columns with different names",
    "question": "",
    "code": "platform = quiz2.rename(columns={\"student_id\": \"learner_number\"})\nmatched = roster.merge(\n    platform, left_on=\"student_id\", right_on=\"learner_number\",\n    how=\"left\", validate=\"one_to_one\",\n)\nprint(matched[[\"student\", \"student_id\", \"learner_number\", \"score\"]]\n      .head(3).to_string(index=False))\n#> student  student_id  learner_number  score\n#>     Ari         101           101.0   68.0\n#>      Bo         104           104.0   85.0\n#>     Cam         107             NaN    NaN",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `quiz2.rename(columns={\"student_id\": \"learner_number\"})` | copy quiz 2 and rename one column (old name → new name) | DataFrame `platform` (8 × 2) |\n| `left_on=\"student_id\"` | in the **left** table (roster), match using `student_id` | |\n| `right_on=\"learner_number\"` | in the **right** table (platform), match using `learner_number` | |\n| `how=\"left\"` | keep every roster student | DataFrame `matched` (8 × 5): **both** ID columns are kept |\n| `matched[[\"student\", \"student_id\", \"learner_number\", \"score\"]]` | pick these four columns, in this order | DataFrame (8 × 4) |\n| `.head(3).to_string(index=False)` | first 3 rows, printed without row numbers | text: Cam's `learner_number` and `score` are `NaN` |\n\n**In one sentence:** when the same ID is called different things in two files, tell `merge` which column to use on each side; the empty `learner_number` for Cam shows there was no match.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-manyone-exp",
    "label": "Explained · 3 · merge(validate=\"many_to_one\"): attaching sections to scores",
    "question": "",
    "code": "enrolled = scores.merge(\n    roster, on=\"student_id\", how=\"inner\", validate=\"many_to_one\",\n)\nprint(\"Recorded scores:\", len(scores))\n#> Recorded scores: 16\nprint(\"Enrolled scores:\", len(enrolled))\n#> Enrolled scores: 15\nprint(enrolled.loc[enrolled[\"student_id\"].eq(101),\n                   [\"student\", \"section\", \"quiz\", \"score\"]].to_string(index=False))\n#> student section   quiz  score\n#>     Ari      AM quiz_1     60\n#>     Ari      AM quiz_2     68",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `scores.merge(roster, on=\"student_id\", ...)` | for every score row, look up that student's row in the roster and copy across the name and section | DataFrame |\n| `how=\"inner\"` | keep only scores whose ID **is on the roster** | DataFrame `enrolled` (15 × 5) |\n| `validate=\"many_to_one\"` | check: an ID may repeat on the **left** (scores) but only appear **once** on the right (roster) | (error if the roster had a duplicate ID) |\n| `len(scores)`, `len(enrolled)` | row counts before and after | `16`, `15` (ID 125's score is dropped) |\n| `enrolled.loc[enrolled[\"student_id\"].eq(101), [...]]` | Ari's rows, showing student, section, quiz and score | DataFrame (2 × 4): both rows say `AM` |\n\n**In one sentence:** each score got its student's section copied onto it (one roster row can feed many score rows), and the score from the non-enrolled ID 125 dropped out.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-manymany-exp",
    "label": "Explained · 3 · Why a join doubled the rows, and the fix",
    "question": "",
    "code": "ari = scores.loc[scores[\"student_id\"].eq(101)]\nreviews = pd.DataFrame({\n    \"student_id\": [101, 101],\n    \"quiz\": [\"quiz_1\", \"quiz_2\"],\n    \"reviewer\": [\"Lee\", \"Pat\"],\n})\nby_id = ari.merge(reviews, on=\"student_id\", suffixes=(\"_score\", \"_review\"))\nprint(by_id[[\"quiz_score\", \"quiz_review\", \"reviewer\"]].to_string(index=False))\n#> quiz_score quiz_review reviewer\n#>     quiz_1      quiz_1      Lee\n#>     quiz_1      quiz_2      Pat\n#>     quiz_2      quiz_1      Lee\n#>     quiz_2      quiz_2      Pat\nchecked = ari.merge(reviews, on=key, validate=\"one_to_one\")\nprint(checked[[\"quiz\", \"score\", \"reviewer\"]].to_string(index=False))\n#>   quiz  score reviewer\n#> quiz_1     60      Lee\n#> quiz_2     68      Pat",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `ari = scores.loc[scores[\"student_id\"].eq(101)]` | keep only Ari's two scores | DataFrame (2 × 3) |\n| `reviews = pd.DataFrame({...})` | a table of who reviewed which quiz | DataFrame (2 × 3) |\n| `ari.merge(reviews, on=\"student_id\", ...)` | match **only on ID**: both scores have ID 101 and both reviews have ID 101, so **every score pairs with every review** | DataFrame (2 × 2 = **4** rows) |\n| `suffixes=(\"_score\", \"_review\")` | both tables have a `quiz` column; rename them `quiz_score` and `quiz_review` instead of `quiz_x` / `quiz_y` | |\n| `by_id[[\"quiz_score\", \"quiz_review\", \"reviewer\"]]` | show the columns that reveal the mismatch | rows where `quiz_score` ≠ `quiz_review` are wrong pairings |\n| `ari.merge(reviews, on=key, ...)` | match on **ID and quiz** together | DataFrame `checked` (2 rows) |\n| `validate=\"one_to_one\"` | check each (ID, quiz) pair appears once on each side | |\n\n**In one sentence:** matching on ID alone paired every score with every review (4 rows, two of them wrong); matching on ID **and** quiz gives the right 2 rows.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-pivot-exp",
    "label": "Explained · 4 · .pivot(): long to wide",
    "question": "",
    "code": "wide = enrolled.pivot(index=\"student_id\", columns=\"quiz\", values=\"score\")\nprint(wide)\n#> quiz        quiz_1  quiz_2\n#> student_id\n#> 101           60.0    68.0\n#> 104           82.0    85.0\n#> 107           75.0     NaN\n#> 110           90.0    94.0\n#> 113           55.0    64.0\n#> 116           88.0    91.0\n#> 119           70.0    78.0\n#> 122           68.0    72.0\nprint(\"Shape:\", wide.shape)\n#> Shape: (8, 2)",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `enrolled.pivot(...)` | rearrange the 15 score rows into a grid | DataFrame `wide` |\n| `index=\"student_id\"` | each **different ID becomes one row** | 8 rows |\n| `columns=\"quiz\"` | each **different quiz name becomes one column** | 2 columns: `quiz_1`, `quiz_2` |\n| `values=\"score\"` | the number that goes **in each cell** | scores (as decimals, because of the NaN) |\n| `print(wide)` | show the grid; `quiz` top-left is the name of the column labels, `student_id` is the name of the row labels | Cam's `quiz_2` cell is `NaN` |\n| `wide.shape` | (rows, columns), not counting the index | `(8, 2)` |\n\n**In one sentence:** we turned \"one row per score\" into \"one row per student with Quiz 1 and Quiz 2 side by side,\" leaving `NaN` where a student has no score.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-melt-exp",
    "label": "Explained · 4 · .melt(): wide back to long",
    "question": "",
    "code": "long_again = wide.reset_index().melt(\n    id_vars=\"student_id\",\n    value_vars=[\"quiz_1\", \"quiz_2\"],\n    var_name=\"quiz\",\n    value_name=\"score\",\n)\nprint(long_again.loc[long_again[\"student_id\"].eq(107)].to_string(index=False))\n#>  student_id   quiz  score\n#>         107 quiz_1   75.0\n#>         107 quiz_2    NaN\nprint(\"Student–quiz cells:\", len(long_again))\n#> Student–quiz cells: 16\nprint(\"Observed scores:\", long_again[\"score\"].count())\n#> Observed scores: 15",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `wide.reset_index()` | turn the `student_id` row labels back into a normal column (melt needs it as a column) | DataFrame (8 × 3) |\n| `.melt(...)` | turn each **cell** of the quiz columns into its own row | DataFrame `long_again` (16 × 3) |\n| `id_vars=\"student_id\"` | the column to **copy onto every new row** | |\n| `value_vars=[\"quiz_1\", \"quiz_2\"]` | the columns to unstack into rows | |\n| `var_name=\"quiz\"` | name of the new column that holds the **old column names** (`quiz_1`/`quiz_2`) | |\n| `value_name=\"score\"` | name of the new column that holds the **cell values** | |\n| `long_again.loc[long_again[\"student_id\"].eq(107)]` | Cam's rows | 2 rows: 75.0 and NaN |\n| `len(long_again)` | count every row (8 students × 2 quizzes) | `16` |\n| `long_again[\"score\"].count()` | count only the non-missing scores | `15` |\n\n**In one sentence:** we turned the 8 × 2 grid back into one row per (student, quiz) cell: 16 rows, of which 15 hold real scores.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-gain-exp",
    "label": "Explained · 5 · .join() and making a gain column",
    "question": "",
    "code": "gradebook = roster.set_index(\"student_id\").join(wide, how=\"left\", validate=\"one_to_one\")\ngradebook[\"gain\"] = gradebook[\"quiz_2\"] - gradebook[\"quiz_1\"]\nprint(gradebook[[\"student\", \"section\", \"quiz_1\", \"quiz_2\", \"gain\"]])\n#>            student section  quiz_1  quiz_2  gain\n#> student_id\n#> 101            Ari      AM    60.0    68.0   8.0\n#> 104             Bo      PM    82.0    85.0   3.0\n#> 107            Cam      AM    75.0     NaN   NaN\n#> 110            Dev      PM    90.0    94.0   4.0\n#> 113            Eli      AM    55.0    64.0   9.0\n#> 116            Fay      PM    88.0    91.0   3.0\n#> 119            Gia      AM    70.0    78.0   8.0\n#> 122            Han      PM    68.0    72.0   4.0",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `roster.set_index(\"student_id\")` | make the student ID the roster's row labels (like `wide` already has) | DataFrame (8 × 2): student, section |\n| `.join(wide, how=\"left\", validate=\"one_to_one\")` | glue `wide`'s columns onto the roster, matching **row labels** (IDs); keep every roster student | DataFrame `gradebook` (8 × 4) |\n| `gradebook[\"quiz_2\"] - gradebook[\"quiz_1\"]` | for each student, Quiz 2 minus Quiz 1 (matched by ID, row by row) | Series (8); `NaN` for Cam |\n| `gradebook[\"gain\"] = ...` | save that result as a new column called `gain` | `gradebook` is now 8 × 5 |\n| `gradebook[[\"student\", \"section\", \"quiz_1\", \"quiz_2\", \"gain\"]]` | show these five columns | DataFrame (8 × 5) |\n\n**`.join()` vs `.merge()`:** `.join()` matches on the **index** (row labels); `.merge(on=...)` matches on a **column**. Same idea, different place for the key.\n\n**In one sentence:** we attached each student's two quiz scores to the roster by ID and calculated each student's improvement.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-report-exp",
    "label": "Explained · 5 · groupby().agg(): the mean gain by section",
    "question": "",
    "code": "report = gradebook.groupby(\"section\").agg(\n    enrolled=(\"student\", \"size\"),\n    complete_pairs=(\"gain\", \"count\"),\n    mean_gain=(\"gain\", \"mean\"),\n)\nprint(report.round(2))\n#>          enrolled  complete_pairs  mean_gain\n#> section\n#> AM              4               3       8.33\n#> PM              4               4       3.50",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `gradebook.groupby(\"section\")` | split the 8 rows into an **AM pile** and a **PM pile** (no calculation yet) | GroupBy object |\n| `.agg(...)` | for each pile, calculate everything listed inside | DataFrame `report`: **one row per section** |\n| `enrolled=(\"student\", \"size\")` | new column `enrolled` = **how many rows** are in the pile (counts everyone, even missing values) | AM 4, PM 4 |\n| `complete_pairs=(\"gain\", \"count\")` | new column `complete_pairs` = how many **non-missing gains** | AM 3, PM 4 |\n| `mean_gain=(\"gain\", \"mean\")` | new column `mean_gain` = **average gain**, skipping missing | AM 8.33, PM 3.50 |\n| `report.round(2)` | show the numbers with 2 decimals (the stored values aren't changed) | DataFrame (2 × 3) |\n\n**Read each `name=(\"column\", \"function\")` as:** \"make a column called *name* by applying *function* to *column* in each group.\"\n\n**In one sentence:** for each section we counted the students, counted the students with both scores, and averaged their gains: AM improved by 8.33 points on average (3 students), PM by 3.50 (4 students).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-paired-exp",
    "label": "Explained · 5 · Two ways to compute the AM change (5.0 vs 8.33)",
    "question": "",
    "code": "am = gradebook.loc[gradebook[\"section\"].eq(\"AM\")]\nprint(am[[\"quiz_1\", \"quiz_2\"]].agg([\"count\", \"mean\"]))\n#>        quiz_1  quiz_2\n#> count     4.0     3.0\n#> mean     65.0    70.0\nprint(\"Difference of available-score means:\", am[\"quiz_2\"].mean() - am[\"quiz_1\"].mean())\n#> Difference of available-score means: 5.0\npaired_am = am.dropna(subset=[\"quiz_1\", \"quiz_2\"])\nprint(paired_am[[\"quiz_1\", \"quiz_2\"]].mean().round(2))\n#> quiz_1    61.67\n#> quiz_2    70.00\n#> dtype: float64\nprint(\"Mean of paired gains:\", round(paired_am[\"gain\"].mean(), 2))\n#> Mean of paired gains: 8.33",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `gradebook.loc[gradebook[\"section\"].eq(\"AM\")]` | keep only the AM students | DataFrame `am` (4 rows) |\n| `am[[\"quiz_1\", \"quiz_2\"]]` | just the two quiz columns | DataFrame (4 × 2) |\n| `.agg([\"count\", \"mean\"])` | for **each column**: how many non-missing values, and their average | DataFrame (2 × 2): rows `count`, `mean` |\n| `am[\"quiz_2\"].mean() - am[\"quiz_1\"].mean()` | average of the 3 Quiz 2 scores minus average of the 4 Quiz 1 scores | `5.0` (compares **different students**) |\n| `am.dropna(subset=[\"quiz_1\", \"quiz_2\"])` | drop any row missing either quiz (removes Cam) | DataFrame `paired_am` (3 rows) |\n| `paired_am[[\"quiz_1\", \"quiz_2\"]].mean()` | average of each column, same 3 students | Series: 61.67, 70.00 |\n| `paired_am[\"gain\"].mean()` | average of the 3 individual gains | `8.33` |\n| `round(x, 2)` | round to 2 decimals for printing | |\n\n**In one sentence:** \"average Quiz 2 minus average Quiz 1\" gives 5.0 only because Cam is in one average and not the other; using the same three students both ways gives 8.33.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-retake-exp",
    "label": "Explained · 6 · duplicated(keep=False) and pivot_table(aggfunc=\"max\"): the retake rule",
    "question": "",
    "code": "retake = pd.DataFrame({\"student_id\": [101], \"quiz\": [\"quiz_2\"], \"score\": [88]})\nattempts = pd.concat([enrolled[key + [\"score\"]], retake], ignore_index=True)\nrepeated = attempts.duplicated(key, keep=False)\nprint(attempts.loc[repeated].to_string(index=False))\n#>  student_id   quiz  score\n#>         101 quiz_2     68\n#>         101 quiz_2     88\nprint(len(attempts), \"attempts;\", len(attempts.drop_duplicates(key)), \"student–quiz pairs\")\n#> 16 attempts; 15 student–quiz pairs\nbest = attempts.pivot_table(\n    index=\"student_id\", columns=\"quiz\", values=\"score\", aggfunc=\"max\",\n)\ngains = best[\"quiz_2\"] - best[\"quiz_1\"]\nam_ids = roster.loc[roster[\"section\"].eq(\"AM\"), \"student_id\"]\nprint(gains.reindex(am_ids).rename(\"gain\"))\n#> student_id\n#> 101    28.0\n#> 107     NaN\n#> 113     9.0\n#> 119     8.0\n#> Name: gain, dtype: float64\nprint(\"AM complete pairs:\", gains.reindex(am_ids).count())\n#> AM complete pairs: 3\nprint(\"AM mean gain:\", gains.reindex(am_ids).mean())\n#> AM mean gain: 15.0",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `retake = pd.DataFrame({...})` | one new row: Ari, Quiz 2, 88 | DataFrame (1 × 3) |\n| `enrolled[key + [\"score\"]]` | `key + [\"score\"]` joins two lists → `[\"student_id\", \"quiz\", \"score\"]`; keep those columns | DataFrame (15 × 3) |\n| `pd.concat([..., retake], ignore_index=True)` | add the retake row underneath | DataFrame `attempts` (16 × 3) |\n| `attempts.duplicated(key, keep=False)` | True for **every** row whose (ID, quiz) pair appears more than once — both copies, not just the second | True/False Series `repeated` (16) |\n| `attempts.loc[repeated]` | show those rows | Ari's 68 and 88 |\n| `attempts.drop_duplicates(key)` | keep the **first** row of each pair (used here only to count pairs) | 15 rows |\n| `attempts.pivot_table(..., aggfunc=\"max\")` | like `.pivot()`, but when a cell gets several scores, **keep the highest** | DataFrame `best` (8 × 2); Ari's Quiz 2 = 88 |\n| `best[\"quiz_2\"] - best[\"quiz_1\"]` | each student's gain under the new rule | Series `gains` (8) |\n| `roster.loc[roster[\"section\"].eq(\"AM\"), \"student_id\"]` | the IDs of the AM students | Series `am_ids`: 101, 107, 113, 119 |\n| `gains.reindex(am_ids)` | pick those IDs out of `gains`, in that order | Series (4): 28, NaN, 9, 8 |\n| `.rename(\"gain\")` | give the Series a name (prints as `Name: gain`) | |\n| `.count()` / `.mean()` | non-missing gains / their average | `3` / `15.0` |\n\n**In one sentence:** we found Ari's two Quiz 2 attempts, kept the higher one (88) as the grading rule says, and recalculated: Ari's gain is now 28, so the AM average rises to 15.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-aggfunc-exp",
    "label": "Explained · 6 · pivot_table without aggfunc (it averages)",
    "question": "",
    "code": "avg = attempts.pivot_table(index=\"student_id\", columns=\"quiz\", values=\"score\")\nprint(avg.loc[101])\n#> quiz\n#> quiz_1    60.0\n#> quiz_2    78.0\n#> Name: 101, dtype: float64\navg_gain = (avg[\"quiz_2\"] - avg[\"quiz_1\"]).reindex(am_ids)\nprint(\"AM mean gain if attempts are averaged:\", round(avg_gain.mean(), 2))\n#> AM mean gain if attempts are averaged: 11.67",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `attempts.pivot_table(index=..., columns=..., values=...)` | same as before but **no `aggfunc`**, so pandas uses the default: **mean** | DataFrame `avg`; Ari's Quiz 2 = (68 + 88)/2 = 78 |\n| `avg.loc[101]` | Ari's row | Series: 60.0, 78.0 |\n| `(avg[\"quiz_2\"] - avg[\"quiz_1\"]).reindex(am_ids)` | gains under \"average the attempts\", for the AM students | Series (4) |\n| `round(avg_gain.mean(), 2)` | their average | `11.67` |\n\n**In one sentence:** forgetting `aggfunc=` silently averages the retakes and gives 11.67 instead of 15, so always write the rule out.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-stack-exp",
    "label": "Explained · 7 · .unstack() / .stack(): moving labels between rows and columns",
    "question": "",
    "code": "two_students = indexed.loc[[101, 104], \"score\"]\ntwo_wide = two_students.unstack(\"quiz\")\nprint(two_wide)\n#> quiz        quiz_1  quiz_2\n#> student_id\n#> 101             60      68\n#> 104             82      85\nprint(two_wide.stack().rename(\"score\"))\n#> student_id  quiz\n#> 101         quiz_1    60\n#>             quiz_2    68\n#> 104         quiz_1    82\n#>             quiz_2    85\n#> Name: score, dtype: int64",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `indexed.loc[[101, 104], \"score\"]` | Ari's and Bo's scores (a list of outer labels) from the two-level table | Series `two_students` (4), index = (ID, quiz) |\n| `.unstack(\"quiz\")` | move the `quiz` part of the row labels **up into column headers** | DataFrame `two_wide` (2 × 2) |\n| `two_wide.stack()` | move the column headers **back down** into the row labels | Series (4), index = (ID, quiz) |\n| `.rename(\"score\")` | name that Series | |\n\n**In one sentence:** `unstack` and `stack` are `pivot` and `melt` for labels that already live in the index: they rearrange the same four numbers without calculating anything.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-concat1-exp",
    "label": "Explained · 7 · pd.concat(axis=1): lining up two columns by ID",
    "question": "",
    "code": "first = quiz1.set_index(\"student_id\")[\"score\"].rename(\"quiz_1\")\nsecond = quiz2.set_index(\"student_id\")[\"score\"].rename(\"quiz_2\")\nside_by_side = pd.concat([first, second], axis=1)\nprint(side_by_side.loc[[101, 107, 125]])\n#>             quiz_1  quiz_2\n#> student_id\n#> 101           60.0    68.0\n#> 107           75.0     NaN\n#> 125            NaN    86.0\nprint(side_by_side.reindex(roster[\"student_id\"]).shape)\n#> (8, 2)",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `quiz1.set_index(\"student_id\")` | make IDs the row labels of quiz 1 | DataFrame (8 × 1) |\n| `[\"score\"]` | take the score column, which keeps the ID labels | Series (8) |\n| `.rename(\"quiz_1\")` | name the Series `quiz_1` (this becomes its column header) | Series `first` |\n| (same for quiz 2) | | Series `second` (8) |\n| `pd.concat([first, second], axis=1)` | put the two Series **side by side**, lining them up by **ID label**; an ID in only one gets `NaN` in the other | DataFrame `side_by_side` (9 × 2): 7 shared IDs + 107 + 125 |\n| `side_by_side.loc[[101, 107, 125]]` | show three example IDs | both scores / only Quiz 1 / only Quiz 2 |\n| `.reindex(roster[\"student_id\"])` | keep the roster IDs only, in roster order | DataFrame (8 × 2) |\n\n**In one sentence:** once the IDs are the labels, `concat(axis=1)` pairs each student's two scores no matter what order the files were in.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-combine-exp",
    "label": "Explained · 7 · combine_first(): filling a gap from a backup",
    "question": "",
    "code": "primary = wide[\"quiz_2\"]\nbackup = pd.Series({101: 69, 107: 80, 125: 86}, name=\"quiz_2\")\nfilled = primary.combine_first(backup).reindex(roster[\"student_id\"])\nsource_check = pd.concat(\n    [primary.rename(\"primary\"), backup.rename(\"backup\"), filled.rename(\"official\")],\n    axis=1,\n)\nprint(source_check.loc[[101, 107, 125]])\n#>      primary  backup  official\n#> 101     68.0    69.0      68.0\n#> 107      NaN    80.0      80.0\n#> 125      NaN    86.0       NaN\nrevised = roster.set_index(\"student_id\").join(wide[[\"quiz_1\"]])\nrevised[\"quiz_2\"] = filled\nrevised[\"gain\"] = revised[\"quiz_2\"] - revised[\"quiz_1\"]\nprint(revised.groupby(\"section\")[\"gain\"].agg([\"count\", \"mean\"]))\n#>          count  mean\n#> section\n#> AM           4   7.5\n#> PM           4   3.5",
    "comment": "| Code | What it's doing, in plain English | What you get back |\n|---|---|---|\n\n| `primary = wide[\"quiz_2\"]` | the official Quiz 2 column | Series (8); Cam is NaN |\n| `pd.Series({101: 69, 107: 80, 125: 86}, ...)` | the backup, built from a dict: keys → labels, values → scores | Series `backup` (3) |\n| `primary.combine_first(backup)` | use the primary value; **only where it's missing**, take the backup's | Series (9): 101 stays 68, 107 becomes 80, 125 added |\n| `.reindex(roster[\"student_id\"])` | keep enrolled students only (drops 125) | Series `filled` (8) |\n| `pd.concat([...rename(\"primary\"), ...rename(\"backup\"), ...rename(\"official\")], axis=1)` | put the three versions side by side to check where each grade came from | DataFrame `source_check` |\n| `roster.set_index(\"student_id\").join(wide[[\"quiz_1\"]])` | roster + the Quiz 1 column | DataFrame `revised` (8 × 3) |\n| `revised[\"quiz_2\"] = filled` | add the filled Quiz 2 column (lined up by ID) | |\n| `revised[\"gain\"] = ...` | recompute each gain; Cam now has 5 | |\n| `revised.groupby(\"section\")[\"gain\"].agg([\"count\", \"mean\"])` | per section: number of gains and their average | DataFrame (2 × 2): AM 4, 7.5; PM 4, 3.5 |\n\n**In one sentence:** we let the backup fill only Cam's missing Quiz 2 (80) while Ari keeps the primary 68, then recomputed: with Cam's gain of 5 included, the AM average drops to 7.5.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "rec-12-glossary-exp",
    "label": "Explained · Every function in Rec 12: what it does and what it returns",
    "question": "",
    "code": "",
    "key": false,
    "lang": "python",
    "comment": "\n| Function | What it does | Returns | R version |\n|---|---|---|---|\n| `pd.DataFrame({...})` | builds a table from a dict of equal-length lists | DataFrame | `data.frame()` / `tibble()` |\n| `df.head(n)` | first `n` rows | DataFrame | `head(df, n)` |\n| `df.assign(col=value)` | copy of `df` with a new/changed column | DataFrame (original unchanged) | `mutate()` |\n| `pd.concat([a, b])` | stacks tables **vertically**, matching column names | DataFrame | `bind_rows()` |\n| `pd.concat([s1, s2], axis=1)` | puts Series **side by side**, matching row labels | DataFrame | `full_join` by key |\n| `ignore_index=True` | renumber rows 0, 1, 2, … after stacking | | |\n| `s.duplicated()` / `df.duplicated(cols)` | True if this value / combination already appeared above | True/False Series | `duplicated()` |\n| `keep=False` | mark **all** copies, not just the repeats after the first | | |\n| `df.drop_duplicates(cols)` | keep only the first row of each combination | DataFrame | `distinct(.keep_all = TRUE)` |\n| `.any()` | is at least one value True? | one True/False | `any()` |\n| `.sum()` on True/False | counts the Trues | a number | `sum()` |\n| `.eq(x)` / `.ne(x)` | `== x` / `!= x`, value by value | True/False Series | `==` / `!=` |\n| `df.set_index(cols)` | moves column(s) into the row labels | DataFrame | `column_to_rownames()` |\n| `df.reset_index()` | moves row labels back into columns | DataFrame | `rownames_to_column()` |\n| `df.sort_index()` | sorts rows by their labels | DataFrame | `arrange()` |\n| `df.loc[label]` / `df.loc[(a, b), col]` | look up by label; a tuple gives the full two-level label | DataFrame / Series / one value | `filter()` |\n| `df.xs(value, level=name)` | every row with that inner-level label | DataFrame | `filter(quiz == ...)` |\n| `a.merge(b, on=, how=)` | joins two tables by a key column | DataFrame | `left_join()` etc. |\n| `how=\"inner\" / \"left\" / \"right\" / \"outer\"` | keep matched / all left / all right / all IDs | | `inner_join` / `left_join` / `right_join` / `full_join` |\n| `left_on=`, `right_on=` | key has different names in each table | | `by = c(\"a\" = \"b\")` |\n| `indicator=True` | adds `_merge`: both / left_only / right_only | extra column | `anti_join()` to find unmatched |\n| `validate=\"one_to_one\"` / `\"many_to_one\"` | stops with an error if a key repeats where it shouldn't | (an error or nothing) | `relationship = \"one-to-one\"` |\n| `suffixes=(a, b)` | renames columns that appear in both tables | | `suffix = c(a, b)` |\n| `a.join(b, how=)` | joins two tables by their **row labels** | DataFrame | `left_join()` by key |\n| `df.pivot(index=, columns=, values=)` | long → wide (needs unique pairs) | DataFrame | `pivot_wider()` |\n| `df.pivot_table(..., aggfunc=)` | long → wide, combining repeats with a rule (default **mean**) | DataFrame | `pivot_wider(values_fn = )` |\n| `df.melt(id_vars=, value_vars=, var_name=, value_name=)` | wide → long | DataFrame | `pivot_longer()` |\n| `s.unstack(level)` / `df.stack()` | row label level → columns / back | DataFrame / Series | `pivot_wider()` / `pivot_longer()` |\n| `df.groupby(col)` | splits rows into groups (a plan, no result yet) | GroupBy object | `group_by()` |\n| `.agg(name=(col, func))` | one summary column per name, one row per group | DataFrame | `summarise(name = func(col))` |\n| `\"size\"` vs `\"count\"` | all rows vs non-missing values | numbers | `n()` vs `sum(!is.na(x))` |\n| `s.mean()` | average, **skipping** NaN | one number | `mean(x, na.rm = TRUE)` |\n| `df.dropna(subset=cols)` | drops rows missing any of those columns | DataFrame | `drop_na(cols)` |\n| `s.reindex(labels)` | picks these labels in this order; NaN for any it doesn't have | Series | `x[labels]` |\n| `a.combine_first(b)` | `a`'s value, or `b`'s where `a` is missing | Series / DataFrame | `coalesce(a, b)` |\n| `.rename(\"name\")` / `.rename(columns={old: new})` | names a Series / renames columns | same type | `rename()` |\n| `.round(2)` | rounds for display | same type | `round(x, 2)` |\n| `.item()` | the single value inside a one-value Series | one value | `x[[1]]` |\n| `.to_string(index=False)` | text version of a table without row numbers | a string | `print(df, row.names = FALSE)` |\n"
   }
  ]
 },
 "hw-04": {
  "type": "hw",
  "num": "04",
  "title": "Python basics, NumPy and pandas (GDP vs GDI growth): what each question needs",
  "date": "",
  "exams": [
   "Python Quiz"
  ],
  "topics": [
   "python",
   "list",
   "append",
   "extend",
   "dict",
   "numpy",
   "random normal",
   "matrix",
   "boolean subsetting",
   "copy",
   "row sums",
   "dtype",
   "pandas",
   "read_csv",
   "missing values",
   "correlation",
   "new column"
  ],
  "pdfs": [
   {
    "name": "Homework Assignment 4.Rmd",
    "size": 3032,
    "type": "text/plain"
   }
  ],
  "notes": "**Homework 4, due Tuesday, November 17 by 11:59 PM.** Python chunks only (no R). Three parts, 12 points each: basic Python, NumPy, pandas (GDP vs GDI growth from the Federal Reserve).\n\n**This page has no answers.** Each question lists what it needs and where on this site that tool is explained, so you can write the code yourself. The assignment file is attached above.\n\n**Setup:** open `Python.Rproj`, start a new R Markdown file, and use `{python}` chunks (Py 14 → *R Markdown / Quarto*). The pandas part reads data from the internet, so knit while online.\n\n| Part | Tools | Where |\n|---|---|---|\n| Basic Python | lists `[ ]`, `.append()` / `.extend()`, dicts `{key: value}`, changing a dict by key | Py 15, Py 16 |\n| NumPy | `np.random.normal(loc, scale, size)`, `[row, col]` and True/False subsetting, `.copy()`, `.sum(axis=)`, `.dtype` | Py 16 |\n| pandas | `.shape`, `.index.min()` / `.max()`, `.isna().sum()`, `.corr()`, new columns | Py 17, Py 18, Rec 10 |\n\n**Submitting (from Lecture 19):** upload **only the PDF**, not the .Rmd. Replace the **entire YAML block** at the top of the file with:\n\n```\n---\ntitle: \"UNSTAT2102: Homework 4\"\nauthor: \"Due Tuesday November 17 by 11:59PM\"\noutput: \n  pdf_document: \n    number_sections: true\n    pandoc_args: --listings\nheader-includes:\n  - \\lstset{breaklines=true, basicstyle=\\ttfamily\\small}\n---\n```\n\n`--listings` + `breaklines=true` wrap long code lines so they don't run off the PDF page.",
  "takeaways": [
   "Lists change in place with .append(one) / .extend(several); a dict changes with d[key] = value.",
   "np.random.normal(loc=mean, scale=sd, size=(rows, cols)) makes a random matrix.",
   "Filter rows of a matrix with a True/False array from one column: m[cond, :]; add .copy() for a separate object.",
   ".sum(axis=1) adds across each row; .sum(axis=0) down each column.",
   "With index_col=\"quarter\", the dates are the index: use .index for the date range.",
   "df.isna().sum() counts missing values per column; Series.corr() uses only pairs where both are present.",
   "Averaging two columns: (a + b) / 2 is NaN if either is missing; df[[a, b]].mean(axis=\"columns\") skips the missing one. Decide which you want."
  ],
  "updatedAt": "2026-11-16T20:00:00Z",
  "chunks": [
   {
    "id": "hw-04-q1",
    "label": "Basic Python · Columbia Courses",
    "question": "Create a list that has the course abbreviations (letters and numbers) for all the courses that you have completed at Columbia, not including this semester. You should assign it to a symbol.",
    "code": "",
    "comment": "**This needs:** a **list** of **strings** in square brackets, assigned with `=` (not `<-`).\n\n**Look at:** Py 15 → *Lists: [ ], len(), mixed types* and *Strings: quotes*. Function finder: *[ ] list / len() / .append()*.\n\n**Watch out:** every abbreviation needs quotes, and items are separated by commas.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-04-q2",
    "label": "Basic Python · List Extension",
    "question": "Modify the list (in place) that you created in the previous subproblem to include the course abbreviations for all of the classes that you are taking this semester.",
    "code": "",
    "comment": "**This needs:** changing the **same** list object (\"in place\"), adding **several** items.\n\n**Look at:** Py 16 → *Changing lists and dicts: .insert(), x[i] =, .update()* and Py 15 → *Lists aren't vectors: + joins*.\n\n**Think about:** `.append()` adds **one** item (a list passed to it becomes one nested item); `.extend()` adds each item of a list. `x = x + [...]` builds a **new** list rather than modifying in place. These methods return `None`, so don't write `x = x.extend(...)`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-04-q3",
    "label": "Basic Python · Months and Days",
    "question": "Create a dictionary whose keys are the months and whose values are the number of days in the corresponding month in 2026. You should assign it to a symbol.",
    "code": "",
    "comment": "**This needs:** a **dict** `{key: value, ...}` with 12 string keys and whole-number values. 2026 is **not** a leap year.\n\n**Look at:** Py 15 → *Dictionaries: { key: value }, look up by name*. Function finder: *{key: value} dict*.\n\n**Watch out:** keys are strings, so they need quotes; use `:` between key and value and `,` between pairs.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-04-q4",
    "label": "Basic Python · Leap Years",
    "question": "Now presume it is a leap year like 2028. Modify the dictionary that you created in the previous problem to include the correct number of days in February.",
    "code": "",
    "comment": "**This needs:** changing **one value** of an existing dict **by its key**.\n\n**Look at:** Py 16 → *Changing lists and dicts: .insert(), x[i] =, .update()* and *Subsetting a dict by key, not by position*.\n\n**Watch out:** use exactly the same key spelling as in your dict (case matters).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-04-q5",
    "label": "Using NumPy · Creating a Matrix",
    "question": "Create a two-dimensional numpy array with 10 rows and 5 columns where each element of that matrix is drawn independently from a normal distribution with a mean of 2 and a standard deviation of 3. You should assign it to a symbol.",
    "code": "",
    "comment": "**This needs:** `np.random.normal()` with the mean as `loc`, the standard deviation as `scale`, and a `size` that is a (rows, columns) **tuple**.\n\n**Look at:** Py 16 → *Random numbers: np.random.normal(loc, scale, size)* and *2D arrays (matrices)*. Function finder: *np.random.normal() / np.random.seed()*.\n\n**Think about:** setting a seed first (`np.random.seed(...)`) makes your knitted numbers reproducible. Check the result with `.shape`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-04-q6",
    "label": "Using NumPy · Subsetting a Matrix",
    "question": "Create a copy of a new matrix that consists of all the columns of the matrix you created in the previous subproblem where the value in the initial column is greater than 1. You should assign it to an object.",
    "code": "",
    "comment": "**This needs:** (1) the **first column** of the matrix (`[:, 0]`, position 0), (2) a **True/False array** from comparing it to 1, (3) using that array to pick **rows** while keeping **all columns**, (4) `.copy()` so it's a separate object.\n\n**Look at:** Py 16 → *Subsetting arrays by position: [row, col]*, *Subsetting arrays by bool: keep rows that meet a condition* and *Copy behavior: an array slice is a view*.\n\n**Check:** the result should still have 5 columns and fewer than 10 rows (it's random, so the exact number varies).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-04-q7",
    "label": "Using NumPy · Rowsums",
    "question": "Create a vector that contains the sum across each row of the matrix in the previous subproblem. You should assign it to an object.",
    "code": "",
    "comment": "**This needs:** a sum along the **row** direction: one number per row.\n\n**Look at:** Py 16 → *Summaries by column or row: np.apply_along_axis() and axis=* and *Common methods: .sum()*.\n\n**Check:** the result's length should equal the number of **rows** of the subsetted matrix. If it equals 5, you summed the columns instead.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-04-q8",
    "label": "Using NumPy · Data Type",
    "question": "What is the type of object common to all elements of the vector in the previous subproblem?",
    "code": "",
    "comment": "**This needs:** the **element type** of a NumPy array, not the type of the array itself.\n\n**Look at:** Py 16 → *Arrays are homogeneous: .dtype and .shape*. Function finder: *.shape / .dtype*.\n\n**Think about:** `type(x)` tells you it's an array; `x.dtype` tells you what every element is.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-04-setup",
    "label": "Using pandas · Setup code from the assignment (run as given)",
    "question": "Execute the following to download the GDP and GDI growth data from the United States Federal Reserve.",
    "code": "import pandas as pd\n\nurl = (\"https://fred.stlouisfed.org/graph/fredgraph.csv\"\n       \"?id=A191RL1Q225SBEA,A261RL1Q225SBEA\")\ngrowth = pd.read_csv(url,\n                     header=0,\n                     names=[\"quarter\", \"gdp_growth\", \"gdi_growth\"],\n                     parse_dates=[\"quarter\"],\n                     index_col=\"quarter\")",
    "comment": "This is the assignment's own code, copied so you can paste it. What each argument does:\n\n| Argument | Does |\n|---|---|\n| `header=0` | the first line of the file is the header |\n| `names=[...]` | rename the three columns |\n| `parse_dates=[\"quarter\"]` | read the quarter column as **dates** |\n| `index_col=\"quarter\"` | make the dates the **index** (row labels), not a column |\n\nSo `growth` has **two** columns, and the dates live in `growth.index`.\n\n**Look at:** Py 18 → *pd.read_csv()*.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-04-q9",
    "label": "Using pandas · Observations",
    "question": "How many observations are there and what is the date range that they span?",
    "code": "",
    "comment": "**This needs:** the number of **rows**, and the first and last date. The dates are the **index** (because of `index_col`).\n\n**Look at:** Py 18 → *Attributes: .shape vs .size* (rows = `.shape[0]`, not `.size`). For the dates, the index has `.min()` and `.max()` like a Series.\n\n**Watch out:** `.size` counts cells (rows × 2 columns), not observations.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-04-q10",
    "label": "Using pandas · Missing Values",
    "question": "How many values are missing on each of the variables in growth?",
    "code": "",
    "comment": "**This needs:** True/False for missing, then a count **per column**.\n\n**Look at:** Rec 10 → *6 · Missing values: .isna(), .notna(), .isna().sum()* (the table row \"missing per column\"). Py 18 → *Functions on a column*.\n\n**Watch out:** never test with `== np.nan`; it's always False.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-04-q11",
    "label": "Using pandas · Correlation",
    "question": "What is the correlation between the observed values of GDP growth and GDI growth?",
    "code": "",
    "comment": "**This needs:** Pearson correlation between two **Series** (columns).\n\n**Look at:** Py 18 → *Functions on a column: ... .corr()* and Rec 10 → *9 · Duplicate labels and .corr()*.\n\n**Think about:** \"observed values\" is a hint: `.corr()` already uses only the quarters where **both** values are present. You can confirm how many pairs that is with `.notna()` and `.all(axis=\"columns\")` (Rec 10).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-04-q12",
    "label": "Using pandas · Gross Domestic Output",
    "question": "Many economists contend that the average of GDP growth and GDI growth is a more reliable measure of the change in output. Create a new column within growth called gdo_growth that computes this average.",
    "code": "",
    "comment": "**This needs:** a **new column** assigned with brackets, computed from two existing columns.\n\n**Look at:** Py 18 → *A new column: tips['tip_pct'] = ...* and Rec 10 → *4 · New columns* and *6 · Summaries per column or per row: axis=*.\n\n**Think about:** there are two ways to average, and they differ only in quarters where one value is missing: arithmetic on the two columns gives `NaN` there, while a row mean with `axis=\"columns\"` skips the missing one. Decide which is the right \"average\" and say so in your answer.\n\n**Watch out:** create it with `growth[\"gdo_growth\"] = ...`; `growth.gdo_growth = ...` does not add a column.",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "hw-06": {
  "type": "hw",
  "num": "06",
  "title": "USDA foods (JSON, explode, merge) and 2012 donations: what each question needs",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "read_json",
   "dtypes",
   "lambda",
   "apply",
   "explode",
   "to_list",
   "to_numpy",
   "index alignment",
   "drop",
   "rename",
   "merge",
   "validate",
   "nunique",
   "boolean mask",
   "value_counts",
   "groupby",
   "sum",
   "idxmax",
   "str.contains"
  ],
  "pdfs": [
   {
    "name": "Homework Assignment 6.Rmd",
    "size": 2252,
    "type": "text/plain"
   }
  ],
  "notes": "**Homework 6, due Sunday, December 13 by 11:59 PM.** Python chunks only. Two datasets: USDA foods (a JSON file with lists inside cells) and 2012 presidential donations (FEC, about 1 million rows).\n\n**This page has no answers.** Each question lists what it needs and where on this site that tool is explained. Three short **concept demos** on made-up data cover the tools the lectures haven't: `explode()`, copying a column after `explode()`, and merging tables that share a column name. The assignment file is attached above.\n\n**Setup:** open `Python.Rproj`, start a new R Markdown file, and use `{python}` chunks (Py 14 → *R Markdown / Quarto*). Both datasets come from the internet, so knit while online.\n\n| Question | Tools | Where |\n|---|---|---|\n| 1 Top-level structure | `.dtypes`, `type()` on one cell | Py 17, Py 18 |\n| 2 Portions | `.apply(lambda x: ...)`, `x[0]`, dict by key, one-line if-else | Py 16, Py 20, Py 21 |\n| 3 Nutrients | `explode()`, `.to_list()`, `.to_numpy()` (index alignment) | Demo below, Rec 10 |\n| 4 Joining | `.drop()`, `.rename(columns=)`, `pd.merge(on=, validate=)` | Rec 12, Py 21 |\n| 5 Caffeine | mask, `.nunique()` | Rec 10 |\n| 6 Two candidates | masks on `cand_nm` | Py 18, Rec 10 |\n| 7–8 States | `.value_counts()`, `.groupby().sum()`, `.idxmax()` | Py 17, Py 18 |\n| 9 Columbia | mask with `&`, `.sum()` | Rec 10, Py 18 |\n\n**The traps were checked on what appears to be the same data** (the USDA and FEC files from *Python for Data Analysis*, which match the assignment's columns): 460 foods have no portions, the copied `id` fails on duplicate labels, caffeine is listed with value 0 for most foods, some foods repeat a nutrient, and FEC amounts include refunds.\n\n**Submitting:** upload **only the PDF**. Same YAML fix as HW 4 so long lines wrap:\n\n```\n---\ntitle: \"UNSTAT2102: Homework 6\"\nauthor: \"Due Sunday December 13 by 11:59PM\"\noutput: \n  pdf_document: \n    number_sections: true\n    pandoc_args: --listings\nheader-includes:\n  - \\lstset{breaklines=true, basicstyle=\\ttfamily\\small}\n---\n```\n\n**Don't print whole tables** (389,000 nutrient rows, 1 million donations): use `.head()`, `.shape`, or the one number asked for, or the PDF will be hundreds of pages.",
  "takeaways": [
   "pd.read_json() reads a list of {key: value} records; a cell can hold a whole list, and .dtypes calls it object.",
   "s.apply(lambda x: x[0] if len(x) > 0 else None): guard x[0] against empty lists.",
   "explode() keeps the old index, so labels repeat. Copy a column onto a fresh DataFrame with .to_numpy() (by position), not by label.",
   "Rename clashing columns before merge, or you get meaningless _x / _y. One row per nutrient-within-food = as many rows as nutrients.",
   "\"How many foods\" = .nunique() on the id, not the number of rows. Listed with value 0 is not the same as containing it.",
   "Each FEC row is a donation, not a person. Count rows/people with value_counts or nunique; add money with groupby().sum() (refunds are negative)."
  ],
  "updatedAt": "2026-12-09T04:00:00Z",
  "chunks": [
   {
    "id": "hw-06-setup-food",
    "label": "USDA foods · Setup code from the assignment (run as given)",
    "question": "First, execute this, which has information from the United States' Department of Agriculture on various foods.",
    "code": "import pandas as pd\nfood = pd.read_json(\"https://tinyurl.com/5206usda\")",
    "comment": "This is the assignment's own code, copied so you can paste it.\n\n**What you get:** one row per **food** (about 6,600). Most columns are ordinary values, but two cells hold **whole lists**: every `portions` cell is a list of dicts (amount, unit, grams), and every `nutrients` cell is a list of dicts (value, units, description, group). The rest of the homework is about unpacking those two.\n\n**New tool:** `pd.read_json()` is `pd.read_csv()` for a `.json` file. A JSON file is a list of `{key: value}` records, so each record becomes a row and each key a column.\n\n**Look at:** Py 15 → *Dictionaries: { key: value }* (each nutrient is one dict). Knit while online: the file comes from the internet.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-06-q1",
    "label": "Top-level Structure",
    "question": "What are the types of each field in food?",
    "code": "",
    "comment": "**This needs:** the type of every column at once.\n\n**Look at:** Py 17 / Py 18 → *Attributes: .shape vs .size, .index, .columns, .axes, .dtypes*. Function finder: *.shape / .size / .columns / .index / .dtypes*.\n\n**Think about:** `.dtypes` calls text columns **and** the list columns `object` (newer pandas shows text as `str`). `object` just means \"Python objects, not numbers\", so it hides what's really inside. To say what a `portions` or `tags` cell actually is, look at **one cell**: `type(food.tags[0])`, `type(food.portions[0])`, `type(food.portions[0][0])`. A complete answer names both: the pandas dtype, and that `tags` / `portions` / `nutrients` hold lists (of strings / of dicts).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-06-toy-lambda",
    "label": "Concept demo (not the homework data) · lambda on a column of lists, and the empty-list trap",
    "question": "",
    "code": "import pandas as pd\n\npitches = pd.DataFrame({\n    \"pitcher\": [\"Ava\", \"Bea\", \"Cam\"],\n    \"speeds\": [[61, 63], [], [58]]\n})\n\n# pitches.speeds.apply(lambda x: x[0])\n#> IndexError: list index out of range      (Bea's list is empty)\n\npitches[\"first_speed\"] = pitches.speeds.apply(lambda x: x[0] if len(x) > 0 else None)\npitches\n#>   pitcher    speeds  first_speed\n#> 0     Ava  [61, 63]         61.0\n#> 1     Bea        []          NaN\n#> 2     Cam      [58]         58.0",
    "comment": "**Why it's here:** Q2 runs a `lambda` on every cell of a list column. This tiny made-up table shows the pattern and the one thing that breaks it.\n\n**Reading the line:**\n- `.apply(f)` on a **Series** runs `f` once per cell; `x` is that cell, here a whole list.\n- `x[0]` is the first item (Python counts from 0, Py 16).\n- `A if condition else B` is the one-line if-else (Py 20 → *Defaults and one-line if-else*), so empty lists give `None`, which pandas shows as `NaN`.\n\n**In the homework:** the first portion is itself a **dict**, so you still have to pull one value out of it by its **key** (Py 16 → *Subsetting a dict by key*).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-06-q2",
    "label": "Portions Information",
    "question": "The portions field can contain one or several entries that depend on the units used to measure the recommended portion. Use a lambda function to replace the portions field with the number of grams from the first portion given for each observation.",
    "code": "",
    "comment": "**This needs:** (1) `food.portions.apply(lambda x: ...)`, (2) the **first** item of the list, (3) the value under the `'grams'` key of that dict, (4) assigning the result back to `food['portions']` so it **replaces** the column.\n\n**Look at:** the demo above; Py 21 → *Make a column name for each measurement: .apply(lambda x: ...)*; Py 16 → *Subsetting a dict by key*.\n\n**Watch out:** a few hundred foods have an **empty** `portions` list, so plain `x[0]` stops with `IndexError: list index out of range`. Decide what those foods should get (the demo uses `None` → `NaN`) and say so.\n\n**Check:** afterwards `food.portions.dtype` should be a number type (`float64`), not `object`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-06-setup-nutr",
    "label": "Nutrients Information · Setup code from the assignment (run as given)",
    "question": "Each food item has many nutrients, which are given in the nutrients field of food. First, call",
    "code": "nutrients_food = food.explode('nutrients')\nnutrients = pd.DataFrame(nutrients_food.nutrients.to_list())",
    "comment": "**What each line does:**\n\n| Line | Does |\n|---|---|\n| `food.explode('nutrients')` | one row per **nutrient** instead of per food; the food's other columns are repeated on each of its rows |\n| `.nutrients.to_list()` | a plain Python list of all the nutrient dicts |\n| `pd.DataFrame(...)` | turns that list of dicts into columns `value`, `units`, `description`, `group` |\n\nSo `nutrients` has the nutrient facts but **no** `id`: it doesn't know which food each row came from. That's Q3.\n\n**Check:** both should have the same number of rows (about 389,000): `nutrients_food.shape[0] == nutrients.shape[0]`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-06-toy-explode",
    "label": "Concept demo (not the homework data) · explode() repeats the index, and copying a column across",
    "question": "",
    "code": "games = pd.DataFrame({\n    \"game\": [1, 2],\n    \"stats\": [[{\"stat\": \"K\", \"n\": 7}, {\"stat\": \"BB\", \"n\": 2}],\n              [{\"stat\": \"K\", \"n\": 5}]]\n})\n\nlong = games.explode(\"stats\")\nlong\n#>    game                   stats\n#> 0     1   {'stat': 'K', 'n': 7}\n#> 0     1  {'stat': 'BB', 'n': 2}      <- index 0 twice\n#> 1     2   {'stat': 'K', 'n': 5}\n\nstats = pd.DataFrame(long.stats.to_list())\nstats\n#>   stat  n\n#> 0    K  7\n#> 1   BB  2                             <- brand-new index 0, 1, 2\n#> 2    K  5\n\nstats[\"game\"] = long[\"game\"]\n#> ValueError: cannot reindex on an axis with duplicate labels\n\nstats[\"game\"] = long[\"game\"].to_numpy()   # values only, by position\nstats\n#>   stat  n  game\n#> 0    K  7     1\n#> 1   BB  2     1\n#> 2    K  5     2",
    "comment": "**Why it's here:** this is exactly the trap in Q3, on three rows you can see.\n\n**What happens:**\n- `explode()` **keeps the original row labels**, so a game with two stats gets index `0` twice.\n- `pd.DataFrame(... .to_list())` starts a **new** index `0, 1, 2`.\n- `stats[\"game\"] = long[\"game\"]` makes pandas **match labels**, not positions (Rec 10 → *5 · Arithmetic matches labels*). With repeated labels it can't decide which row goes where, so it refuses.\n- `.to_numpy()` (or `.values`, Py 17) strips the labels and copies **by position**. That's safe here because both tables come from the same exploded rows **in the same order**.\n\n**Other fix:** `long.reset_index(drop=True)` first, so both have `0, 1, 2`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-06-q3",
    "label": "Nutrients Information · copy the id",
    "question": "Second, copy the id field from nutrients_food into nutrients.",
    "code": "",
    "comment": "**This needs:** a new column `nutrients['id']` filled from `nutrients_food['id']`, row by row **by position**.\n\n**Look at:** the demo above; Rec 10 → *4 · New columns* and *5 · Arithmetic matches labels*; Py 17 → *.values*.\n\n**Watch out:** the obvious one-liner `nutrients['id'] = nutrients_food['id']` fails with `ValueError: cannot reindex on an axis with duplicate labels`. The index of `nutrients_food` repeats; the index of `nutrients` doesn't.\n\n**Check:** `nutrients['id'].isna().sum()` is 0, and `nutrients['id'].nunique()` equals the number of foods.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-06-toy-merge",
    "label": "Concept demo (not the homework data) · two tables with the same column name",
    "question": "",
    "code": "roster = pd.DataFrame({\"game\": [1, 2], \"stat\": [\"home\", \"away\"]})\n\npd.merge(stats, roster, on=\"game\").columns.tolist()\n#> ['stat_x', 'n', 'game', 'stat_y']      <- two different things both called \"stat\"\n\npd.merge(stats.rename(columns={\"stat\": \"stat_type\"}), roster, on=\"game\")\n#>   stat_type  n  game  stat\n#> 0         K  7     1  home\n#> 1        BB  2     1  home\n#> 2         K  5     2  away",
    "comment": "**Why it's here:** in Q4 both tables have a `description` and a `group` column, but they mean different things (the **food's** name/group vs. the **nutrient's** name/group). That's the assignment's hint.\n\n**What happens:** `merge` keeps both and tacks on `_x` / `_y`. It runs fine, but `_x` vs `_y` tells you nothing about which is which. Rename first with `.rename(columns={old: new})` (a dict, Py 15) so every column name says what it is.\n\n**Look at:** Py 21 → *Join the three tables: ratings.merge(movies, on=...)*; Rec 12 → *3 · Different key names: left_on= / right_on=*.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-06-q4",
    "label": "Joining",
    "question": "First, drop the nutrients field from food because it is made redundant by the nutrients dataframe created in the previous subproblem. Second, combine food with nutrients in order to create a dataframe that is tidy by nutrient-within-food. Hint: You may want to rename some of the columns in nutrients or food in order to avoid giving the same name to different variables.",
    "code": "",
    "comment": "**This needs:** (1) `.drop(columns=...)` (or `axis=1`) and **assign it back**, (2) `.rename(columns={...})` on the clashing columns, (3) `pd.merge(..., on='id')`.\n\n**Look at:** Rec 10 → *5 · .reindex() and .drop()*; Rec 12 → *3 · The four join types* and *3 · Attach a section to every score: many_to_one + inner join*; Py 21 → *Join the three tables*.\n\n**Think about:** \"tidy by nutrient-within-food\" means **one row per nutrient of each food**, with that food's facts repeated on its rows. So the result should have as many rows as `nutrients`, not as `food`. Many nutrient rows match **one** food: `validate=\"many_to_one\"` checks that for you (Rec 12).\n\n**Watch out:** do Q2 first so `portions` is already grams. `food.drop(...)` alone doesn't change `food`; it returns a new table.\n\n**Check:** `combined.shape[0] == nutrients.shape[0]`, and `combined.columns` has no `_x` / `_y`.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "hw-06-q5",
    "label": "Caffeine",
    "question": "Using the combined dataframe that you created in the previous problem, how many foods contain caffeine as one of their nutrients?",
    "code": "",
    "comment": "**This needs:** (1) the rows where the nutrient's name is `'Caffeine'` (a True/False mask, Py 18 → *.loc[condition]*), (2) the number of **different foods** in those rows.\n\n**Look at:** Rec 10 → *3 · Filtering rows with a Boolean mask* and *7 · unique(), value_counts()*. Check the spelling first: `combined[nutrient_col].str.contains('affein').any()` (Py 18 → *Text columns*).\n\n**Watch out (two traps, both real in this data):**\n- **Rows ≠ foods.** Some foods list the same nutrient more than once, so counting rows overcounts. Count unique `id`s (`.nunique()`).\n- **Listed ≠ contains.** Most foods that list caffeine list it with a value of **0**. \"Contain caffeine\" could mean *listed* or *amount > 0*, and the two answers are very different. Pick one, say which in a sentence, and (better) report both.\n\n**Watch out:** filter on the **nutrient's** description, not the food's (this is why the rename in Q4 matters).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "hw-06-setup-fec",
    "label": "2012 Election Contributions · Setup code from the assignment (run as given)",
    "question": "First, execute this to download data on individual donations to the presidential campaigns of various candidates in 2012.",
    "code": "donations = pd.read_csv(\"https://tinyurl.com/5206fec\", dtype={'contbr_zip': str})",
    "comment": "This is the assignment's own code. About **1 million rows**, one per **donation** (not per person), so it takes a moment to download.\n\n**Why `dtype={'contbr_zip': str}`:** ZIP codes look like numbers, but as numbers `02139` would lose its leading 0. Reading them as text keeps them exact (Py 17 → *dtypes*).\n\n**Columns you'll use:** `cand_nm` (candidate), `contbr_nm` (donor name), `contbr_st` (state), `contbr_employer`, `contb_receipt_amt` (dollars).\n\n**Look at:** Py 18 → *pd.read_csv()*.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-06-q6",
    "label": "2012 Election Contributions · Obama and Romney dataframes",
    "question": "Second, create two separate dataframes for the contributions to Barack Obama (who was the Democratic candidate) and Mitt Romney (who was the Republican candidate).",
    "code": "",
    "comment": "**This needs:** two True/False masks on `cand_nm`, each saved to its own name.\n\n**Look at:** Py 18 → *.head() and .loc[condition]*; Rec 10 → *3 · Filtering rows with a Boolean mask*.\n\n**Watch out:** the names are stored **last name first**. Run `donations.cand_nm.unique()` and copy the exact strings rather than typing `\"Barack Obama\"` (a mask that matches nothing gives an empty table, not an error).\n\n**Check:** both have rows (`.shape`), and `.cand_nm.unique()` on each shows a single name. Add `.copy()` if you'll make new columns on them (Rec 10 → *4 · .copy()*).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "hw-06-q7",
    "label": "State Analysis · most people who donated to Obama",
    "question": "Which state has the most people who donated to Barack Obama?",
    "code": "",
    "comment": "**This needs:** a count per state, then the state with the biggest count.\n\n**Look at:** Py 17 → *A Series of text and .value_counts()* (already sorted, biggest first); or Py 18 → *.groupby()* with `.size()`, then `.idxmax()` (Function finder: *.mean() / .max() / .idxmax()*).\n\n**Think about:** \"people\" vs donations: each **row** is a donation, and one person can donate many times. Strictly, count **distinct donors** per state, e.g. drop repeat donors first with `.drop_duplicates(['contbr_nm', 'contbr_zip'])` (Rec 12 → *6 · Retakes: duplicated(keep=False)*) or use `.groupby('contbr_st').contbr_nm.nunique()`. Say which you did. (The top state is the same either way in this data, but the counts are not.)\n\n**Watch out:** `contbr_st` has more than 50 codes (DC, military codes like AE/AP, foreign entries). They're harmless for \"which is biggest\", but don't be surprised.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "hw-06-q8",
    "label": "State Analysis · most money to Romney",
    "question": "Which state provided the most money to Mitt Romney?",
    "code": "",
    "comment": "**This needs:** a **sum** of `contb_receipt_amt` per state, then the largest.\n\n**Look at:** Py 18 → *Beyond the slides: an average by group with .groupby()* (swap `.mean()` for `.sum()`); Function finder: *.groupby(\"g\")[\"col\"].mean()*; then `.idxmax()` or `.sort_values(ascending=False).head()` (Rec 10 → *7 · sort_values()*).\n\n**Watch out:** some amounts are **negative** (refunds). Summing everything gives *net* money, which is the honest total; say so in a sentence.\n\n**Contrast with Q7:** Q7 *counts* rows/people, Q8 *adds up dollars*. Same `groupby('contbr_st')`, different summary.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "hw-06-q9",
    "label": "Columbia Analysis",
    "question": "Of the contributions made by people whose employer is \"COLUMBIA UNIVERSITY\", how much went to Barack Obama versus Mitt Romney?",
    "code": "",
    "comment": "**This needs:** (1) a mask on `contbr_employer == \"COLUMBIA UNIVERSITY\"` applied to each of your two dataframes (or to `donations`, then grouped by `cand_nm`), (2) `.sum()` of `contb_receipt_amt` for each candidate.\n\n**Look at:** Rec 10 → *3 · Filtering rows with a Boolean mask, &, |*; Py 18 → *.groupby()*.\n\n**Think about:** the question puts the employer in quotes, so the exact match is what's asked. But the data also has `COLUMBIA UNIV`, `COLUMBIA UNIVERSITY MEDICAL CENTER`, `TEACHERS COLLEGE, COLUMBIA UNIVERSITY`, typos like `COLUMBIA UNIVERISTY`, and missing employers. Use `==` for the answer; a one-line note that `.str.contains('COLUMBIA UNIV', na=False)` would catch more (Py 18 → *Text columns*) shows you noticed.\n\n**Watch out:** \"how much\" means **dollars** (`.sum()`), not the number of donations. `&` needs brackets around each condition: `(a == x) & (b == y)`.",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "rev-08": {
  "type": "prac",
  "num": "08",
  "title": "Python Quiz: where everything is in his slides, plus an R Markdown template",
  "date": "",
  "exams": [
   "Python Quiz"
  ],
  "topics": [
   "quiz map",
   "where to find",
   "slides",
   "lecture 18 slide 8",
   "websites",
   "template",
   "r markdown",
   "yaml",
   "setup",
   "imports"
  ],
  "pdfs": [
   {
    "name": "Quiz Template.Rmd",
    "size": 1990,
    "type": "text/plain"
   }
  ],
  "notes": "**During the quiz you can only use his files and the websites he gave**, not this site. So learn *where* things are now. Everything below points into the files on Canvas.\n\n**Fastest way to find a slide:** open the lecture `.html`, click **☰** (bottom-left corner, or press **M**). A list of every slide title appears; click one to jump there. Use the titles in the tables below. **Esc** shows all slides as small tiles. Recitation 10 is a normal web page, so **Cmd + F** works there and it has a table of contents.\n\n**Slide numbers** below count the title slide as 1.\n\n### The quiz in one table: task → where it is\n\n| Task | Code | Where in his files |\n|---|---|---|\n| Read a CSV (URL or file) | `pd.read_csv(\"...\")` | **L18 s3** *Restaurant Tips* · L19 s4 · HW 4 Q3 setup (`names=`, `parse_dates=`, `index_col=`) |\n| Rows × columns | `df.shape`, `len(df)` | **L18 s4** / L17 s18 *Attributes of a DataFrame* |\n| Date range (dates are the index) | `df.index.min()`, `df.index.max()` | L18 s4 (`.index`); **not on a slide**: remember it |\n| **Missing values per column** | `df.isna().sum()` | **L18 s8** *Applying Functions to Dataframes* · Rec 10 §6 |\n| **Correlation** | `df[\"a\"].corr(df[\"b\"])` | **L18 s8** · Rec 10 §9 |\n| **New column** | `df[\"new\"] = ...` | **L18 s8** (`tip_pct`) · Rec 10 §4 |\n| Mean / max / position of max | `.mean()`, `.max()`, `.argmax()` | **L18 s8** |\n| First rows | `df.head()` | L18 s5 |\n| Rows that meet a condition | `df.loc[df.a > 50]` | **L18 s5** *Subsetting a DataFrame I* · Rec 10 §3 |\n| Rows / columns by position | `df.iloc[:3, :3]` | L18 s6 *Subsetting II* · Rec 10 §2 |\n| Pick columns | `df[[\"a\", \"b\"]]` | L18 s7 *Subsetting III* · Rec 10 §2 |\n| Summary of every numeric column | `df.describe()` | L18 s9 *Summaries* |\n| Per column / per row | `df.apply(f, axis=0 / 1)` | L18 s10 *Functions across Dimensions* |\n| Text columns | `.str.contains()`, `.str.upper()` | L18 s11 *Working with String Series* |\n| Ordered categories | `CategoricalDtype([...], ordered=True)` | L18 s11 · L17 s14–15 · L19 s7 |\n| Count each value | `.value_counts()` | L17 s13 · L18 s8 · Rec 10 §7 |\n| Sort, rank, unique | `.sort_values()`, `.rank()`, `.unique()` | Rec 10 §7 |\n| Recode values | `.map({...})`, `.replace({...})` | Rec 10 §8 · L19 s7 |\n| Drop / reorder rows or columns | `.drop()`, `.reindex()` | Rec 10 §5 |\n| Mean by group | `df.groupby(\"g\")[\"x\"].mean()` | **not in his slides**: P4DA ch. 10 (wesmckinney.com/book) |\n| Make a DataFrame / Series | `pd.DataFrame({...})`, `pd.Series(...)` | L17 s12, s16 · Rec 10 §1 |\n| A built-in R dataset | `sm.datasets.get_rdataset(\"mtcars\")` | L17 s17 |\n| **Number of variables** | `df.shape[1]` | L18 s4 / L17 s18 (asked on the Nov 18 quiz) |\n| **Column types / which are strings** | `df.dtypes` (no `( )`), `df.select_dtypes(exclude=\"number\")` | L17, L18, Rec 10 (asked Nov 18) |\n| **Median, quartiles** | `df[\"x\"].median()`, `df[\"x\"].quantile(0.25)` | `.median()` like L18 s8; **`quantile` not on slides**: pandas docs (asked Nov 18) |\n| **Outlier rows (1.5 × IQR)** | `df.loc[(x < q1 - 1.5*iqr) \\| (x > q3 + 1.5*iqr), \"Name\"]` | **not on his slides**; see *Rev 11* G4 (asked Nov 18) |\n| **Which rows are missing** | `df.loc[df[\"x\"].isna(), \"Name\"]` | L18 s5 + s8 · Rec 10 §6 (asked Nov 18) |\n| **Fill missing with the mean** | `df[\"x\"] = df[\"x\"].fillna(df[\"x\"].mean())` | **Rec 10 §6** (asked Nov 18) |\n| **Categorical from counts** | `pd.Categorical.from_codes([0]*5 + [1]*17 + ..., categories=[...], ordered=True)` | **L17 s14–15** · list `*` / `+` L15 (asked Nov 18) |\n| Box plot | `p9.ggplot(df) + p9.geom_boxplot(p9.aes(y=\"x\"))` | not on his slides; L19 s4 grammar (asked Nov 18) |\n\n### NumPy and basic Python (HW 4 Questions 1–2)\n\n| Task | Code | Where |\n|---|---|---|\n| Types, `type()`, `isinstance()` | `type(x)` | L15 s5–6 |\n| Convert types | `int()`, `float()`, `str()`, `bool()` | L15 s10 *Type Coercion* |\n| Lists | `[ ]`, `len()` | L15 s15 *Lists* |\n| Add to a list / dict in place | `.append()`, `.extend()`, `.insert()`, `.update()` | **L16 s6** *Appending and Assigning* |\n| Dictionaries | `{\"key\": value}`, `d[\"key\"] = v` | L15 s16 · L16 s5 *Subsetting by Key* |\n| Tuples, sets, set methods | `( )`, `{ }`, `.union()` | L15 s14, s17–18 |\n| Copies of lists | `y = x.copy()` | L16 s8 *Shallow vs. Deep Copies* |\n| Make an array / matrix | `np.array([[...], [...]])` | L16 s12–13 · L17 s2 |\n| **Random normal matrix** | `np.random.normal(loc=, scale=, size=(r, c))` | **L16 s13** *More Numpy Constructors* · L17 s8 |\n| dtype of an array | `arr.dtype` | L16 s14 *Numpy Arrays Are Homogenous* |\n| **Keep rows by a condition** | `m[m[:, 0] > 1, :]` | **L16 s16** / L17 s4 *Subsetting Numpy Arrays by Bool* |\n| Sum / mean per row or column | `m.sum(axis=1)`, `np.apply_along_axis()` | L16 s18, s20 · L17 s6, s8 |\n| Copy an array | `m.copy()` | L16 s22 / L17 s10 *Copy Behavior* |\n| NaN, inf | `np.nan`, `np.isnan()` | L16 s17 / L17 s5 *Special Values* |\n\n### Plots (Lecture 19)\n\n| Task | Code | Where |\n|---|---|---|\n| ggplot in Python | `p9.ggplot(df) + p9.geom_point(p9.aes(x=\"a\", y=\"b\"))` | **L19 s4** *The plotnine Library* |\n| Histogram with panels | `+ p9.geom_histogram(...) + p9.facet_wrap(\"g\")` | L19 s8 *Answer: Plot* |\n| seaborn plots side by side | `sns.scatterplot(...)`, `sns.histplot(...)`, `plt.subplots(1, 2)` | L19 s11 *Example Code* |\n| Plot straight from a DataFrame | `df[\"x\"].plot.density()`, `df.plot()` | L19 s12 *Plots with Pandas* |\n| Show / save a plot | `plt.show()`, `plt.savefig(\"x.png\")` | L19 s10 *Tutorials* |\n\n### Each lecture, slide by slide\n\n**Lecture 14: Introduction to Python.** 2 What Is Statistical Computing? (textbook link) · 3 TIOBE Index · 4 Installation · 5 Modes of Python · 6 Read-Evaluate-Print Loop · 7 Arithmetic in Python · 8 Python Script · 9 RMarkdown Document · 10 Indentation\n\n**Lecture 15: Containers in Python.** 2 Assignment · 3 Primitive Data Types · 4 Numeric · 5 Types · 6 Integer · 7 Bool · 8 Arithmetic With Bools · 9 String · 10 Type Coercion · 11 Everything in Python Is an Object · 12 Containers · 13 Table of Data Types · 14 Tuples · 15 Lists · 16 Dictionaries · 17 Sets · 18 Methods for Sets\n\n**Lecture 16: Indexing in Python.** 2 Table of Data Types · 3 Methods for Sets · 4 Subsetting by Position · 5 Subsetting by Key · 6 Appending and Assigning · 7 \"Math\" Operations · 8 Shallow vs. Deep Copies · 9 Checking for \"Emptyness\" · 10 The numpy Package · 11 One Dimensional Numpy Arrays · 12 Numpy array · 13 More Numpy Constructors · 14 Numpy Arrays Are Homogenous · 15 Subsetting Numpy Arrays by Position · 16 Subsetting Numpy Arrays by Bool · 17 Special Values in Numpy · 18 Common Numpy Methods · 19 Other Numpy Functions · 20 Applying Numpy Functions · 21 Broadcasting · 22 Copy Behavior\n\n**Lecture 17: Indexing in NumPy (and pandas).** 2 Review of NumPy · 3 Subsetting Numpy Arrays by Position · 4 … by Bool · 5 Special Values · 6 Common Numpy Methods · 7 Other Numpy Functions · 8 Applying Numpy Functions · 9 Broadcasting · 10 Copy Behavior · 11 Connections with R · 12 A Series · 13 Character Representation · 14 Categorical Representation · 15 Auxiliary Functions for Categoricals · 16 DataFrames · 17 MotorTrend's Data on Cars · 18 Attributes of a DataFrame\n\n**Lecture 18: More Pandas.** 2 Schedule · 3 Restaurant Tips · 4 Attributes of a DataFrame · 5 Subsetting a DataFrame I · 6 Subsetting a DataFrame II · 7 Subsetting a DataFrame III · **8 Applying Functions to Dataframes** · 9 Summaries · 10 Functions across Dimensions · 11 Working with String Series\n\n**Lecture 19: Visualization in Python.** 2 Homework (YAML) · 3 Quiz · 4 The plotnine Library · 5 Plot from Previous Slide · 6 Practice · 7 Answer: Recoding · 8 Answer: Plot · 9 Visualization in Python · 10 Tutorials · 11 Example Code · 12 Plots with Pandas\n\n**Recitation 10: Pandas Data Structures** (a regular page with a table of contents): §1 Series and DataFrames · §2 Selecting rows and columns (.loc / .iloc / slicing) · §3 Filtering rows with Boolean conditions · §4 Calculating and assigning columns · §5 Reindexing, dropping, label alignment · §6 Missing values and summaries · §7 Sorting, ranking, counting · §8 map and apply · §9 Duplicate labels and correlation · §10 Connections with R · §11 Worked example · §12 Exercises\n\n### Sites you're allowed to use during the quiz (the official list)\n\n| Site | What to use it for |\n|---|---|\n| [Python documentation](https://www.python.org/doc/) | lists, dicts, strings: *Library Reference → Built-in Types*. Has a search box (top right) |\n| [NumPy](https://numpy.org/) | *Documentation → API reference*: `np.random.normal`, `.sum(axis=)`, `np.apply_along_axis` |\n| [pandas documentation](https://pandas.pydata.org/pandas-docs/stable/) | **the search box at the top**: type `isna`, `read_csv`, `corr`, `idxmax`, `groupby`. Every method page has examples at the bottom. *User Guide → 10 minutes to pandas* and *Indexing and selecting data* |\n| [Matplotlib](https://matplotlib.org/) | `plt.subplots`, `plt.savefig`, `plt.show` |\n| [Seaborn](https://seaborn.pydata.org/) | *Tutorial*, *function overview*, *Gallery* (click a plot to see its code) |\n| [Plotnine](https://plotnine.org/) | *Reference*: every `geom_`, `facet_wrap`, `aes`, with examples; *Gallery* |\n| [Python for Data Analysis](https://wesmckinney.com/book/) | ch. 3 lists/dicts · ch. 4 NumPy · **ch. 5 pandas basics** (selecting, apply, summaries, `corr`, `value_counts`) · ch. 6 `read_csv` · ch. 7 missing data, strings · ch. 9 plotting · ch. 10 `groupby` |\n| [P4DA on GitHub](https://github.com/wesm/pydata-book) | the book's notebooks, one per chapter: code you can copy |\n| [Ed Resources](https://edstem.org/us/courses/105588/resources) | course resources posted on Ed |\n| [Canvas](https://courseworks2.columbia.edu/) | his lecture slides, recitations, data files |\n| Links inside a question | e.g. the data URL in a `read_csv` |\n\n**Before Wednesday:** redownload Lectures 14–19 and Recitation 10 from Canvas into one folder. Set up Proctorio in Chrome (Canvas → Quizzes → Proctorio Diagnostic, on Columbia WiFi), as Lecture 19 slide 3 says.\n\n### Not in his slides? The allowed websites, in order of speed\n\nHis allowed list: Python, NumPy, pandas, Matplotlib, seaborn and plotnine docs; *Python for Data Analysis* (wesmckinney.com/book) and its GitHub; Ed Resources; Canvas; links inside the questions. **Not on it:** this site, your own `.qmd` notes and any other website.\n\n| Need | Fastest allowed page |\n|---|---|\n| Any pandas function (`idxmax`, `corr`, `isna`, `read_csv` arguments) | pandas docs → **search box**, type the name → the API page has the arguments and a short example at the bottom |\n| Date range, dates as the index | pandas docs → search `Index.min`; P4DA **ch. 11 Time Series** (11.2 *Time Series Basics*) |\n| Missing values (`isna`, `dropna`, `fillna`) | P4DA **ch. 7.1 Handling Missing Data** |\n| Mean / count by group | P4DA **ch. 10.1 GroupBy Mechanics** |\n| `read_csv` options (`names`, `parse_dates`, `index_col`) | P4DA **ch. 6.1**; pandas docs → search `read_csv` |\n| Plots | P4DA **ch. 9**; seaborn docs → **API reference**; plotnine docs → **Reference** |\n| NumPy (`random.normal`, `axis=`, `.copy()`) | P4DA **ch. 4**; numpy.org → Documentation → search |\n\n**Tip:** in P4DA, every chapter page has its own table of contents on the right, and **Cmd + F** works on the page.",
  "takeaways": [
   "Q3-type questions live on ONE slide: Lecture 18 slide 8, 'Applying Functions to Dataframes' (.isna().sum(), .corr(), new column, .mean(), .argmax()).",
   "In any lecture .html: click ☰ (bottom-left) or press M for the list of slide titles; Esc shows all slides as tiles.",
   "Recitation 10 is a normal page: Cmd + F works and it has a table of contents.",
   "Not on any slide: df.index.min() / .max() for a date range, .idxmax(), groupby (P4DA ch. 10).",
   "NumPy for Q2-style questions: Lecture 16 slides 13 (random normal), 16 (keep rows by bool), 20 (axis), 22 (copy).",
   "Lists / dicts for Q1-style questions: Lecture 15 slides 15–16, Lecture 16 slide 6 (append, extend, insert, update).",
   "Plots: Lecture 19 slide 4 (plotnine), 8 (facet_wrap histogram), 11 (seaborn).",
   "Allowed sites: python.org/doc, numpy.org, pandas docs (use its SEARCH box; examples at the bottom of each page), matplotlib.org, seaborn, plotnine.org, P4DA + its GitHub, Ed Resources, Canvas, links in the questions."
  ],
  "updatedAt": "2026-11-18T21:00:00Z",
  "chunks": [
   {
    "id": "r08-tmpl",
    "label": "R Markdown template for the Python quiz (YAML, setup, imports)",
    "question": "What do I put at the top of an R Markdown file for a Python quiz?",
    "code": "---\ntitle: \"UNSTAT2102: Python Quiz\"\nauthor: \"Your Name (UNI)\"\noutput:\n  pdf_document:\n    number_sections: true\n    pandoc_args: --listings\nheader-includes:\n  - \\lstset{breaklines=true, basicstyle=\\ttfamily\\small}\n---\n\n```{r setup, include=FALSE}\nlibrary(reticulate)\nuse_python(path.expand(\"~/Desktop/Applied Statistical Computing /Python/.venv/bin/python\"), required = TRUE)\nknitr::opts_chunk$set(echo = TRUE, comment = \"##\", fig.width = 6, fig.height = 3.5)\n```\n\n```{python imports}\nimport numpy as np\nimport pandas as pd\nimport plotnine as p9\nimport matplotlib.pyplot as plt\nimport seaborn as sns\nfrom pandas.api.types import CategoricalDtype\npd.set_option(\"display.width\", 100)\n```\n\n# Question 1\n\n```{python}\n# df = pd.read_csv(url)   # his code goes here\n```\n\n## Part 1\n\n```{python}\n\n```",
    "comment": "**R Markdown template for a Python quiz.** If he gives you a template, use his. If not, this one is ready. It is saved as **Quiz Template.Rmd** in your *Python* project folder and attached above.\n\n- The YAML is the one from **Lecture 19 slide 2**: the PDF output with `--listings`, so long code lines wrap instead of running off the page.\n- A hidden R setup chunk connects R Markdown to your Python. It works from any folder, including Downloads.\n- One Python chunk imports everything the quiz could need: `numpy`, `pandas`, `plotnine as p9`, `matplotlib.pyplot as plt`, `seaborn as sns`.\n- Headings for Question 1 / Part 1 match the numbered sections of the homework PDF.\n\n**Tested:** it knits to PDF on your Mac, and all three kinds of plot appear in the PDF: plotnine, seaborn, and plotnine with `.draw()`.\n\n**Every quiz chunk is Python:** start chunks with ```` ```{python} ````. The quickest way to add one in RStudio is **Cmd + Option + I**, then change `r` to `python`.",
    "key": true,
    "lang": "python"
   }
  ]
 },
 "rev-09": {
  "type": "prac",
  "num": "09",
  "title": "Python Quiz practice: HW 4 Question 3 style (read, count, missing, correlate, new column, plot)",
  "date": "",
  "exams": [
   "Python Quiz"
  ],
  "topics": [
   "practice",
   "quiz",
   "read_csv",
   "fred",
   "shape",
   "date range",
   "index",
   "isna",
   "missing",
   "corr",
   "new column",
   "idxmax",
   "condition",
   "groupby",
   "plotnine",
   "tips",
   "penguins",
   "list",
   "dict",
   "numpy"
  ],
  "pdfs": [],
  "notes": "**The quiz will be a lot like HW 4 Question 3.** That question is one recipe:\n\n1. **Read** the data with the `pd.read_csv(url, header=0, names=[...], parse_dates=[...], index_col=...)` call he gives you.\n2. **Observations and date range:** `df.shape` (or `len(df)`), `df.index.min()`, `df.index.max()`.\n3. **Missing values per variable:** `df.isna().sum()`.\n4. **Correlation:** `df[\"a\"].corr(df[\"b\"])`.\n5. **New column:** `df[\"new\"] = (df[\"a\"] + df[\"b\"]) / 2`.\n\nProblems A–D repeat that recipe on four new datasets, plus the next-most-likely questions: the max/min and *when* it happened, counting rows that meet a condition, a mean by group, and a plot. Problem E is a quick drill for the list / dict / NumPy questions (HW 4 Questions 1–2).\n\n**How to practice:** try each problem in your own R Markdown file (use the template on *Rev 08*) *before* opening the answer. **Self-test** → *Python Quiz* hides the code for you.\n\nEvery answer below was run (pandas 3.1, plotnine 0.15). FRED adds new months every few weeks, so counts on A and B may be slightly higher when you run them.",
  "takeaways": [
   "Q3 recipe: read_csv → .shape / .index.min() / .index.max() → .isna().sum() → a.corr(b) → df['new'] = ...",
   "With index_col='quarter' the dates are the INDEX, not a column: use df.index.min(), not df['quarter'].",
   "(a + b) / 2 gives NaN if either is missing; df[['a','b']].mean(axis=1) skips the NaN.",
   ".corr() automatically uses only rows where both values exist.",
   ".idxmax() = the label (date) of the max; .argmax() = its position; .max() = the value.",
   "Count rows meeting a condition: (df['x'] > 8).sum(); share of rows: (df['x'] > 8).mean().",
   "Two conditions: df.loc[(cond1) & (cond2)], each in parentheses; never 'and' / 'or'.",
   "plotnine: p9.ggplot(df) + p9.geom_point(p9.aes(x='a', y='b')), column names in quotes."
  ],
  "updatedAt": "2026-11-16T23:00:00Z",
  "chunks": [
   {
    "id": "qa-0",
    "label": "Problem A · Setup · unemployment and the federal funds rate (FRED)",
    "question": "Run this to download two monthly series from the Federal Reserve: the unemployment rate (UNRATE) and the federal funds interest rate (FEDFUNDS). It is the same `read_csv` call as HW 4 Question 3, just with different `id=` codes and column names.",
    "code": "url = (\"https://fred.stlouisfed.org/graph/fredgraph.csv\"\n       \"?id=UNRATE,FEDFUNDS\")\nrates = pd.read_csv(url,\n                    header=0,\n                    names=[\"month\", \"unemployment\", \"fed_funds\"],\n                    parse_dates=[\"month\"],\n                    index_col=\"month\")\nrates.head(3)\n#>             unemployment  fed_funds\n#> month\n#> 1948-01-01           3.4        NaN\n#> 1948-02-01           3.8        NaN\n#> 1948-03-01           4.0        NaN",
    "comment": "**What each argument does (the professor gives you this code; you only need to read it):**\n\n- `header=0`: row 0 of the file holds the column names...\n- `names=[...]`: ...but replace them with these readable names (one per column, the date column included).\n- `parse_dates=[\"month\"]`: turn the text `1948-01-01` into real dates, so `.min()` / `.max()` work as dates.\n- `index_col=\"month\"`: make the dates the **row labels** (the index). After this, `rates` has only **2 columns**; the dates are not a column any more.\n\nFRED adds a new month every few weeks, so your counts may be one or two higher than the numbers shown here.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "qa-1-prac",
    "label": "Practice A1 · Observations and date range",
    "question": "How many observations are in `rates`, and what range of dates do they span?",
    "code": "rates.shape\n#> (946, 2)\nlen(rates)\n#> 946\nrates.index.min()\n#> Timestamp('1948-01-01 00:00:00')\nrates.index.max()\n#> Timestamp('2026-10-01 00:00:00')",
    "comment": "`.shape` is **(rows, columns)**; the number of observations is the first number, or `len(rates)`. The dates are the **index** (because of `index_col=`), so the range is `rates.index.min()` and `rates.index.max()`, **not** `rates[\"month\"]` (that would be a KeyError: month is no longer a column).\n\n**Answer in words:** \"There are 946 monthly observations, from January 1948 to October 2026.\"\n\n**In his files:** `.shape`: Lecture 18 slide 4 / Lecture 17 slide 18 (*Attributes of a DataFrame*). `.index`: same slides.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "qa-2-prac",
    "label": "Practice A2 · Missing values on each variable",
    "question": "How many values are missing on each of the variables in `rates`?",
    "code": "rates.isna().sum()\n#> unemployment     1\n#> fed_funds       78\n#> dtype: int64\nrates.count()\n#> unemployment    945\n#> fed_funds       868\n#> dtype: int64",
    "comment": "`.isna()` gives True/False for every cell; `.sum()` adds the Trues **per column** (True counts as 1). `.count()` is the opposite: the non-missing values per column. They add up to the number of rows.\n\n**Answer in words:** \"unemployment is missing 1 value and fed_funds 78.\" The federal funds series only starts in July 1954, so its first 78 months are missing; unemployment is missing for October 2025 (no survey during the government shutdown). Always check **every** column; a single NaN is easy to miss.\n\n**In his files:** Lecture 18 slide 8 *Applying Functions to Dataframes* has `.isna().sum()`, `.corr()`, `.mean()`, `.argmax()` and the new-column line, all on one slide. Also Rec 10 section 6.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "qa-3-prac",
    "label": "Practice A3 · Correlation",
    "question": "What is the correlation between unemployment and the federal funds rate?",
    "code": "rates[\"unemployment\"].corr(rates[\"fed_funds\"])\n#> np.float64(0.06653873343810604)\nrates.corr()\n#>               unemployment  fed_funds\n#> unemployment      1.000000   0.066539\n#> fed_funds         0.066539   1.000000",
    "comment": "`series1.corr(series2)` gives one number. It **automatically uses only the months where both values exist** (pairwise), so the missing federal funds months don't break it. `rates.corr()` gives the whole correlation table. Here it's about 0.07: almost no linear relationship.\n\n**In his files:** Lecture 18 slide 8 *Applying Functions to Dataframes* has `.isna().sum()`, `.corr()`, `.mean()`, `.argmax()` and the new-column line, all on one slide.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "qa-4-prac",
    "label": "Practice A4 · A new column (average) and what happens with NaN",
    "question": "Create a new column `avg_rate` that is the average of unemployment and the federal funds rate. What is it for a month where fed_funds is missing?",
    "code": "rates[\"avg_rate\"] = (rates[\"unemployment\"] + rates[\"fed_funds\"]) / 2\nrates.head(2)\n#>             unemployment  fed_funds  avg_rate\n#> month\n#> 1948-01-01           3.4        NaN       NaN\n#> 1948-02-01           3.8        NaN       NaN\nrates[[\"unemployment\", \"fed_funds\"]].mean(axis=1).head(2)\n#> month\n#> 1948-01-01    3.4\n#> 1948-02-01    3.8\n#> dtype: float64",
    "comment": "`df[\"new\"] = ...` creates the column, computed for every row at once (no loop).\n\n**The NaN trap:** `(a + b) / 2` gives **NaN** whenever either value is missing (NaN + anything = NaN). `.mean(axis=1)` instead **skips** NaN and averages what is there (here it just returns unemployment). Both are fine answers; say which one you used and why. HW 4's Question 3 used the first one.\n\n`axis=1` means \"across each row\"; `axis=0` (the default) means \"down each column\".\n\n**In his files:** Lecture 18 slide 8 *Applying Functions to Dataframes* has `.isna().sum()`, `.corr()`, `.mean()`, `.argmax()` and the new-column line, all on one slide. Rec 10 section 4 (*Calculating and assigning columns*).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "qa-5-prac",
    "label": "Practice A5 · When was unemployment highest?",
    "question": "Which month had the highest unemployment rate, and what was the rate?",
    "code": "rates[\"unemployment\"].idxmax()\n#> Timestamp('2020-04-01 00:00:00')\nrates[\"unemployment\"].max()\n#> np.float64(14.8)\nrates[\"unemployment\"].argmax()\n#> np.int64(867)",
    "comment": "`.idxmax()` returns the **label** of the largest value, here a date because the index is dates. `.argmax()` returns its **position** (row number counting from 0), which is less useful when the index is dates. `.max()` is the value itself.\n\n**In his files:** `.argmax()` and `.max()`: Lecture 18 slide 8. `.idxmax()` isn't on a slide; it's in Rec 10 and on the Function finder.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "qa-6-prac",
    "label": "Practice A6 · Rows that meet a condition",
    "question": "How many months had unemployment above 8%? Show the first three of them.",
    "code": "(rates[\"unemployment\"] > 8).sum()\n#> np.int64(86)\nrates.loc[rates[\"unemployment\"] > 8].head(3)\n#>             unemployment  fed_funds  avg_rate\n#> month\n#> 1975-01-01           8.1       7.13     7.615\n#> 1975-02-01           8.1       6.24     7.170\n#> 1975-03-01           8.6       5.54     7.070",
    "comment": "The condition `rates[\"unemployment\"] > 8` is a True/False Series; `.sum()` counts the Trues. Put the same condition inside `.loc[ ]` to **keep only those rows**. For two conditions use `&` / `|` with each part in parentheses: `rates.loc[(rates.unemployment > 8) & (rates.fed_funds < 1)]`.\n\n**In his files:** Lecture 18 slide 5 (*Subsetting a DataFrame I*), Rec 10 section 3.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "qa-7-prac",
    "label": "Practice A7 · Beyond the slides: an average per decade",
    "question": "What was the average unemployment rate in each decade?",
    "code": "decade = (rates.index.year // 10) * 10\nrates.groupby(decade)[\"unemployment\"].mean().round(2)\n#> month\n#> 1940    4.90\n#> 1950    4.51\n#> 1960    4.78\n#> 1970    6.22\n#> 1980    7.27\n#> 1990    5.76\n#> 2000    5.54\n#> 2010    6.22\n#> 2020    4.77\n#> Name: unemployment, dtype: float64",
    "comment": "`rates.index.year` pulls the year out of each date; `// 10 * 10` turns 1987 into 1980. `.groupby(...)[col].mean()` is R's `tapply(col, group, mean)`.\n\n**In his files:** `groupby` isn't on his slides; it's in *Python for Data Analysis* chapter 10 (wesmckinney.com/book, the textbook he links on Lecture 14 slide 2). Less likely on the quiz than A1–A6.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qb-0",
    "label": "Problem B · Setup · the HW 4 GDP / GDI growth data, new questions",
    "question": "Same data as HW 4 Question 3. These are **different questions** from the homework, to practice on data you already know.",
    "code": "url = (\"https://fred.stlouisfed.org/graph/fredgraph.csv\"\n       \"?id=A191RL1Q225SBEA,A261RL1Q225SBEA\")\ngrowth = pd.read_csv(url,\n                     header=0,\n                     names=[\"quarter\", \"gdp_growth\", \"gdi_growth\"],\n                     parse_dates=[\"quarter\"],\n                     index_col=\"quarter\")",
    "comment": "Each row is one quarter; the values are annualized percent growth. The homework's own questions (observations, missing values, correlation, gdo_growth) are left out here on purpose.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qb-1-prac",
    "label": "Practice B1 · How many quarters had negative GDP growth?",
    "question": "In how many quarters was GDP growth negative? What fraction of all quarters is that?",
    "code": "(growth[\"gdp_growth\"] < 0).sum()\n#> np.int64(44)\n(growth[\"gdp_growth\"] < 0).mean().round(3)\n#> np.float64(0.138)",
    "comment": "`.sum()` of a True/False Series counts the Trues; `.mean()` gives the **proportion** that are True (Trues ÷ total). Same idea as `sum(x < 0)` and `mean(x < 0)` in R.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qb-2-prac",
    "label": "Practice B2 · The worst quarter for each measure",
    "question": "Which quarter had the lowest GDP growth, and which had the lowest GDI growth?",
    "code": "growth[\"gdp_growth\"].idxmin()\n#> Timestamp('2020-04-01 00:00:00')\ngrowth[\"gdi_growth\"].idxmin()\n#> Timestamp('2020-04-01 00:00:00')\ngrowth.idxmin()\n#> gdp_growth   2020-04-01\n#> gdi_growth   2020-04-01\n#> dtype: datetime64[us]",
    "comment": "`.idxmin()` on a column gives the **date** of the smallest value; on the whole DataFrame it does that for every column at once. NaN is skipped. (Both are 2020-04-01: the COVID quarter.)",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qb-3-prac",
    "label": "Practice B3 · When do the two measures disagree?",
    "question": "Create a column `gap` = GDP growth minus GDI growth. In how many quarters do they differ by more than 3 percentage points (in either direction)?",
    "code": "growth[\"gap\"] = growth[\"gdp_growth\"] - growth[\"gdi_growth\"]\n(growth[\"gap\"].abs() > 3).sum()\n#> np.int64(39)\ngrowth[\"gap\"].describe().round(2)\n#> count    317.00\n#> mean      -0.03\n#> std        2.07\n#> min      -11.00\n#> 25%       -1.30\n#> 50%        0.00\n#> 75%        1.20\n#> max        5.90\n#> Name: gap, dtype: float64",
    "comment": "`.abs()` is the absolute value (R's `abs()`), so \"more than 3 in either direction\" is `gap.abs() > 3`. The quarter where GDI is missing gets `gap = NaN`, and `NaN > 3` is False, so it isn't counted. `.describe()` summarizes the column (count is one less than the rows because of that NaN).\n\n**In his files:** `.describe()`: Lecture 18 slide 9 (*Summaries*).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qb-4-prac",
    "label": "Practice B4 · Recent quarters only",
    "question": "Using only quarters from 2020 on, what is the mean of each growth measure?",
    "code": "recent = growth.loc[growth.index >= \"2020-01-01\"]\nrecent.shape\n#> (27, 3)\nrecent[[\"gdp_growth\", \"gdi_growth\"]].mean().round(2)\n#> gdp_growth    2.79\n#> gdi_growth    2.95\n#> dtype: float64",
    "comment": "Because the index holds real dates (`parse_dates=`), you can compare it to a date written as text. `.mean()` on a DataFrame gives one mean per column and skips NaN. `df[[\"a\", \"b\"]]` (double brackets) picks several columns.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qc-0",
    "label": "Problem C · Setup · the tips data from Lecture 18",
    "question": "Restaurant bills: total_bill, tip, smoker, day, time, size (people at the table).",
    "code": "tips = pd.read_csv(\"https://tinyurl.com/5206tips\")\ntips.head(3)\n#>    total_bill   tip smoker  day    time  size\n#> 0       16.99  1.01     No  Sun  Dinner     2\n#> 1       10.34  1.66     No  Sun  Dinner     3\n#> 2       21.01  3.50     No  Sun  Dinner     3",
    "comment": "Lecture 18 slide 3 (*Restaurant Tips*) and Lecture 19 slide 4 read the data this way. There's no `index_col=`, so the rows are labeled 0, 1, 2, …",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qc-1-prac",
    "label": "Practice C1 · Size, missing values, column types",
    "question": "How many bills and variables are there? Are any values missing? Which columns are numbers?",
    "code": "tips.shape\n#> (244, 6)\ntips.isna().sum()\n#> total_bill    0\n#> tip           0\n#> smoker        0\n#> day           0\n#> time          0\n#> size          0\n#> dtype: int64\ntips.dtypes\n#> total_bill    float64\n#> tip           float64\n#> smoker            str\n#> day               str\n#> time              str\n#> size            int64\n#> dtype: object",
    "comment": "`.dtypes`: `float64` / `int64` are numbers, `object` / `str` are text. **Trap:** `tips.size` is the DataFrame *attribute* (rows × columns = 1464), not the size column; use `tips[\"size\"]`.\n\n**In his files:** Lecture 18 slide 4 (*Attributes of a DataFrame*).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qc-2-prac",
    "label": "Practice C2 · A per-person column and a correlation",
    "question": "Create `per_person` = total_bill divided by size. What is its correlation with the tip?",
    "code": "tips[\"per_person\"] = tips[\"total_bill\"] / tips[\"size\"]\ntips[\"per_person\"].corr(tips[\"tip\"]).round(3)\n#> np.float64(0.347)\ntips[\"total_bill\"].corr(tips[\"tip\"]).round(3)\n#> np.float64(0.676)",
    "comment": "The total bill is more strongly correlated with the tip (0.676) than the per-person amount is (0.347).\n\n**In his files:** Lecture 18 slide 8 *Applying Functions to Dataframes* has `.isna().sum()`, `.corr()`, `.mean()`, `.argmax()` and the new-column line, all on one slide.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qc-3-prac",
    "label": "Practice C3 · Counts and averages by day",
    "question": "How many bills are there on each day, and what is the average tip on each day?",
    "code": "tips[\"day\"].value_counts()\n#> day\n#> Sat     87\n#> Sun     76\n#> Thur    62\n#> Fri     19\n#> Name: count, dtype: int64\ntips.groupby(\"day\")[\"tip\"].mean().round(2)\n#> day\n#> Fri     2.73\n#> Sat     2.99\n#> Sun     3.26\n#> Thur    2.77\n#> Name: tip, dtype: float64",
    "comment": "`.value_counts()` is R's `table()`: counts of each value, largest first. **In his files:** Lecture 18 slide 8, Lecture 17 slide 13. `groupby` is beyond the slides (see A7).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qc-4-prac",
    "label": "Practice C4 · Rows with two conditions",
    "question": "How many dinner bills had a tip of at least $5? What share of all dinner bills is that?",
    "code": "big_dinner = tips.loc[(tips[\"time\"] == \"Dinner\") & (tips[\"tip\"] >= 5)]\nbig_dinner.shape[0]\n#> 21\nround(big_dinner.shape[0] / (tips[\"time\"] == \"Dinner\").sum(), 3)\n#> np.float64(0.119)",
    "comment": "Each condition goes in its own parentheses, joined with `&` (and) or `|` (or). Python's `and` / `or` give an error on a Series. `.shape[0]` is the number of rows.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qc-5-prac",
    "label": "Practice C5 · A plotnine scatterplot",
    "question": "Make a scatterplot of tip against total_bill, colored by time (lunch or dinner).",
    "code": "p = (p9.ggplot(tips)\n     + p9.geom_point(p9.aes(x=\"total_bill\", y=\"tip\", color=\"time\")))\np",
    "comment": "Exactly like ggplot2, except every function needs `p9.` in front and **column names go in quotes**. Wrap the whole thing in parentheses to split it over several lines. In an R Markdown chunk, the plot shows when `p` (or the ggplot expression) is the last line.\n\n![tip vs total bill](files/quiz-tips-scatter.png)\n\n**In his files:** Lecture 19 slide 4 (*The plotnine Library*); plotnine.org for more geoms.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qd-0",
    "label": "Problem D · Setup · the penguins data from Lecture 19",
    "question": "344 penguins from three islands: species, island, bill length/depth, flipper length, body mass, sex.",
    "code": "penguins = sns.load_dataset(\"penguins\")\npenguins.shape\n#> (344, 7)",
    "comment": "Lecture 19 slide 11 (*Example Code*) loads it this way. Unlike tips, this data **has missing values**, so it's good practice for Q3-style questions.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qd-1-prac",
    "label": "Practice D1 · Missing values per column",
    "question": "How many values are missing on each variable? How many penguins have no missing values at all?",
    "code": "penguins.isna().sum()\n#> species               0\n#> island                0\n#> bill_length_mm        2\n#> bill_depth_mm         2\n#> flipper_length_mm     2\n#> body_mass_g           2\n#> sex                  11\n#> dtype: int64\npenguins.notna().all(axis=1).sum()\n#> np.int64(333)",
    "comment": "`.notna().all(axis=1)` is True for a row when **every** value in it is present; `.sum()` counts those rows (R's `sum(complete.cases(df))`).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qd-2-prac",
    "label": "Practice D2 · Correlation with missing values",
    "question": "What is the correlation between flipper length and body mass?",
    "code": "penguins[\"flipper_length_mm\"].corr(penguins[\"body_mass_g\"]).round(3)\n#> np.float64(0.871)",
    "comment": "The 2 penguins with missing measurements are skipped automatically: `.corr()` only uses rows where both values exist.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qd-3-prac",
    "label": "Practice D3 · A new column and a summary by species",
    "question": "Create `mass_kg` = body_mass_g / 1000. What is the mean mass (kg) of each species?",
    "code": "penguins[\"mass_kg\"] = penguins[\"body_mass_g\"] / 1000\npenguins.groupby(\"species\")[\"mass_kg\"].mean().round(2)\n#> species\n#> Adelie       3.70\n#> Chinstrap    3.73\n#> Gentoo       5.08\n#> Name: mass_kg, dtype: float64\npenguins[\"species\"].value_counts()\n#> species\n#> Adelie       152\n#> Gentoo       124\n#> Chinstrap     68\n#> Name: count, dtype: int64",
    "comment": "A new column computed from an existing one; NaN stays NaN. Gentoo penguins are the heaviest.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qd-4-prac",
    "label": "Practice D4 · A plotnine histogram, one panel per species",
    "question": "Make a histogram of flipper length with a separate panel for each species.",
    "code": "p = (p9.ggplot(penguins.dropna(subset=[\"flipper_length_mm\"]))\n     + p9.geom_histogram(p9.aes(x=\"flipper_length_mm\"), bins=20)\n     + p9.facet_wrap(\"species\"))\np",
    "comment": "`facet_wrap(\"species\")`: one panel per value, like Lecture 19 slide 8 (`facet_wrap(\"DAY_WEEK\", nrow = 2)`). `.dropna(subset=[col])` drops the rows missing that column so plotnine doesn't warn.\n\n![flipper length by species](files/quiz-penguins-hist.png)",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qe-1-prac",
    "label": "Practice E1 · Lists: append vs extend, in place",
    "question": "Make a list of three fruits. Add one fruit, then add two more in one step, changing the same list (in place).",
    "code": "fruit = [\"apple\", \"pear\", \"fig\"]\nfruit.append(\"kiwi\")\nfruit.extend([\"plum\", \"lime\"])\nfruit\n#> ['apple', 'pear', 'fig', 'kiwi', 'plum', 'lime']\nlen(fruit)\n#> 6",
    "comment": "`.append(x)` adds **one** item; `.extend([...])` adds **each** item of a list. Both change the list in place and return nothing (don't write `fruit = fruit.append(...)`: that makes fruit `None`).\n\n**In his files:** Lecture 15 slide 15 (*Lists*), Lecture 16 slide 6 (*Appending and Assigning*).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qe-2-prac",
    "label": "Practice E2 · Dictionaries: create, change, add",
    "question": "Make a dictionary of three U.S. states and their capitals (one of them wrong). Fix the wrong capital, then add a fourth state.",
    "code": "capitals = {\"New York\": \"New York City\", \"Texas\": \"Austin\", \"Ohio\": \"Columbus\"}\ncapitals[\"New York\"] = \"Albany\"          # change the value of an existing key\ncapitals.update({\"Maine\": \"Augusta\"})    # add a new key\ncapitals\n#> {'New York': 'Albany', 'Texas': 'Austin', 'Ohio': 'Columbus', 'Maine': 'Augusta'}\nlist(capitals.keys())\n#> ['New York', 'Texas', 'Ohio', 'Maine']",
    "comment": "`d[key] = value` changes the value if the key exists and adds it if not; `.update({...})` does the same for several keys at once.\n\n**In his files:** Lecture 15 slide 16 (*Dictionaries*), Lecture 16 slides 5–6.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "qe-3-prac",
    "label": "Practice E3 · NumPy: random matrix, keep rows, row means, dtype",
    "question": "Draw a 6 × 4 matrix from a normal distribution with mean 10 and standard deviation 2 (use seed 42). Keep the rows whose **last** column is below 10 (as a copy), compute each kept row's mean, and give the dtype.",
    "code": "np.random.seed(42)\nm = np.random.normal(loc=10, scale=2, size=(6, 4))\nkeep = m[:, -1] < 10\nsmall = m[keep, :].copy()\nsmall.shape\n#> (4, 4)\nrow_means = small.mean(axis=1)\nrow_means.round(2)\n#> array([9.57, 8.02, 8.49, 9.94])\nrow_means.dtype\n#> dtype('float64')",
    "comment": "`size=(rows, cols)` makes a matrix. `m[:, -1]` is the last column (`-1` counts from the end; the first column would be `m[:, 0]`). A True/False array in the **row** position keeps those rows. `.copy()` makes it independent of `m`. `axis=1` = one value per row.\n\n**In his files:** Lecture 16 slide 13 (random normal), slide 16 (*Subsetting Numpy Arrays by Bool*), slide 20 (axis), slide 22 (copy); Lecture 17 slides 4, 8, 10.",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "rev-10": {
  "type": "prac",
  "num": "10",
  "title": "Python Quiz: data visualization (what you saw, what's fair game, traps)",
  "date": "",
  "exams": [
   "Python Quiz"
  ],
  "topics": [
   "plot",
   "plots",
   "visualization",
   "graph",
   "chart",
   "plotnine",
   "ggplot",
   "geom_point",
   "geom_line",
   "geom_histogram",
   "geom_density",
   "geom_boxplot",
   "geom_bar",
   "geom_col",
   "geom_smooth",
   "facet_wrap",
   "labs",
   "seaborn",
   "matplotlib",
   "scatterplot",
   "histogram",
   "boxplot",
   "bar chart",
   "line plot",
   "color",
   "fill",
   "hue",
   "reset_index"
  ],
  "pdfs": [],
  "notes": "**Plots will probably be part of the quiz.** Lecture 19 (Monday) was all about them, and it was the last lecture before the quiz. This page shows the plots from the lecture, the other common plots that use the same grammar (fair game), how to choose a plot, and the traps. Every plot below was drawn from the code shown (plotnine 0.15, seaborn 0.13).\n\n### What you saw in Lecture 19\n\n| Slide | Plot | Code |\n|---|---|---|\n| 4 | scatterplot (plotnine) | `p9.ggplot(tips) + p9.geom_point(mapping=p9.aes(x=\"total_bill\", y=\"tip\"))` |\n| 8 | histograms, one panel per day, bars filled by a group | `+ p9.facet_wrap(\"DAY_WEEK\", nrow = 2)` · `p9.geom_histogram(p9.aes(\"TIME\", fill = \"DRUNK\"), bins = 24)` |\n| 11 | seaborn scatter + histogram side by side | `f, axs = plt.subplots(1, 2)` · `sns.scatterplot(..., hue=\"species\", ax=axs[0])` · `sns.histplot(..., ax=axs[1])` |\n| 12 | pandas plots | `penguins.bill_depth_mm.plot.density()` · `df.plot()` |\n| 10 | show / save | `plt.show()` · `plt.savefig(\"name.png\")` · `plt.close()` |\n\n### Fair game: the same grammar, other geoms\n\n| Question the plot answers | plotnine | seaborn | pandas |\n|---|---|---|---|\n| two numbers related? | `geom_point` | `sns.scatterplot` | `df.plot.scatter(x=, y=)` |\n| …with a trend line | `+ geom_smooth(method=\"lm\")` | `sns.regplot` | |\n| change over time | `geom_line` (reset_index first) | `sns.lineplot` | `df.plot()` |\n| distribution of one number | `geom_histogram(bins=)`, `geom_density` | `sns.histplot`, `sns.kdeplot` | `.plot.hist()`, `.plot.density()` |\n| number across groups | `geom_boxplot`, `geom_violin` | `sns.boxplot`, `sns.violinplot` | `.plot.box()` |\n| counts per category | `geom_bar(aes(x=))` | `sns.countplot` | `.value_counts().plot.bar()` |\n| numbers you computed per category | `geom_col(aes(x=, y=))` | `sns.barplot` | `.plot.bar()` |\n| a panel per group | `facet_wrap(\"g\")`, `facet_grid(\"r ~ c\")` | `col=` in `sns.relplot` / `displot` | |\n| color by group | `color=` / `fill=` in `aes` | `hue=` | |\n| labels | `labs(title=, x=, y=)` | `ax.set_title()`, `ax.set_xlabel()` | `title=` argument |\n\n### Traps\n\n- **Column names go in quotes:** `p9.aes(x=\"tip\")`. Without them you get *NameError*.\n- **Dates in the index:** plotnine can't see the index. Use `df.reset_index()` first. seaborn and pandas can use the index directly.\n- **`p9.` in front of everything:** `p9.geom_point`, `p9.aes`, `p9.facet_wrap`, `p9.labs`.\n- **Mapped vs set:** `color=\"time\"` *inside* `aes` maps a column and makes a legend. `color=\"red\"` *outside* sets one color.\n- **`color` vs `fill`:** bars, boxes and histograms need `fill=`. `color=` only changes the outline.\n- **`geom_bar` vs `geom_col`:** `geom_bar` counts the rows; `geom_col` plots a y you give it.\n- **`facet_wrap(\"species\")`** takes a string, not R's `~ species`.\n- **Long expressions:** wrap the whole plot in `( ... )` to split it over lines, with `+` at the start of each line.\n- **Showing a plot:** in R Markdown, plotnine shows when `p` is the last line of the chunk. For seaborn, matplotlib and pandas use `plt.show()`, then `plt.close()`.\n\n**Practice with automatic checking:** the [Code Practice page](practice.html), section **F · Data visualization**: 10 plot problems. It draws your plot and checks the geom, the x / y / color mappings, facets, bins and labels.\n\n**Where to look during the quiz (allowed sites):** plotnine.org → *Reference* (every geom, with examples) · seaborn → *API reference* / *Gallery* · P4DA **ch. 9** *Plotting and Visualization* · Lecture 19 slides 4, 8, 11, 12.",
  "takeaways": [
   "plotnine = ggplot2 in Python: p9.ggplot(df) + p9.geom_xxx(p9.aes(x=\"col\", y=\"col\")). Column names in QUOTES, p9. in front of everything.",
   "Pick the plot from the question: 2 numbers → geom_point; over time → geom_line; 1 number → geom_histogram/geom_density; number by group → geom_boxplot; counts → geom_bar.",
   "Dates in the index? plotnine needs df.reset_index() first; pandas df.plot() and seaborn can use the index.",
   "color= is points/lines/outlines, fill= is the inside of bars/boxes. Inside aes = mapped to a column (legend); outside = one fixed value.",
   "geom_bar(aes(x=)) counts rows; geom_col(aes(x=, y=)) uses numbers you computed.",
   "facet_wrap(\"g\") = one panel per group; geom_smooth(method=\"lm\") = straight trend line; labs(title=, x=, y=) = labels.",
   "seaborn: data=df, x=\"col\", hue=\"group\"; plt.subplots(1, 2) + ax=axs[0] for side-by-side; plt.show() / plt.savefig() / plt.close().",
   "Simpson's paradox: penguins' bill length vs depth is negative overall but positive within each species: color by group!"
  ],
  "updatedAt": "2026-11-17T03:00:00Z",
  "chunks": [
   {
    "id": "v0",
    "label": "Setup for every plot below",
    "question": "What do I import and load before plotting?",
    "code": "import numpy as np\nimport pandas as pd\nimport plotnine as p9\nimport matplotlib.pyplot as plt\nimport seaborn as sns\ntips = pd.read_csv(\"https://tinyurl.com/5206tips\")\npenguins = sns.load_dataset(\"penguins\")\nrates = pd.read_csv(\"rates.csv\", header=0, names=[\"month\", \"unemployment\", \"fed_funds\"],\n                    parse_dates=[\"month\"], index_col=\"month\")",
    "comment": "`rates` is the FRED unemployment and federal funds data, read exactly like HW 4 Q3, so the dates are the **index**. That matters for plotnine (see the line plot).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "v1",
    "label": "Scatterplot: two numeric variables (+ color by a group)",
    "question": "How are two numeric variables related?",
    "code": "p = (p9.ggplot(tips)\n     + p9.geom_point(p9.aes(x=\"total_bill\", y=\"tip\", color=\"time\")))\np",
    "comment": "**Seen in Lecture 19 slide 4** (without color). `color=` *inside* `aes()` maps a column to colors and makes a legend. Each point = one row.\n\n![viz-scatter](files/plots/viz-scatter.png)",
    "key": true,
    "lang": "python"
   },
   {
    "id": "v2",
    "label": "Line plot over time: dates in the index need reset_index()",
    "question": "How does a variable change over time (FRED-style data)?",
    "code": "recent = rates.loc[rates.index >= \"2000-01-01\"].reset_index()\np = (p9.ggplot(recent)\n     + p9.geom_line(p9.aes(x=\"month\", y=\"unemployment\")))\np",
    "comment": "**Not in his slides, but very likely with HW 4 Q3-style data.** plotnine (like ggplot2) only uses **columns**, and after `index_col=\"month\"` the dates are the index. `.reset_index()` turns the index back into a column. Forget it and you get *PlotnineError: Could not evaluate the 'x' mapping: 'month'*.\n\nTwo series on one plot: `p9.geom_line(p9.aes(x=\"month\", y=\"unemployment\")) + p9.geom_line(p9.aes(x=\"month\", y=\"fed_funds\"), color=\"red\")`.\n\n![viz-line](files/plots/viz-line.png)",
    "key": true,
    "lang": "python"
   },
   {
    "id": "v3",
    "label": "Histogram: one numeric variable (bins) + facet_wrap",
    "question": "What is the distribution of one numeric variable? Does it differ by group?",
    "code": "p = (p9.ggplot(penguins)\n     + p9.geom_histogram(p9.aes(x=\"flipper_length_mm\"), bins=20)\n     + p9.facet_wrap(\"species\"))\np",
    "comment": "**Seen in Lecture 19 slide 8** (`facet_wrap(\"DAY_WEEK\", nrow = 2)` with `bins = 24`). `bins=` sets the number of bars; `facet_wrap(\"col\")` makes one panel per group (the column name is a string, unlike R's `~ col`).\n\n![viz-hist-facet](files/plots/viz-hist-facet.png)",
    "key": true,
    "lang": "python"
   },
   {
    "id": "v4",
    "label": "Density curves, overlapping by group (fill + alpha)",
    "question": "How do I compare distributions of several groups on one plot?",
    "code": "p = (p9.ggplot(penguins)\n     + p9.geom_density(p9.aes(x=\"body_mass_g\", fill=\"species\"), alpha=0.5))\np",
    "comment": "A smooth version of the histogram. `fill=` (mapped, inside aes) colors each group; `alpha=0.5` (set, outside aes) makes them see-through so they overlap visibly.\n\n![viz-density](files/plots/viz-density.png)",
    "key": false,
    "lang": "python"
   },
   {
    "id": "v5",
    "label": "Boxplots: a numeric variable by group (+ fill)",
    "question": "How does a numeric variable compare across groups (medians, spread, outliers)?",
    "code": "p = (p9.ggplot(tips)\n     + p9.geom_boxplot(p9.aes(x=\"day\", y=\"tip\", fill=\"smoker\")))\np",
    "comment": "Group on **x**, number on **y**. The line in each box is the **median**, the box is the middle 50% (IQR), dots are outliers. For boxes and bars use `fill=` (inside); `color=` only colors the outline.\n\n![viz-box](files/plots/viz-box.png)",
    "key": true,
    "lang": "python"
   },
   {
    "id": "v6",
    "label": "Bar charts: geom_bar counts for you, geom_col uses your numbers",
    "question": "How many rows in each category? Or: plot numbers I already computed?",
    "code": "p = p9.ggplot(penguins) + p9.geom_bar(p9.aes(x=\"island\"))\np",
    "comment": "**geom_bar(aes(x=category))** counts the rows itself (like `table()` then a barplot). If you already have the numbers, use **geom_col** with both x and y:\n\n```\ncounts = penguins[\"island\"].value_counts().reset_index()\np9.ggplot(counts) + p9.geom_col(p9.aes(x=\"island\", y=\"count\"))\n```\n\n![viz-bar](files/plots/viz-bar.png)",
    "key": true,
    "lang": "python"
   },
   {
    "id": "v7",
    "label": "Points + a straight-line fit per group (geom_smooth(method=\"lm\"))",
    "question": "Is there a linear relationship, and is it the same in each group?",
    "code": "p = (p9.ggplot(penguins, p9.aes(x=\"bill_length_mm\", y=\"bill_depth_mm\", color=\"species\"))\n     + p9.geom_point()\n     + p9.geom_smooth(method=\"lm\"))\np",
    "comment": "Putting `aes()` inside `p9.ggplot(data, aes)` shares it with every layer. `method=\"lm\"` fits a straight line (the default is a curvy smoother).\n\n**Interpretation worth knowing (Simpson's paradox):** across all penguins, the correlation of bill length and depth is **negative** (about −0.24), but **within each species it is positive**. A plot colored by group shows it; a single correlation hides it.\n\n![viz-smooth](files/plots/viz-smooth.png)",
    "key": true,
    "lang": "python"
   },
   {
    "id": "v8",
    "label": "Titles, axis labels, theme, flipped axes",
    "question": "How do I label a plot properly?",
    "code": "p = (p9.ggplot(penguins)\n     + p9.geom_point(p9.aes(x=\"flipper_length_mm\", y=\"body_mass_g\"))\n     + p9.labs(title=\"Bigger flippers, heavier penguins\",\n               x=\"Flipper length (mm)\", y=\"Body mass (g)\")\n     + p9.theme_bw())\np",
    "comment": "`p9.labs(title=, x=, y=, color=)` like ggplot2. `p9.theme_bw()` / `theme_minimal()` change the look. `+ p9.coord_flip()` swaps the axes (handy for long category names on bar charts).\n\n![viz-labels](files/plots/viz-labels.png)",
    "key": false,
    "lang": "python"
   },
   {
    "id": "v9",
    "label": "Mapped vs. set: color=\"time\" inside aes vs color=\"red\" outside",
    "question": "Why are my points not the color I asked for?",
    "code": "p = (p9.ggplot(tips)\n     + p9.geom_point(p9.aes(x=\"total_bill\", y=\"tip\"), color=\"red\", size=1, alpha=0.6))\np",
    "comment": "**Inside `aes()`** = *mapped*: the value is a COLUMN name, colors come from the data, a legend appears. **Outside `aes()`** = *set*: one fixed color for everything, no legend. Classic mistakes: `p9.aes(color=\"red\")` (makes a legend called \"red\"), or `color=\"time\"` outside aes (error: \"time\" isn't a color).\n\n![viz-set](files/plots/viz-set.png)",
    "key": false,
    "lang": "python"
   },
   {
    "id": "v10",
    "label": "seaborn: scatter, box, count and line plots",
    "question": "What are the seaborn versions of the common plots?",
    "code": "f, axs = plt.subplots(2, 2, figsize=(9, 6))\nsns.scatterplot(data=tips, x=\"total_bill\", y=\"tip\", hue=\"time\", ax=axs[0, 0])\nsns.boxplot(data=tips, x=\"day\", y=\"tip\", ax=axs[0, 1])\nsns.countplot(data=penguins, x=\"island\", ax=axs[1, 0])\nsns.lineplot(data=rates.loc[\"2000\":], x=\"month\", y=\"unemployment\", ax=axs[1, 1])",
    "comment": "**Seen in Lecture 19 slide 11** (`plt.subplots(1, 2)` with `scatterplot` and `histplot`). In seaborn, `hue=` is the group color (plotnine's `color=`/`fill=`), and `data=` + column names as strings. Unlike plotnine, **seaborn can use the index** by name (`x=\"month\"`), so no `reset_index()` needed. Others: `sns.histplot`, `sns.kdeplot`, `sns.barplot` (means with error bars), `sns.regplot` (scatter + line), `sns.violinplot`. Show with `plt.show()`, save with `plt.savefig(\"x.png\")`, then `plt.close()`.\n\n![viz-seaborn](files/plots/viz-seaborn.png)",
    "key": false,
    "lang": "python"
   },
   {
    "id": "v11",
    "label": "pandas: plot straight from a Series or DataFrame",
    "question": "What's the quickest plot without plotnine or seaborn?",
    "code": "f, axs = plt.subplots(2, 2, figsize=(9, 6))\nrates.loc[\"2000\":].plot(ax=axs[0, 0])\npenguins[\"island\"].value_counts().plot.bar(ax=axs[0, 1])\ntips[\"tip\"].plot.hist(bins=20, ax=axs[1, 0])\ntips.plot.scatter(x=\"total_bill\", y=\"tip\", ax=axs[1, 1])",
    "comment": "**Seen in Lecture 19 slide 12** (`.plot.density()` and `df.plot()`). `df.plot()` draws **one line per column against the index**, so FRED data with dates in the index plots over time immediately. `value_counts().plot.bar()` is a bar chart of counts. Also `.plot.box()`, `.plot.density()`, `.plot.line()`.\n\n![viz-pandas](files/plots/viz-pandas.png)",
    "key": false,
    "lang": "python"
   },
   {
    "id": "v12",
    "label": "Show and save plots in R Markdown and the REPL",
    "question": "My plot doesn't appear / how do I save it?",
    "code": "# plotnine: the plot shows when it's the LAST line of the chunk\np = p9.ggplot(tips) + p9.geom_point(p9.aes(x=\"total_bill\", y=\"tip\"))\np\n# p.save(\"tips.png\")            # save a plotnine plot to a file\n\n# seaborn / matplotlib / pandas\nsns.histplot(data=tips, x=\"tip\")\n# plt.show()                    # show it (needed in a script / the REPL)\n# plt.savefig(\"hist.png\")       # save it (overwrites a file with the same name)\nplt.close()                     # clear it so the next plot starts fresh",
    "comment": "Lecture 19 slide 10 (*Tutorials*): `plt.show()` in the REPL opens a window that blocks the console until you close it. In R Markdown both kinds of plot appear in the PDF (tested with the quiz template).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "f1-prac",
    "label": "Practice · Which plot for: the relationship between two numeric variables?",
    "question": "Which plot for: the relationship between two numeric variables?",
    "code": "p9.ggplot(df) + p9.geom_point(p9.aes(x=\"a\", y=\"b\"))",
    "comment": "**Scatterplot.** Add `color=\"group\"` to compare groups, `+ p9.geom_smooth(method=\"lm\")` for a trend line. seaborn: `sns.scatterplot`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "f2-prac",
    "label": "Practice · Which plot for: the distribution of one numeric variable?",
    "question": "Which plot for: the distribution of one numeric variable?",
    "code": "p9.ggplot(df) + p9.geom_histogram(p9.aes(x=\"a\"), bins=20)",
    "comment": "**Histogram (or density).** `geom_density` for a smooth curve; `facet_wrap(\"group\")` or `fill=\"group\"` to compare groups. pandas: `df[\"a\"].plot.hist()`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "f3-prac",
    "label": "Practice · Which plot for: a numeric variable compared across categories?",
    "question": "Which plot for: a numeric variable compared across categories?",
    "code": "p9.ggplot(df) + p9.geom_boxplot(p9.aes(x=\"group\", y=\"a\"))",
    "comment": "**Side-by-side boxplots.** Category on x, number on y. The middle line is the median.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "f4-prac",
    "label": "Practice · Which plot for: how many observations in each category?",
    "question": "Which plot for: how many observations in each category?",
    "code": "p9.ggplot(df) + p9.geom_bar(p9.aes(x=\"group\"))",
    "comment": "**Bar chart of counts.** geom_bar counts the rows. geom_col needs a y you computed. pandas: `df[\"group\"].value_counts().plot.bar()`.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "f5-prac",
    "label": "Practice · Which plot for: how something changes over time?",
    "question": "Which plot for: how something changes over time?",
    "code": "p9.ggplot(df.reset_index()) + p9.geom_line(p9.aes(x=\"month\", y=\"a\"))",
    "comment": "**Line plot (time on x).** With dates in the index, reset_index() first for plotnine; pandas `df.plot()` uses the index directly.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "f6-prac",
    "label": "Practice · Why does p9.aes(x=total_bill) give a NameError?",
    "question": "Why does p9.aes(x=total_bill) give a NameError?",
    "code": "p9.aes(x=\"total_bill\")",
    "comment": "**Column names must be strings in plotnine.** In R's ggplot2 you write bare names; in Python they go in quotes.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "f7-prac",
    "label": "Practice · What's the difference between color and fill?",
    "question": "What's the difference between color and fill?",
    "code": "p9.geom_boxplot(p9.aes(x=\"day\", y=\"tip\", fill=\"smoker\"))",
    "comment": "**color = points, lines and outlines; fill = the inside of bars, boxes, areas.** For a boxplot or histogram, color= only changes the outline.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "f8-prac",
    "label": "Practice · What's the difference between putting color inside aes() and outside?",
    "question": "What's the difference between putting color inside aes() and outside?",
    "code": "p9.geom_point(p9.aes(x=\"a\", y=\"b\", color=\"group\"))   # mapped\np9.geom_point(p9.aes(x=\"a\", y=\"b\"), color=\"red\")      # set",
    "comment": "**Inside = mapped to a column (legend); outside = one fixed color.** aes(color=\"red\") is a classic mistake: it makes a legend entry called red.",
    "key": false,
    "lang": "python"
   },
   {
    "id": "f9-prac",
    "label": "Practice · facet_wrap vs facet_grid?",
    "question": "facet_wrap vs facet_grid?",
    "code": "p9.facet_wrap(\"species\")\np9.facet_grid(\"sex ~ species\")",
    "comment": "**facet_wrap: one variable, panels wrap into rows; facet_grid: rows by one variable, columns by another.** Lecture 19 used facet_wrap(\"DAY_WEEK\", nrow = 2).",
    "key": false,
    "lang": "python"
   },
   {
    "id": "f10-prac",
    "label": "Practice · Interpret: overall corr(bill_length, bill_depth) is negative, but within each species it's positive. What is this called?",
    "question": "Interpret: overall corr(bill_length, bill_depth) is negative, but within each species it's positive. What is this called?",
    "code": "penguins[\"bill_length_mm\"].corr(penguins[\"bill_depth_mm\"])\n#> np.float64(-0.23505287035553277)\npenguins.groupby(\"species\")[[\"bill_length_mm\", \"bill_depth_mm\"]].corr()\n#>                           bill_length_mm  bill_depth_mm\n#> species\n#> Adelie    bill_length_mm        1.000000       0.391492\n#>           bill_depth_mm         0.391492       1.000000\n#> Chinstrap bill_length_mm        1.000000       0.653536\n#>           bill_depth_mm         0.653536       1.000000\n#> Gentoo    bill_length_mm        1.000000       0.643384\n#>           bill_depth_mm         0.643384       1.000000",
    "comment": "**Simpson's paradox: a lurking group variable (species) reverses the trend.** A scatterplot colored by species (with geom_smooth per species) shows it.",
    "key": false,
    "lang": "python"
   }
  ]
 },
 "rev-11": {
  "type": "prac",
  "num": "11",
  "title": "Python Quiz (Nov 18, stopped halfway): what was on it vs. this guide, your code fixed, and the gaps drilled",
  "date": "2026-11-18",
  "exams": [
   "Python Quiz"
  ],
  "topics": [
   "actual quiz",
   "cancelled quiz",
   "reassigned",
   "wsj",
   "what was on the quiz",
   "shape[1]",
   "variables",
   "dtypes",
   "strings",
   "select_dtypes",
   "boxplot",
   "outliers",
   "iqr",
   "quantile",
   "median",
   "isna",
   "which rows missing",
   "fillna",
   "impute",
   "mean",
   "scatterplot",
   "categorical",
   "from_codes",
   "counts",
   "date window",
   "loc slice",
   ".loc brackets"
  ],
  "pdfs": [],
  "notes": "**The Nov 18 quiz was stopped halfway (technical issues). It will be reassigned; the date isn't known yet.** This page compares what was actually on it with what this guide told you to study, fixes the code you wrote, and drills the gaps on **different data** (mtcars, penguins, FRED rates). It doesn't answer the WSJ questions themselves.\n\n### Honest scorecard: the guide vs. the real quiz\n\nThe guide bet on **HW 4 Q3 + plots**. The quiz was more like **descriptive statistics on one survey**: outliers, median, missing values *by name*, filling them, building a Categorical. Of 15 sub-questions, the guide drilled **5 fully**, **6 partly** and **missed 4**.\n\n| # | Task on the quiz | In the guide? | Drill it here | Where in his files |\n|---|---|---|---|---|\n| 1 | Read the CSV | ✅ Yes (Rev 08, Rev 09, Test 03) | g0 | HW 4 Q3 setup · L18 s3 |\n| 2a | How many observations | ✅ Yes | G1 | L18 s4 / L17 s18 |\n| 2b | How many **variables** | 🟡 Partly (`.shape` shown, `[1]` never asked) | G1 | L18 s4 / L17 s18 |\n| 2c | Which variables are **strings** | 🟡 Partly (Rev 09 C1, Practice E5) | G2 | `dtypes`: L17, L18, Rec 10 |\n| 3a | **Box plot** of one variable | 🟡 Partly (Rev 10 v5 was *by group*) | G3 | not on his slides (L19 s4 grammar) |\n| 3b | Count outliers from the plot | ❌ No | G3 | — |\n| 3c | **Names** of the outliers by query | ❌ No (1.5 × IQR rule never on the site) | G4 | not on his slides (pandas docs `quantile`) |\n| 4 | **Median** | 🟡 Partly (only mentioned in plot notes) | G5 | L18 s8 (same pattern as `.mean()`) |\n| 5 | Correlation of two columns | ✅ Yes | G8 | L18 s8 |\n| 6a | **Names** where a value is missing | 🟡 Partly (counts drilled, not *which rows*) | G6 | L18 s5 + s8 · Rec 10 §6 |\n| 6b | **Fill missing with the mean** | ❌ No | G7 | Rec 10 §6 (`fillna`) |\n| 7a | Scatterplot, x and y given | ✅ Yes | G8 | L19 s4 |\n| 7b | Positive / negative / none | ✅ Yes | G8 | — |\n| 8 | **Categorical of size N from a count table** | ❌ No (Categoricals covered, building one from counts never) | G9 | L17 s14–15 `from_codes` |\n| 9 | Second CSV (monthly); a **date window's mean vs. the overall mean** | 🟡 Partly (date slicing in Test 03 A6, Rev 09 B4) | G10 | HW 4 Q3 setup · L18 s5 |\n\n### Your code from the quiz: every line errors or answers a different question\n\nAll checked by running the same pattern on `mtcars` (same errors you'd get on the real file).\n\n| You wrote (pattern) | What happens | Do this instead |\n|---|---|---|\n| `df.loc(df[\"col\"])` | **TypeError**: `.loc` uses **square brackets**, never `( )` | `df.loc[rows, cols]` |\n| `df.loc[df[\"col\"]]` | **KeyError**: `.loc` reads the *values* as row labels | One column: `df[\"col\"]`. Rows by condition: `df.loc[df[\"col\"] > 3]` |\n| `df.count()` for \"how many variables\" | runs, but gives **non-missing values per column** | `df.shape[1]` |\n| `df.type()` | **AttributeError**: no such method | `df.dtypes` (attribute, no `( )`) |\n| `p9.ggplot(one_column)` | **TypeError**: ggplot needs the whole DataFrame | `p9.ggplot(df)` |\n| `p9.geom_boxplot(p9.aes())` | **Error**: box plot *requires y* | `p9.geom_boxplot(p9.aes(y=\"col\"))` |\n| `df.loc(...).median()` | fails at `.loc(...)` | `df[\"col\"].median()` |\n| `df.loc(...).isna()[\"names\"]` | wrong order, wrong brackets, and the column name must match `df.columns` exactly | `df.loc[df[\"col\"].isna(), \"Name\"]`-style: mask in the **row** slot, column in the **column** slot |\n\n**The one idea behind most of these:** `.loc[ROWS, COLUMNS]`. Rows = labels or a True/False mask; columns = names. To use *one column*, you don't need `.loc` at all.\n\n### Things in the quiz text that look like typos (ask if they're still there when it's reassigned)\n\n- Q2 output shows a column **`CPI_12_2006`** between `Growth_Q3_2027` and `CPI_06_2027`: almost certainly `CPI_12_2026`. Use whatever name `df.columns` actually shows.\n- Q8 says \"the last 2 are **Cs**\" but the table has **2 Ds** (5 + 17 + 11 + 2 = 35, \"Too soon\" excluded). Follow the table: A, B, C, D.\n- Q9 asks about **October 2028 to October 2029**, but the file is monthly *from 2006 up to the October 2026 survey*. Those rows can't exist, and `.loc` on them returns nothing (mean = `nan`). Check `df.index.max()` and say which window you used, or ask on Ed.\n",
  "takeaways": [
   ".loc uses SQUARE brackets: df.loc[rows, columns]. Rows = a True/False mask or labels; columns = names. For one column just use df[\"col\"].",
   "Observations = df.shape[0]; variables = df.shape[1]. df.count() = non-missing values per column (a different question).",
   "Column types: df.dtypes (no parentheses). Strings show as str (pandas 3) or object (pandas 2); df.select_dtypes(exclude=\"number\") works in both.",
   "Box plot: p9.ggplot(df) + p9.geom_boxplot(p9.aes(y=\"col\")). Needs the whole DataFrame and y=.",
   "Outliers = beyond Q1 − 1.5·IQR or Q3 + 1.5·IQR. Use .quantile(0.25), .quantile(0.75), then df.loc[(x < low) | (x > high), \"Name\"]. The row count must match the dots on the plot.",
   "Which rows are missing: df.loc[df[\"col\"].isna(), \"Name\"]. Fill: df[\"col\"] = df[\"col\"].fillna(df[\"col\"].mean()) (assign it back!).",
   "Categorical from a count table: pd.Categorical.from_codes([0]*a + [1]*b + ..., categories=[...], ordered=True). Size = sum of the counts you use; check with .value_counts().",
   "Date window with a date index: df.loc[\"2024-10\":\"2025-10\", \"col\"].mean() (both ends included) vs df[\"col\"].mean(). Check df.index.max() first.",
   "Read the quiz text against the data: CPI_12_2006, \"last 2 are Cs\" and an Oct 2028–Oct 2029 window look like typos."
  ],
  "updatedAt": "2026-11-18T21:00:00Z",
  "chunks": [
   {
    "id": "g0",
    "label": "Setup · the imports he gave you + two practice datasets",
    "question": "What do I run before anything else?",
    "code": "import pandas as pd\nimport plotnine as p9\nimport numpy as np\ncars = pd.read_csv(\"mtcars.csv\")\npenguins = pd.read_csv(\"penguins.csv\")\ncars.head(3)\n#>            model   mpg  cyl   disp   hp  drat     wt   qsec  vs  am  gear  \\\n#> 0      Mazda RX4  21.0    6  160.0  110  3.90  2.620  16.46   0   1     4   \n#> 1  Mazda RX4 Wag  21.0    6  160.0  110  3.90  2.875  17.02   0   1     4   \n#> 2     Datsun 710  22.8    4  108.0   93  3.85  2.320  18.61   1   1     4   \n#> \n#>    carb  \n#> 0     4  \n#> 1     4  \n#> 2     1  ",
    "comment": "These are **the same three imports the quiz started with**. `mtcars.csv` and `penguins.csv` are in *Files* under Code Practice (`files/practice/`). `cars` has a text column `model` (like the economists' `Name`), and `penguins` has missing values, so together they mirror the quiz.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "g1-prac",
    "label": "Practice G1 · Observations AND variables",
    "question": "How many observations are in `cars`? How many variables?",
    "code": "cars.shape\n#> (32, 12)\ncars.shape[0]\n#> 32\ncars.shape[1]\n#> 12\ncars.count().head(4)\n#> model    32\n#> mpg      32\n#> cyl      32\n#> disp     32\n#> dtype: int64",
    "comment": "`.shape` is **(rows, columns)**: `[0]` = observations, `[1]` = variables. `len(cars.columns)` also gives the variables.\n\n**Trap you hit:** `.count()` does *not* count variables. It gives the number of **non-missing values in each column**. You can count its lines by hand, but the answer the question wants is one number: `.shape[1]`.\n\n**Answer in words:** \"There are 32 observations and 12 variables.\"\n\n**In his files:** Lecture 18 slide 4 / Lecture 17 slide 18 *Attributes of a DataFrame*.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "g2-prac",
    "label": "Practice G2 · Which variables are strings?",
    "question": "Which of the variables in `cars` are strings?",
    "code": "cars.dtypes\n#> model        str\n#> mpg      float64\n#> cyl        int64\n#> disp     float64\n#> hp         int64\n#> drat     float64\n#> wt       float64\n#> qsec     float64\n#> vs         int64\n#> am         int64\n#> gear       int64\n#> carb       int64\n#> dtype: object\ncars.select_dtypes(exclude=\"number\").columns\n#> Index(['model'], dtype='str')",
    "comment": "**`.dtypes` is an attribute: no parentheses, and it's `dtypes`, not `type()`.** `cars.type()` is an *AttributeError* (DataFrames have no `.type`). `type(cars)` (the built-in function) only tells you it's a DataFrame, not the column types.\n\nStrings show as **`str`** in pandas 3 and as **`object`** in pandas 2. If you're not sure which version RStudio is running, `select_dtypes(exclude=\"number\")` works in both and lists only the non-numeric columns.\n\n**Answer in words:** \"Only `model` is a string; the other 11 variables are numbers.\"\n\n**In his files:** `dtypes` appears in Lecture 17, Lecture 18 and Rec 10.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "g3-prac",
    "label": "Practice G3 · A box plot of one variable",
    "question": "Make a box plot of `wt` (car weight, 1000 lb). How many points look like outliers?",
    "code": "p = (p9.ggplot(cars)\n     + p9.geom_boxplot(p9.aes(y=\"wt\")))\np",
    "comment": "**Three things have to be right:** (1) `p9.ggplot()` gets the **whole DataFrame**, not one column (`p9.ggplot(cars[\"wt\"])` is a *TypeError*); (2) the column goes **inside `p9.aes()`**, in quotes; (3) a box plot **needs `y=`**: empty `p9.aes()` gives *stat_boxplot requires the following missing aesthetics: y*.\n\nYou don't need `.loc` first. The plot picks the column itself from `aes`.\n\n**Reading it:** the dots beyond the whiskers are the outliers. Here there are **3** above the top whisker.\n\n**In his files:** no box plot on his slides. The grammar is L19 s4 (*The plotnine Library*); swap `geom_point` for `geom_boxplot`. See also *Rev 10* (v5).\n\n![quiz18-box](files/plots/quiz18-box.png)",
    "key": true,
    "lang": "python"
   },
   {
    "id": "g4-prac",
    "label": "Practice G4 · Which rows are the outliers? (the 1.5 × IQR rule)",
    "question": "By querying the DataFrame, which cars are the outliers in that box plot?",
    "code": "q1 = cars[\"wt\"].quantile(0.25)\nq3 = cars[\"wt\"].quantile(0.75)\niqr = q3 - q1\nlow = q1 - 1.5 * iqr\nhigh = q3 + 1.5 * iqr\nlow, high\n#> (np.float64(1.0381249999999997), np.float64(5.153125))\ncars.loc[(cars[\"wt\"] < low) | (cars[\"wt\"] > high), [\"model\", \"wt\"]]\n#>                   model     wt\n#> 14   Cadillac Fleetwood  5.250\n#> 15  Lincoln Continental  5.424\n#> 16    Chrysler Imperial  5.345",
    "comment": "**This is what the box plot uses to draw dots:** a point is an outlier if it's more than **1.5 × IQR** below Q1 or above Q3 (IQR = Q3 − Q1). The whiskers stop at the last point inside those fences.\n\nSteps: `.quantile(0.25)` and `.quantile(0.75)` → IQR → the two fences → keep the rows outside them with `.loc[condition, columns]`. Two conditions joined with **`|`** (or), each in **parentheses**.\n\n**Check:** the number of rows here (3) must match the number of dots you counted on the plot.\n\n**Answer in words:** \"The outliers are the Lincoln Continental (5.424), Chrysler Imperial (5.345) and Cadillac Fleetwood (5.25).\"\n\n**In his files:** not on his slides. `.quantile()` is in the pandas docs (search *Series.quantile*). `.loc` with a condition: L18 s5 *Subsetting a DataFrame I*.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "g5-prac",
    "label": "Practice G5 · The median",
    "question": "What is the median of `wt`? Does it match the line in the box?",
    "code": "cars[\"wt\"].median()\n#> np.float64(3.325)\ncars[\"wt\"].quantile(0.5)\n#> np.float64(3.325)",
    "comment": "**Pick the column with brackets, then call the method:** `cars[\"wt\"].median()`. No `.loc` needed. `.quantile(0.5)` is the same number.\n\n**Answer in words:** \"The median weight is 3.325 (thousand lb), the line in the middle of the box.\"\n\n**In his files:** `.mean()`, `.max()` are on L18 s8; `.median()` works the same way.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "g6-prac",
    "label": "Practice G6 · Which rows have a missing value?",
    "question": "Which penguins are missing `body_mass_g`? Show their species and island.",
    "code": "penguins[\"body_mass_g\"].isna().sum()\n#> np.int64(2)\npenguins.loc[penguins[\"body_mass_g\"].isna(), [\"species\", \"island\"]]\n#>     species     island\n#> 3    Adelie  Torgersen\n#> 339  Gentoo     Biscoe",
    "comment": "**`.loc[rows, columns]`:** the True/False mask goes in the **rows** slot, the column(s) you want to see in the **columns** slot. `.isna()` makes the mask.\n\nYour version put `.isna()` *after* `.loc(...)` and then picked a column: the order is backwards, `.loc` needs square brackets, and the column name must match `df.columns` **exactly** (capitals included; check with `df.columns`).\n\n**Answer in words:** \"Two penguins are missing body mass: an Adelie on Torgersen (row 3) and a Gentoo on Biscoe (row 339).\"\n\n**In his files:** `.isna()` L18 s8 · Rec 10 §6; `.loc` with a condition L18 s5.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "g7-prac",
    "label": "Practice G7 · Replace missing values with the mean (fillna)",
    "question": "Replace the missing `body_mass_g` values with the mean of the non-missing values.",
    "code": "avg = penguins[\"body_mass_g\"].mean()\navg\n#> np.float64(4201.754385964912)\npenguins[\"body_mass_g\"] = penguins[\"body_mass_g\"].fillna(avg)\npenguins[\"body_mass_g\"].isna().sum()\n#> np.int64(0)\npenguins.loc[[3, 339], \"body_mass_g\"]\n#> 3      4201.754386\n#> 339    4201.754386\n#> Name: body_mass_g, dtype: float64",
    "comment": "`.mean()` **skips NaN on its own**, so it already is \"the average of the non-missing values\". `.fillna(value)` returns a copy with the NaNs replaced, so **assign it back** to the column, or nothing changes.\n\n**Check it worked:** `.isna().sum()` is now 0, and the two rows you found in G6 now hold the mean.\n\n**Why it's \"not the greatest idea statistically\":** every filled value sits exactly at the mean, so the spread (SD) shrinks and correlations get weaker. One sentence on that is worth writing.\n\n**In his files:** Rec 10 §6 (`fillna(value)`).",
    "key": true,
    "lang": "python"
   },
   {
    "id": "g8-prac",
    "label": "Practice G8 · Scatterplot and its direction",
    "question": "Plot `mpg` (vertical) against `hp` (horizontal). Positive, negative or unassociated?",
    "code": "p = (p9.ggplot(cars)\n     + p9.geom_point(p9.aes(x=\"hp\", y=\"mpg\")))\np\ncars[\"hp\"].corr(cars[\"mpg\"])\n#> np.float64(-0.7761683718265864)",
    "comment": "x = the **horizontal** axis, y = the **vertical** axis: read the question for which is which.\n\n**Answer in words:** \"Negative: cars with more horsepower get fewer miles per gallon (correlation −0.78).\" A correlation backs up what you see. Near 0 would mean mostly unassociated.\n\n**In his files:** L19 s4; `.corr()` L18 s8.\n\n![quiz18-scatter](files/plots/quiz18-scatter.png)",
    "key": true,
    "lang": "python"
   },
   {
    "id": "g9-prac",
    "label": "Practice G9 · A Categorical built from counts",
    "question": "A survey of 44 diners gave: Excellent 6, Good 14, Fair 9, Poor 3, and No opinion 12. Make an ordered Categorical of size 32 with the letter-style ratings only (the 6 first, then the 14, …).",
    "code": "codes = [0] * 6 + [1] * 14 + [2] * 9 + [3] * 3\nlen(codes)\n#> 32\nrating = pd.Categorical.from_codes(codes,\n                                   categories=[\"Excellent\", \"Good\", \"Fair\", \"Poor\"],\n                                   ordered=True)\nrating.value_counts()\n#> Excellent     6\n#> Good         14\n#> Fair          9\n#> Poor          3\n#> Name: count, dtype: int64\nrating[:3]\n#> ['Excellent', 'Excellent', 'Excellent']\n#> Categories (4, str): ['Excellent' < 'Good' < 'Fair' < 'Poor']",
    "comment": "**Size = only the graded answers** (6 + 14 + 9 + 3 = 32); \"No opinion\" isn't a category, so it's left out. Always check that the size the question asks for equals the sum of the counts you use.\n\n**His way (L17):** `pd.Categorical.from_codes(codes, categories=[...], ordered=True)`, where code 0 = the first category, 1 = the second… Build the codes with **list repetition**: `[0] * 6` is six 0s, and `+` joins lists (L15). `np.repeat([0, 1, 2, 3], [6, 14, 9, 3])` gives the same codes.\n\n**Check:** `.value_counts()` must give back the counts from the table.\n\n**Also works:** `pd.Categorical([\"Excellent\"] * 6 + [\"Good\"] * 14 + ..., categories=[...], ordered=True)`.\n\n**In his files:** L17 s14–15 *Categorical Representation*; L18 s11 `CategoricalDtype`; list `*` and `+`: L15.",
    "key": true,
    "lang": "python"
   },
   {
    "id": "g10-prac",
    "label": "Practice G10 · A date window vs. the overall average",
    "question": "Read `rates.csv` (monthly, dates as the index). Was unemployment from October 2024 to October 2025 higher than its average over the whole series?",
    "code": "rates = pd.read_csv(\"rates.csv\", header=0,\n                    names=[\"month\", \"unemployment\", \"fed_funds\"],\n                    parse_dates=[\"month\"], index_col=\"month\")\noverall = rates[\"unemployment\"].mean()\nwindow = rates.loc[\"2024-10\":\"2025-10\", \"unemployment\"]\nwindow.shape[0]\n#> 13\nwindow.isna().sum()\n#> np.int64(1)\noverall, window.mean()\n#> (np.float64(5.651322751322751), np.float64(4.199999999999999))\nwindow.mean() > overall\n#> np.False_",
    "comment": "**With dates as the index, `.loc[\"start\":\"end\"]` keeps a date range**, and both ends are included (13 months here). `.mean()` skips the missing month (October 2025) automatically, so say so.\n\nThen compare the two numbers. **Answer in words:** \"No. Unemployment averaged 4.2% from October 2024 to October 2025 (12 non-missing months), below its 1948–2026 average of 5.65%.\"\n\n**Read the window carefully:** if a question asks for dates **after the last row** in the file, `.loc` quietly returns an empty result and `.mean()` gives `nan`. Check `rates.index.max()` first.\n\n**In his files:** `read_csv` with `names` / `parse_dates` / `index_col`: HW 4 Q3 setup; `.loc`: L18 s5.",
    "key": true,
    "lang": "python"
   }
  ]
 },
 "quiz-14": {
  "type": "quiz",
  "num": "14",
  "title": "Py 14 quiz: Python basics: arithmetic, math functions, scripts and indentation",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "python setup",
   "reticulate",
   "repl_python",
   "arithmetic",
   "math module",
   "scripts",
   "quarto",
   "indentation"
  ],
  "pdfs": [],
  "notes": "**20 questions on everything in Py 14, written the way his homework is (HW 4 – HW 6): numbered parts under section headings, each building on the one before.** Write your own answer in a `{python}` chunk first, run it, then click **Show answer** to check the code, the real output (every answer was run) and why it works. Questions also show up in **Self-test**.\n\n**Sections:** Arithmetic (5 points) · Math Functions (5 points) · Running Python (5 points) · Indentation (5 points)\n\nYou should create Python chunks below (no R) to answer each of the following questions.",
  "takeaways": [],
  "updatedAt": "2026-12-14T17:00:00Z",
  "chunks": [
   {
    "id": "quiz-14-q01",
    "label": "1 · Addition and Division  (Arithmetic)",
    "question": "Compute the sum of 17 and 5, and then compute 17 divided by 5. What type of number does each answer have?",
    "code": "17 + 5\n#> 22\n17 / 5\n#> 3.4\ntype(17 + 5), type(17 / 5)\n#> (<class 'int'>, <class 'float'>)",
    "comment": "`+` of two whole numbers stays an `int` (22). `/` **always** gives a `float` in Python (3.4), even when it divides evenly (`10 / 5` is `2.0`). R prints both as plain numbers. *Py 14 → Arithmetic.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q02",
    "label": "2 · Exponents  (Arithmetic)",
    "question": "Compute 2 to the power of 10. Then show what happens if you use the R way of writing an exponent instead.",
    "code": "2 ** 10\n#> 1024\n2 ^ 10\n#> 8",
    "comment": "Python's power operator is the double star, `2 ** 10`. `2 ^ 10` is **not** an error: it's bitwise XOR (binary 0010 XOR 1010 = 1000 = 8), so you silently get the wrong number. The single most common R-to-Python slip. *Py 14 → Arithmetic.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q03",
    "label": "3 · Remainders  (Arithmetic)",
    "question": "What is the remainder when 2026 is divided by 7? Use the remainder operator, not long division.",
    "code": "2026 % 7\n#> 3",
    "comment": "`%` is the remainder (modulo), R's `%%`. 2026 = 7 × 289 + 3. Typical use: `x % 2 == 0` tests for even numbers. *Py 14 → Arithmetic.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q04",
    "label": "4 · Whole-Number Division  (Arithmetic)",
    "question": "How many full weeks are there in 2026 days? Use a single operator.",
    "code": "2026 // 7\n#> 289",
    "comment": "`//` is integer (floor) division, R's `%/%`. Together, `2026 // 7` and `2026 % 7` give 289 weeks and 3 days: `divmod(2026, 7)` returns both as a tuple `(289, 3)`. *Py 14 → Order of operations and integer division.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q05",
    "label": "5 · Order of Operations  (Arithmetic)",
    "question": "Evaluate `-2 ** 2` and `(-2) ** 2`. Why are the answers different?",
    "code": "-2 ** 2\n#> -4\n(-2) ** 2\n#> 4",
    "comment": "`**` binds **tighter** than the minus sign, so `-2 ** 2` is `-(2 ** 2)` = −4. Parentheses make the minus part of the base: 4. Same rule as R's `-2^2`. When in doubt, add parentheses. *Py 14 → Order of operations.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q06",
    "label": "6 · Square Roots  (Math Functions)",
    "question": "Compute the square root of 2026. First show what happens if you call `sqrt` without importing anything.",
    "code": "sqrt(2026)\n#> NameError: name 'sqrt' is not defined\nfrom math import sqrt\nsqrt(2026)\n#> 45.0111097397076",
    "comment": "Base Python has no `sqrt()`: it lives in the `math` module, which you must import first (`NameError` otherwise). After `from math import sqrt` you call it by its bare name. Alternatively `import math` and then `math.sqrt(2026)`, or `2026 ** 0.5`. *Py 14 → sqrt(), log(), abs().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q07",
    "label": "7 · Logarithms  (Math Functions)",
    "question": "Compute the natural log of 100, the log of 100 with base 10, and the log of 8 with base 2.",
    "code": "from math import log\nlog(100)\n#> 4.605170185988092\nlog(100, 10)\n#> 2.0\nlog(8, 2)\n#> 3.0",
    "comment": "`log(x)` is the natural log (base e), same as R. The second argument is the base, as in R's `log(x, base)`. Notice `log(100, 10)` is `2.0` (a float), and floating-point can be slightly off for other bases, e.g. `log(1000, 10)` is `2.9999999999999996`; `math.log10(1000)` is exactly 3. *Py 14 → Math functions.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q08",
    "label": "8 · Absolute Values and Rounding  (Math Functions)",
    "question": "Compute the absolute value of −7.25 and round 2.675 to two decimal places. Is the rounded value what you expected?",
    "code": "abs(-7.25)\n#> 7.25\nround(2.675, 2)\n#> 2.67",
    "comment": "`abs()` and `round()` are built in (no import). `round(2.675, 2)` gives **2.67**, not 2.68: 2.675 can't be stored exactly in binary (it's really 2.67499999…). R does the same. *Py 14 → sqrt(), log(), abs().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q09",
    "label": "9 · Pi  (Math Functions)",
    "question": "Import `pi` from the `math` module and compute the area of a circle with radius 3.",
    "code": "from math import pi\npi * 3 ** 2\n#> 28.274333882308138",
    "comment": "`pi` is a constant in `math` (R has `pi` built in). `3 ** 2` happens before the multiplication, so this is π × 9 = 28.27. *Py 14 → Math functions.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q10",
    "label": "10 · Importing a Module  (Math Functions)",
    "question": "Instead of importing individual functions, import the whole `math` module and use it to compute e² and the factorial of 6.",
    "code": "import math\nmath.exp(2)\n#> 7.38905609893065\nmath.factorial(6)\n#> 720",
    "comment": "`import math` loads the whole module; you then write `module.function`. This avoids name clashes (two packages with a function of the same name) and is how you'll use NumPy and pandas (`np.mean`, `pd.read_csv`). R: `exp(2)`, `factorial(6)`. *Py 14 → sqrt(), log(), abs().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q11",
    "label": "11 · The REPL  (Running Python)",
    "question": "What R function opens a Python REPL inside RStudio's console, and what do you type to get back to R?",
    "code": "# In the R console:\n# reticulate::repl_python()\n# >>> 1 + 1\n# 2\n# >>> exit\n# back at the R prompt >",
    "comment": "`reticulate::repl_python()` turns the RStudio console into a Python prompt (`>>>`); `exit` (or `quit`) returns to R. Variables you make in the REPL stay available as `py$name` from R. *Py 14 → The REPL.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q12",
    "label": "12 · Python in R Markdown  (Running Python)",
    "question": "Write the first line of an R Markdown chunk that runs Python instead of R, and the line that closes it.",
    "code": "# ```{python}\n# x = 3 * 4\n# x\n# ```\nx = 3 * 4\nx\n#> 12",
    "comment": "The engine name goes in the braces: `{python}` instead of `{r}`. Everything inside the chunk is Python. Each **top-level expression** (like `x` alone) prints its value, as in R. HW 4 says \"Python chunks only (no R)\": every answer chunk must be `{python}`. *Py 14 → R Markdown / Quarto.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q13",
    "label": "13 · Printing in a Script  (Running Python)",
    "question": "In a `.py` script, why does a line containing only `x` show nothing, and what should you write instead?",
    "code": "x = 2026 // 7\nprint(x)\n#> 289\nprint('weeks:', x)\n#> weeks: 289",
    "comment": "In a script run as a whole (`python Demo.py` or `source_python()`), bare expressions are evaluated and thrown away; only the REPL and R Markdown chunks echo them. `print()` always shows the value; give it several things separated by commas and it puts spaces between them. *Py 14 → A Python script.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q14",
    "label": "14 · Variables Carry Over  (Running Python)",
    "question": "Create a symbol called `minutes` that equals the number of minutes in a week. Then, in a separate line, use it to compute the number of minutes in 52 weeks.",
    "code": "minutes = 60 * 24 * 7\nminutes\n#> 10080\nminutes * 52\n#> 524160",
    "comment": "Assignment uses `=` (not `<-`). In an R Markdown file, a name you create in one `{python}` chunk is still there in later `{python}` chunks, exactly like R. *Py 14 → Arithmetic; Py 15 → Assignment.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q15",
    "label": "15 · Comments  (Running Python)",
    "question": "Add a comment explaining your previous line of code. What character starts a comment in Python?",
    "code": "days = 2026 % 7   # leftover days after the full weeks\ndays\n#> 3",
    "comment": "`#` starts a comment, same as R. Everything after it on that line is ignored. *Py 14 → A Python script.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q16",
    "label": "16 · An Unexpected Indent  (Indentation)",
    "question": "Run the following two lines exactly as written. What goes wrong and why?\n\n```python\nx = 5\n  y = x + 1\n```",
    "code": "exec('x = 5\\n  y = x + 1')\n#> IndentationError: unexpected indent (<string>, line 2)",
    "comment": "Python uses indentation as **syntax**: a line can only be indented if the line above it opens a block (ends in `:`). Stray spaces give `IndentationError: unexpected indent`. In R, spaces never matter. (`exec()` is only used here so the error shows; in your chunk just type the two lines.) *Py 14 → Indentation.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q17",
    "label": "17 · A Block That Works  (Indentation)",
    "question": "Write an `if` statement that prints \"leap year\" when the year 2028 is divisible by 4.",
    "code": "year = 2028\nif year % 4 == 0:\n    print('leap year')\n#> leap year",
    "comment": "The line ending in `:` opens a block, and every line of the block is indented by the same amount (4 spaces by convention). No braces `{ }` as in R. `==` tests equality; `=` assigns. *Py 14 → Indentation; Py 20 → if / else.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q18",
    "label": "18 · An Expected Indent  (Indentation)",
    "question": "What error do you get if the line after the colon is not indented?",
    "code": "exec(\"year = 2028\\nif year % 4 == 0:\\nprint('leap year')\")\n#> IndentationError: expected an indented block after 'if' statement on line 2 (<string>, line 3)",
    "comment": "`IndentationError: expected an indented block`: after a `:`, Python requires at least one indented line. *Py 14 → Indentation.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q19",
    "label": "19 · Mixed Indentation  (Indentation)",
    "question": "Inside the same block, indent the first line with 4 spaces and the second with 2 spaces. What happens?",
    "code": "exec(\"if True:\\n    a = 1\\n  b = 2\")\n#> IndentationError: unindent does not match any outer indentation level (<string>, line 3)",
    "comment": "Every line in one block must have the **same** indentation. Dedenting to a level that doesn't match any outer block is an error (\"unindent does not match any outer indentation level\"). Use RStudio's Tab key consistently. *Py 14 → Indentation.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-14-q20",
    "label": "20 · Translate From R  (Indentation)",
    "question": "Translate this R code into Python and run it:\n\n```python\nz <- 10 %/% 3 + 10 %% 3 * 2^3\n```",
    "code": "z = 10 // 3 + 10 % 3 * 2 ** 3\nz\n#> 11",
    "comment": "`<-` → `=`, `%/%` → `//`, `%%` → `%`, `2^3` → `2 ** 3`. Order: `2 ** 3` = 8 first, then `10 % 3 * 8` = 1 × 8 = 8 and `10 // 3` = 3 (left to right at the same level), then 3 + 8 = **11**. *Py 14 → Practice 1.*",
    "key": false,
    "lang": "python",
    "hide": true
   }
  ]
 },
 "quiz-15": {
  "type": "quiz",
  "num": "15",
  "title": "Py 15 quiz: Variables, types and containers: tuple, list, dict, set",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "assignment",
   "int",
   "float",
   "bool",
   "str",
   "type",
   "coercion",
   "methods",
   "tuple",
   "list",
   "indexing",
   "dict"
  ],
  "pdfs": [],
  "notes": "**20 questions on everything in Py 15, written the way his homework is (HW 4 – HW 6): numbered parts under section headings, each building on the one before.** Write your own answer in a `{python}` chunk first, run it, then click **Show answer** to check the code, the real output (every answer was run) and why it works. Questions also show up in **Self-test**.\n\n**Sections:** Data Types (6 points) · Strings (4 points) · Containers (10 points) · Sets (6 points)\n\nYou should create Python chunks below (no R) to answer each of the following questions.",
  "takeaways": [],
  "updatedAt": "2026-12-14T17:00:00Z",
  "chunks": [
   {
    "id": "quiz-15-q01",
    "label": "1 · Floating Point  (Data Types)",
    "question": "Compute `0.1 + 0.2`. Is it equal to `0.3`? How should you compare two floats instead?",
    "code": "0.1 + 0.2\n#> 0.30000000000000004\n0.1 + 0.2 == 0.3\n#> False\nimport math\nmath.isclose(0.1 + 0.2, 0.3)\n#> True",
    "comment": "Floats are stored in binary, so 0.1 and 0.2 are tiny bit off and their sum is 0.30000000000000004. `==` on floats is unreliable; use `math.isclose()` (or `np.isclose()`), like R's `all.equal()`. *Py 15 → Numbers: why -2.35 + 4 isn't exact.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q02",
    "label": "2 · Type of a Number  (Data Types)",
    "question": "Create a symbol `innings` equal to 7 and a symbol `era` equal to 2.85. What is the type of each? What is the type of `innings * 1.0`?",
    "code": "innings = 7\nera = 2.85\ntype(innings), type(era)\n#> (<class 'int'>, <class 'float'>)\ntype(innings * 1.0)\n#> <class 'float'>",
    "comment": "Whole numbers without a decimal point are `int`; with one they're `float`. Mixing them gives a `float`. R stores both as `numeric` (double) unless you write `7L`. *Py 15 → type().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q03",
    "label": "3 · Checking a Type  (Data Types)",
    "question": "Use `isinstance()` to check whether `era` is a float and whether `innings` is a float.",
    "code": "isinstance(era, float)\n#> True\nisinstance(innings, float)\n#> False\nisinstance(innings, (int, float))\n#> True",
    "comment": "`isinstance(x, type)` returns `True`/`False`, like R's `is.numeric()`. Pass a **tuple** of types to accept any of them: handy in functions that should accept any number (Py 20 → raise and isinstance). *Py 15 → int vs float.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q04",
    "label": "4 · Booleans  (Data Types)",
    "question": "Create a list of whether each of the following pitches was a strike: True, False, True, True, False. How many strikes were there, using only `sum()`?",
    "code": "strikes = [True, False, True, True, False]\nsum(strikes)\n#> 3",
    "comment": "`True` counts as 1 and `False` as 0 in arithmetic, so `sum()` counts the `True`s (R: `sum(c(TRUE, FALSE, ...))`). Capitalized `True`/`False`, not `TRUE`/`FALSE`. *Py 15 → Arithmetic with bools.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q05",
    "label": "5 · Joining Strings  (Data Types)",
    "question": "Create a symbol `first` equal to \"Emelia\" and `last` equal to \"Davis\". Join them into one string with a space between them. Then show what happens when you add the number 26 to that string.",
    "code": "first = \"Emelia\"\nlast = \"Davis\"\nname = first + \" \" + last\nname\n#> 'Emelia Davis'\nname + 26\n#> TypeError: can only concatenate str (not \"int\") to str\nname + str(26)\n#> 'Emelia Davis26'",
    "comment": "`+` joins strings (R's `paste0`). Python never converts a number to text for you: `str + int` is a `TypeError`. Convert explicitly with `str()`. *Py 15 → Strings: why z + '3' fails.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q06",
    "label": "6 · Converting Types  (Data Types)",
    "question": "The string \"3.66\" was read from a file. Convert it to a number and add 0.1 to it. Then convert \"3.66\" to an integer directly. What happens?",
    "code": "gpa = \"3.66\"\nfloat(gpa) + 0.1\n#> 3.7600000000000002\nint(gpa)\n#> ValueError: invalid literal for int() with base 10: '3.66'\nint(float(gpa))\n#> 3",
    "comment": "`float(\"3.66\") + 0.1` works (3.7600000000000002: the floating-point issue from the first question again). `int(\"3.66\")` fails because the text isn't a whole number; go through `float` first, and `int()` then **truncates** (drops the decimals) to 3, it doesn't round. R: `as.numeric()`, `as.integer()`. *Py 15 → Type coercion.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q07",
    "label": "7 · String Methods  (Strings)",
    "question": "The variable `team = \"  columbia LIONS \"` came from messy data entry. Use string methods to remove the extra spaces and put it in title case.",
    "code": "team = \"  columbia LIONS \"\nteam.strip().title()\n#> 'Columbia Lions'\nteam\n#> '  columbia LIONS '",
    "comment": "Methods are called with a dot: `object.method()`. `.strip()` removes spaces at both ends, `.title()` capitalizes each word; chaining runs left to right. Strings never change in place: `team` is still messy unless you reassign `team = team.strip().title()`. *Py 15 → Everything is an object: methods.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q08",
    "label": "8 · Splitting a String  (Strings)",
    "question": "Split the string \"ECON,STAT,MATH,COMS\" into a list of department codes. How many departments are there?",
    "code": "depts = \"ECON,STAT,MATH,COMS\".split(\",\")\ndepts\n#> ['ECON', 'STAT', 'MATH', 'COMS']\nlen(depts)\n#> 4",
    "comment": "`.split(sep)` returns a **list** of the pieces (R's `strsplit()`, which returns a list you'd have to `[[1]]`). `len()` counts elements. *Py 15 → Practice 5.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q09",
    "label": "9 · Columbia Courses  (Containers)",
    "question": "Create a list that has the course abbreviations for four courses: \"ECON1105\", \"STAT1201\", \"MATH1201\" and \"COMS1004\". You should assign it to a symbol.",
    "code": "courses = [\"ECON1105\", \"STAT1201\", \"MATH1201\", \"COMS1004\"]\ncourses\n#> ['ECON1105', 'STAT1201', 'MATH1201', 'COMS1004']\ntype(courses), len(courses)\n#> (<class 'list'>, 4)",
    "comment": "Square brackets make a **list**: ordered, changeable, can mix types. Exactly HW 4's first question. R: `c(...)` or `list(...)`. *Py 15 → Lists.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q10",
    "label": "10 · First and Last  (Containers)",
    "question": "Extract the first and the last course from the list in the previous subproblem, and the middle two.",
    "code": "courses[0]\n#> 'ECON1105'\ncourses[-1]\n#> 'COMS1004'\ncourses[1:3]\n#> ['STAT1201', 'MATH1201']",
    "comment": "Python counts from **0**: `[0]` is the first. `[-1]` is the last (in R `x[-1]` *drops* the first!). Slices `[a:b]` include `a` but **stop before** `b`, so `[1:3]` gives positions 1 and 2. *Py 15 → Indexing lists.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q11",
    "label": "11 · Lists Are Not Vectors  (Containers)",
    "question": "Compute `[1, 2, 3] * 2` and `[1, 2, 3] + [10, 20, 30]`. How are the results different from what R would give?",
    "code": "[1, 2, 3] * 2\n#> [1, 2, 3, 1, 2, 3]\n[1, 2, 3] + [10, 20, 30]\n#> [1, 2, 3, 10, 20, 30]",
    "comment": "On lists, `*` **repeats** and `+` **concatenates**. R's `c(1,2,3) * 2` doubles each element. For element-by-element math you need NumPy arrays (Py 16). *Py 15 → Lists aren't vectors.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q12",
    "label": "12 · Tuples  (Containers)",
    "question": "Create a tuple with Columbia's latitude and longitude, (40.8075, -73.9626). Then try to change the latitude to 41. What happens?",
    "code": "campus = (40.8075, -73.9626)\ncampus[0]\n#> 40.8075\ncampus[0] = 41\n#> TypeError: 'tuple' object does not support item assignment",
    "comment": "Parentheses make a **tuple**: ordered like a list, but **immutable** (can't change after it's made). Use one for values that belong together and shouldn't change. Functions that return several things return a tuple. *Py 15 → Tuples.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q13",
    "label": "13 · Months and Days  (Containers)",
    "question": "Create a dictionary whose keys are the first three months and whose values are the number of days in the corresponding month in 2026. You should assign it to a symbol.",
    "code": "days = {\"January\": 31, \"February\": 28, \"March\": 31}\ndays\n#> {'January': 31, 'February': 28, 'March': 31}\ndays[\"February\"]\n#> 28",
    "comment": "Curly braces with `key: value` pairs make a **dict**. Look values up **by key**, not position (`days[0]` is a `KeyError`). R equivalent: a named list `list(January = 31, ...)` and `days$February`. Same as HW 4. *Py 15 → Dictionaries.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q14",
    "label": "14 · Keys and Values  (Containers)",
    "question": "List the keys and the values of the dictionary separately. Is \"April\" one of its keys?",
    "code": "days.keys()\n#> dict_keys(['January', 'February', 'March'])\ndays.values()\n#> dict_values([31, 28, 31])\n\"April\" in days\n#> False\nsum(days.values())\n#> 90",
    "comment": "`.keys()` and `.values()` return views you can loop over or `sum()`. `in` checks **keys**, not values. 90 days in the first quarter. *Py 15 → Dictionaries.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q15",
    "label": "15 · Mixed Values  (Containers)",
    "question": "Create a dictionary for one student with a name (string), a GPA (float), and a list of courses. Extract the second course from it.",
    "code": "student = {\"name\": \"Emmy\", \"gpa\": 3.66, \"courses\": courses}\nstudent[\"courses\"][1]\n#> 'STAT1201'\ntype(student[\"gpa\"])\n#> <class 'float'>",
    "comment": "Dict values can be anything, including lists. Chain brackets to go down levels: `student[\"courses\"]` is the list, then `[1]` is its second element. This nesting is exactly what JSON looks like (Py 22). *Py 15 → Practice 3.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q16",
    "label": "16 · Unique Values  (Sets)",
    "question": "Create a set from the list `[\"fastball\", \"curve\", \"fastball\", \"rise\", \"curve\", \"drop\"]`. How many distinct pitches are there?",
    "code": "pitches = [\"fastball\", \"curve\", \"fastball\", \"rise\", \"curve\", \"drop\"]\nkinds = set(pitches)\nlen(kinds)\n#> 4\nsorted(kinds)\n#> ['curve', 'drop', 'fastball', 'rise']",
    "comment": "`set()` keeps each value once (R's `unique()`). Sets have **no order**, so they print in an arbitrary order and can't be indexed (`kinds[0]` fails); `sorted()` gives a sorted list. *Py 15 → Sets.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q17",
    "label": "17 · Two Rosters  (Sets)",
    "question": "The set `stat = {\"Ann\", \"Raj\", \"Emmy\", \"Tom\"}` holds students in STAT 2102 and `econ = {\"Emmy\", \"Lia\", \"Tom\"}` students in Econometrics. Who is in both classes? Who is in STAT 2102 but not in Econometrics?",
    "code": "stat = {\"Ann\", \"Raj\", \"Emmy\", \"Tom\"}\necon = {\"Emmy\", \"Lia\", \"Tom\"}\nsorted(stat.intersection(econ))\n#> ['Emmy', 'Tom']\nsorted(stat.difference(econ))\n#> ['Ann', 'Raj']",
    "comment": "`.intersection()` (also `&`) = in both; `.difference()` (also `-`) = in the first but not the second. R: `intersect()`, `setdiff()`. Wrapped in `sorted()` only so the order is predictable. *Py 15 → Sets; Practice 4.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q18",
    "label": "18 · Everyone  (Sets)",
    "question": "How many different students are in at least one of the two classes?",
    "code": "stat.union(econ)\n#> {'Raj', 'Lia', 'Tom', 'Ann', 'Emmy'}\nlen(stat | econ)\n#> 5",
    "comment": "`.union()` (or `|`) combines both, keeping each name once: 5 students, not 4 + 3 = 7. R: `union()`. A set prints in no fixed order, so yours may list the names differently. *Py 15 → Sets.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q19",
    "label": "19 · Type of Each Container  (Sets)",
    "question": "What is the type of each of the following: `(1, 2)`, `[1, 2]`, `{1, 2}`, `{1: 2}` and `{}`?",
    "code": "type((1, 2)), type([1, 2]), type({1, 2}), type({1: 2}), type({})\n#> (<class 'tuple'>, <class 'list'>, <class 'set'>, <class 'dict'>, <class 'dict'>)",
    "comment": "Parentheses → tuple, brackets → list, braces with single values → set, braces with `key: value` → dict. Trap: empty braces `{}` are an empty **dict**; an empty set is `set()`. *Py 15 → Containers at a glance.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-15-q20",
    "label": "20 · Mean of a List  (Sets)",
    "question": "Compute the mean of the list `[4, 8, 15, 16, 23, 42]` without importing anything.",
    "code": "nums = [4, 8, 15, 16, 23, 42]\nsum(nums) / len(nums)\n#> 18.0",
    "comment": "Base Python has `sum()` and `len()` but no `mean()` for lists (`statistics.mean`, `np.mean` exist). `/` gives a float: 18.0. *Py 15 → Practice 2.*",
    "key": false,
    "lang": "python",
    "hide": true
   }
  ]
 },
 "quiz-16": {
  "type": "quiz",
  "num": "16",
  "title": "Py 16 quiz: Indexing, copies and NumPy arrays",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "indexing",
   "insert",
   "update",
   "copy",
   "bool",
   "numpy",
   "np.array",
   "shape",
   "dtype",
   "random",
   "nan",
   "axis"
  ],
  "pdfs": [],
  "notes": "**20 questions on everything in Py 16, written the way his homework is (HW 4 – HW 6): numbered parts under section headings, each building on the one before.** Write your own answer in a `{python}` chunk first, run it, then click **Show answer** to check the code, the real output (every answer was run) and why it works. Questions also show up in **Self-test**.\n\n**Sections:** Changing Containers (8 points) · Using NumPy (12 points) · Array Tools (10 points)\n\nYou should create Python chunks below (no R) to answer each of the following questions. Use `np.random.seed(2102)` where you draw random numbers so your answers match these.",
  "takeaways": [],
  "updatedAt": "2026-12-14T17:00:00Z",
  "chunks": [
   {
    "id": "quiz-16-q01",
    "label": "1 · List Extension  (Changing Containers)",
    "question": "Create a list `fall` with the courses \"STAT2102\" and \"ECON3412\". Modify the list (in place) to include the courses \"STAT2103\" and \"MUSI1123\" that you are also taking this semester.",
    "code": "fall = [\"STAT2102\", \"ECON3412\"]\nfall.extend([\"STAT2103\", \"MUSI1123\"])\nfall\n#> ['STAT2102', 'ECON3412', 'STAT2103', 'MUSI1123']",
    "comment": "\"In place\" means change the existing list, not make a new one. `.extend(list)` adds each element. `fall.append([...])` would add the whole list as **one** element (a list inside the list): `len` would be 3. `.extend()` returns `None`, so don't write `fall = fall.extend(...)`. *Py 16 → Changing lists; HW 4.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q02",
    "label": "2 · Insert and Replace  (Changing Containers)",
    "question": "Insert \"PHED1001\" at the very beginning of `fall`, then replace the last course with \"MUSI1312\".",
    "code": "fall.insert(0, \"PHED1001\")\nfall[-1] = \"MUSI1312\"\nfall\n#> ['PHED1001', 'STAT2102', 'ECON3412', 'STAT2103', 'MUSI1312']",
    "comment": "`.insert(position, value)` shifts everything right. Assigning to a position `x[i] = v` replaces that element. Both modify the list in place. *Py 16 → .insert(), x[i] =.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q03",
    "label": "3 · Leap Years  (Changing Containers)",
    "question": "Create a dictionary `days` with the number of days in January, February and March 2026. Now presume it is a leap year like 2028. Modify the dictionary to include the correct number of days in February, and add April.",
    "code": "days = {\"January\": 31, \"February\": 28, \"March\": 31}\ndays[\"February\"] = 29\ndays.update({\"April\": 30})\ndays\n#> {'January': 31, 'February': 29, 'March': 31, 'April': 30}",
    "comment": "Assigning to an existing key replaces its value; to a new key adds it. `.update({...})` does several at once. Dicts are changed by **key**; there is no position. HW 4's \"Leap Years\" question. *Py 16 → .update().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q04",
    "label": "4 · Shallow Copies  (Changing Containers)",
    "question": "Run `backup = fall`, then remove the first course from `fall` with `.pop(0)`. What is in `backup` now? Fix it so `backup` keeps the original.",
    "code": "backup = fall\nfall.pop(0)\n#> 'PHED1001'\nbackup\n#> ['STAT2102', 'ECON3412', 'STAT2103', 'MUSI1312']\nfall = [\"PHED1001\", \"STAT2102\", \"ECON3412\"]\nbackup = fall.copy()\nfall.pop(0)\n#> 'PHED1001'\nbackup\n#> ['PHED1001', 'STAT2102', 'ECON3412']",
    "comment": "`backup = fall` does **not** copy: both names point to the same list, so changing one changes \"both\". (`.pop(0)` also prints the item it removed.) `.copy()` (or `list(fall)`, or `fall[:]`) makes a separate list. In R, `y <- x` always copies. *Py 16 → Shallow vs. deep copies.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q05",
    "label": "5 · Empty or Not  (Changing Containers)",
    "question": "Use `bool()` to check which of these are empty: `[]`, `[0]`, `\"\"`, `\" \"`, `{}`, and `0`.",
    "code": "[bool(x) for x in [[], [0], \"\", \" \", {}, 0]]\n#> [False, True, False, True, False, False]",
    "comment": "Empty containers, empty strings and `0` are `False`; anything with content is `True`, even `[0]` (a list holding one item) and `\" \"` (a space). So `if courses:` means \"if the list isn't empty\". (The `[... for x in ...]` is a list comprehension: a one-line loop, Py 20.) *Py 16 → Checking for emptiness.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q06",
    "label": "6 · Element by Element  (Using NumPy)",
    "question": "Convert the list `[90, 85, 77]` to a NumPy array and add 5 points to every element. What happens if you try the same with the list?",
    "code": "scores = np.array([90, 85, 77])\nscores + 5\n#> array([95, 90, 82])\n[90, 85, 77] + 5\n#> TypeError: can only concatenate list (not \"int\") to list",
    "comment": "NumPy arrays do math **element by element**, like R vectors. A list doesn't (`TypeError`). That's the reason NumPy exists. *Py 16 → Why NumPy.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q07",
    "label": "7 · Creating a Matrix  (Using NumPy)",
    "question": "Create a two-dimensional numpy array with 10 rows and 5 columns where each element of that matrix is drawn independently from a normal distribution with a mean of 2 and a standard deviation of 3. You should assign it to a symbol.",
    "code": "np.random.seed(2102)\nm = np.random.normal(loc=2, scale=3, size=(10, 5))\nm.shape\n#> (10, 5)\nm[:3]\n#> array([[ 5.65774448, -2.28312762,  6.55647401,  4.57329297,  3.52428046],\n#>        [ 2.96503958,  4.90872511,  0.40998402,  2.30855909,  2.60318135],\n#>        [ 0.20443505,  2.00860268, -0.85807731,  2.68262357,  0.52656993]])",
    "comment": "`np.random.normal(loc=mean, scale=sd, size=shape)`; a **tuple** `(10, 5)` for size makes a matrix. R: `matrix(rnorm(50, 2, 3), 10, 5)`. Your numbers differ without the same seed. This is HW 4's question word for word. *Py 16 → Random numbers.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q08",
    "label": "8 · Subsetting a Matrix  (Using NumPy)",
    "question": "Create a copy of a new matrix that consists of all the columns of the matrix you created in the previous subproblem where the value in the initial column is greater than $1$. You should assign it to an object.",
    "code": "big = m[m[:, 0] > 1, :].copy()\nbig.shape\n#> (6, 5)\nbig[:, 0]\n#> array([5.65774448, 2.96503958, 4.87162434, 2.58455979, 1.88662844,\n#>        6.67398196])",
    "comment": "`m[:, 0]` is the first column (all rows, column 0). `> 1` gives one True/False per row. Putting that in the **row** slot keeps the rows where it's True, all columns. `.copy()` because the question says \"a copy\". R: `m[m[, 1] > 1, ]`. HW 4. *Py 16 → Subsetting arrays by bool.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q09",
    "label": "9 · Rowsums  (Using NumPy)",
    "question": "Create a vector that contains the sum across each row of the matrix in the previous subproblem. You should assign it to an object.",
    "code": "rs = big.sum(axis=1)\nrs\n#> array([18.0286643 , 13.19548915, 25.31716409,  4.30871804, 12.68634504,\n#>        18.59013738])\nrs.shape\n#> (6,)",
    "comment": "`axis=1` collapses the columns, giving **one number per row** (R `rowSums`). `axis=0` gives one per column (`colSums`). A trick to remember: the axis you name is the one that disappears. HW 4. *Py 16 → .sum(); Summaries by column or row.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q10",
    "label": "10 · Data Type  (Using NumPy)",
    "question": "What is the type of object common to all elements of the vector in the previous subproblem?",
    "code": "rs.dtype\n#> dtype('float64')\ntype(rs[0])\n#> <class 'numpy.float64'>",
    "comment": "Arrays are **homogeneous**: every element has the same type, stored in `.dtype`: `float64` (64-bit floats). HW 4's last NumPy question asks exactly this. *Py 16 → .dtype and .shape.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q11",
    "label": "11 · One Element  (Using NumPy)",
    "question": "Extract the element in the 3rd row and 2nd column of `m`, and then the entire 3rd row.",
    "code": "m[2, 1]\n#> np.float64(2.008602680126192)\nm[2]\n#> array([ 0.20443505,  2.00860268, -0.85807731,  2.68262357,  0.52656993])",
    "comment": "`[row, col]`, both counted from 0, so the 3rd row is index 2 and the 2nd column is index 1. `m[2]` alone gives the whole row. R: `m[3, 2]`, `m[3, ]`. *Py 16 → Subsetting arrays by position.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q12",
    "label": "12 · Arrays Are Homogeneous  (Using NumPy)",
    "question": "Create a NumPy array from the list `[1, 2.5, \"3\"]`. What is its dtype, and what is `arr[0] + arr[1]`?",
    "code": "arr = np.array([1, 2.5, \"3\"])\narr\n#> array(['1', '2.5', '3'], dtype='<U32')\narr.dtype\n#> dtype('<U32')\narr[0] + arr[1]\n#> '12.5'",
    "comment": "One string forces **everything** to strings (`<U32` = Unicode text), like R's `c(1, 2.5, \"3\")`. Then `+` joins text: `'1' + '2.5'` = `'12.5'`. Always check `.dtype` when numbers act weird. *Py 16 → Arrays are homogeneous.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q13",
    "label": "13 · Constructors  (Array Tools)",
    "question": "Create (a) a 2 × 3 array of zeros, (b) the even numbers from 0 to 10, and (c) 4 ones.",
    "code": "np.zeros((2, 3))\n#> array([[0., 0., 0.],\n#>        [0., 0., 0.]])\nnp.arange(0, 11, 2)\n#> array([ 0,  2,  4,  6,  8, 10])\nnp.ones(4)\n#> array([1., 1., 1., 1.])",
    "comment": "`np.zeros(shape)` and `np.ones(n)` make floats. `np.arange(start, stop, step)` stops **before** `stop` (so 11, not 10, to include 10). R: `matrix(0, 2, 3)`, `seq(0, 10, 2)`, `rep(1, 4)`. *Py 16 → More constructors.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q14",
    "label": "14 · Reshape and Transpose  (Array Tools)",
    "question": "Turn `np.arange(6)` into a 2 × 3 matrix, then transpose it.",
    "code": "a = np.arange(6).reshape(2, 3)\na\n#> array([[0, 1, 2],\n#>        [3, 4, 5]])\na.T\n#> array([[0, 3],\n#>        [1, 4],\n#>        [2, 5]])\na.T.shape\n#> (3, 2)",
    "comment": "`.reshape(rows, cols)` fills **row by row** (R's `matrix()` fills column by column by default). `.T` transposes (R `t()`). *Py 16 → Common methods.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q15",
    "label": "15 · Matrix Multiplication  (Array Tools)",
    "question": "Multiply the 2 × 3 matrix `a` by the vector `w = np.array([1, 0, -1])` as a matrix product. Then show what `a * w` does instead.",
    "code": "w = np.array([1, 0, -1])\na @ w\n#> array([-2, -2])\na * w\n#> array([[ 0,  0, -2],\n#>        [ 3,  0, -5]])",
    "comment": "`@` (or `np.matmul`, `a.dot(w)`) is the matrix product (R `%*%`): each row times `w`, summed → 2 numbers. `a * w` is element by element with **broadcasting**: `w` is stretched across each row. *Py 16 → .dot(), matmul; Broadcasting.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q16",
    "label": "16 · Missing Values  (Array Tools)",
    "question": "Create the array `x = np.array([3.0, np.nan, 5.0, np.inf])`. How many values are missing? Compute the mean ignoring the missing value, and the mean of the finite values.",
    "code": "x = np.array([3.0, np.nan, 5.0, np.inf])\nnp.isnan(x).sum()\n#> np.int64(1)\nnp.mean(x)\n#> np.float64(nan)\nnp.nanmean(x)\n#> np.float64(inf)\nx[np.isfinite(x)].mean()\n#> np.float64(4.0)",
    "comment": "`np.nan` is NumPy's missing value (R `NA`). `np.mean` returns `nan` if any is missing; `np.nanmean` skips them (R `na.rm = TRUE`) but still includes `inf`. `np.isfinite` drops both. `np.isnan(...).sum()` counts missing (True = 1). *Py 16 → Special values.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q17",
    "label": "17 · np.where  (Array Tools)",
    "question": "For `scores = np.array([90, 85, 77, 64])`, create an array that says \"pass\" when the score is at least 70 and \"fail\" otherwise. At which positions are the failing scores?",
    "code": "scores = np.array([90, 85, 77, 64])\nnp.where(scores >= 70, \"pass\", \"fail\")\n#> array(['pass', 'pass', 'pass', 'fail'], dtype='<U4')\nnp.where(scores < 70)\n#> (array([3]),)",
    "comment": "With three arguments, `np.where(cond, yes, no)` is R's `ifelse()`. With one argument it returns the **positions** where it's True (as a tuple of arrays, one per dimension), like R's `which()` (but 0-based). *Py 16 → Other NumPy functions.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q18",
    "label": "18 · Stacking  (Array Tools)",
    "question": "Stack `np.array([1, 2])` and `np.array([3, 4])` as two rows of a matrix, and then side by side.",
    "code": "np.vstack([np.array([1, 2]), np.array([3, 4])])\n#> array([[1, 2],\n#>        [3, 4]])\nnp.hstack([np.array([1, 2]), np.array([3, 4])])\n#> array([1, 2, 3, 4])",
    "comment": "`vstack` = stack vertically (rows, R `rbind`); `hstack` = horizontally (for 1-D arrays that's just joining them, R `c()`). Both take a **list** of arrays. *Py 16 → hstack/vstack.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q19",
    "label": "19 · Column Summaries  (Array Tools)",
    "question": "Compute the standard deviation of each column of `m` with `np.apply_along_axis`, and check it against the `.std()` method.",
    "code": "np.apply_along_axis(np.std, 0, m).round(3)\n#> array([2.29 , 3.043, 2.303, 2.168, 3.272])\nm.std(axis=0).round(3)\n#> array([2.29 , 3.043, 2.303, 2.168, 3.272])\nm.std(axis=0, ddof=1).round(3)\n#> array([2.414, 3.207, 2.428, 2.285, 3.449])",
    "comment": "`np.apply_along_axis(f, axis, arr)` is R's `apply(m, 2, f)` with 0 = columns. Watch out: NumPy's `std` divides by **n** (`ddof=0`); R's `sd()` divides by n − 1, which is `ddof=1`. *Py 16 → Summaries by column or row.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-16-q20",
    "label": "20 · Views  (Array Tools)",
    "question": "Take the slice `first_row = m[0, :2]` and set its first element to 999. What happened to `m`? How do you prevent this?",
    "code": "first_row = m[0, :2]\nfirst_row[0] = 999\nm[0, 0]\n#> np.float64(999.0)\nnp.random.seed(2102)\nm = np.random.normal(loc=2, scale=3, size=(10, 5))\nfirst_row = m[0, :2].copy()\nfirst_row[0] = 999\nm[0, 0]\n#> np.float64(5.657744480903979)",
    "comment": "A NumPy slice is a **view** of the same memory, so changing it changes `m` too (the opposite of a list slice, which copies). Add `.copy()` when you'll modify a piece of an array. *Py 16 → Copy behavior: a slice is a view.*",
    "key": false,
    "lang": "python",
    "hide": true
   }
  ]
 },
 "quiz-17": {
  "type": "quiz",
  "num": "17",
  "title": "Py 17 quiz: pandas: Series, Categoricals and DataFrames",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "pandas",
   "series",
   "index",
   "iloc",
   "value_counts",
   "categorical",
   "factor",
   "codes",
   "categories",
   "dataframe",
   "mtcars",
   "statsmodels"
  ],
  "pdfs": [],
  "notes": "**20 questions on everything in Py 17, written the way his homework is (HW 4 – HW 6): numbered parts under section headings, each building on the one before.** Write your own answer in a `{python}` chunk first, run it, then click **Show answer** to check the code, the real output (every answer was run) and why it works. Questions also show up in **Self-test**.\n\n**Sections:** Series (8 points) · Counting (4 points) · Categoricals (10 points) · DataFrames (18 points) · mtcars (10 points)\n\nYou should create Python chunks below (no R) to answer each of the following questions.",
  "takeaways": [],
  "updatedAt": "2026-12-14T17:00:00Z",
  "chunks": [
   {
    "id": "quiz-17-q01",
    "label": "1 · Strikeouts  (Series)",
    "question": "Create a pandas Series with the strikeouts 9, 4, 11 and 7 for the pitchers \"Ava\", \"Bea\", \"Cal\" and \"Dee\", using the pitchers' names as the index. You should assign it to a symbol.",
    "code": "k = pd.Series([9, 4, 11, 7], index=[\"Ava\", \"Bea\", \"Cal\", \"Dee\"])\nk\n#> Ava     9\n#> Bea     4\n#> Cal    11\n#> Dee     7\n#> dtype: int64",
    "comment": "A Series is a column of values **with labels** (the index), like a named vector in R: `c(Ava = 9, ...)`. Without `index=` the labels are 0, 1, 2, …. *Py 17 → A Series.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q02",
    "label": "2 · By Label and by Position  (Series)",
    "question": "Extract the strikeouts for Cal, then for Dee and Ava (in that order), and then the first two pitchers by position.",
    "code": "k[\"Cal\"]\n#> np.int64(11)\nk[[\"Dee\", \"Ava\"]]\n#> Dee    7\n#> Ava    9\n#> dtype: int64\nk.iloc[:2]\n#> Ava    9\n#> Bea    4\n#> dtype: int64",
    "comment": "One label in single brackets gives one value; a **list** of labels (double brackets) gives a smaller Series in that order. `.iloc[]` is always by position (0-based, stop excluded). *Py 17 → obj2[\"a\"] and obj2[[\"c\", \"a\"]].*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q03",
    "label": "3 · Filtering a Series  (Series)",
    "question": "Which pitchers had more than 8 strikeouts? Give their names only.",
    "code": "k[k > 8]\n#> Ava     9\n#> Cal    11\n#> dtype: int64\nk[k > 8].index.tolist()\n#> ['Ava', 'Cal']",
    "comment": "`k > 8` is a True/False Series; putting it in brackets keeps the True ones, labels and all (R: `k[k > 8]`). `.index` gives the labels; `.tolist()` turns them into a plain list. *Py 17 → More Series basics.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q04",
    "label": "4 · Index and Values  (Series)",
    "question": "What are the `.index` and `.values` of `k`, and what is the type of `.values`?",
    "code": "k.index\n#> Index(['Ava', 'Bea', 'Cal', 'Dee'], dtype='str')\nk.values\n#> array([ 9,  4, 11,  7])\ntype(k.values)\n#> <class 'numpy.ndarray'>",
    "comment": "A Series is a NumPy array (`.values`) plus labels (`.index`). So all NumPy math works on it, with labels kept. *Py 17 → .index, .values.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q05",
    "label": "5 · Counting Values  (Counting)",
    "question": "Create a Series `pitch` of the pitch types \"rise\", \"drop\", \"rise\", \"change\", \"rise\", \"drop\". How many of each type were thrown? What proportion were rise balls?",
    "code": "pitch = pd.Series([\"rise\", \"drop\", \"rise\", \"change\", \"rise\", \"drop\"])\npitch.value_counts()\n#> rise      3\n#> drop      2\n#> change    1\n#> Name: count, dtype: int64\npitch.value_counts(normalize=True)[\"rise\"]\n#> np.float64(0.5)",
    "comment": "`.value_counts()` is R's `table()`, sorted from most to least common. `normalize=True` gives proportions (R `prop.table(table(x))`): 3 of 6 = 0.5. *Py 17 → .value_counts().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q06",
    "label": "6 · Distinct Values  (Counting)",
    "question": "How many distinct pitch types are there, and what are they?",
    "code": "pitch.nunique()\n#> 3\npitch.unique()\n#> <StringArray>\n#> ['rise', 'drop', 'change']\n#> Length: 3, dtype: str",
    "comment": "`.unique()` returns them in order of first appearance (R `unique()`); `.nunique()` counts them. *Py 17 → Series basics.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q07",
    "label": "7 · From Codes  (Categoricals)",
    "question": "Survey answers were stored as codes 0 to 3 for the categories \"Never\", \"Sometimes\", \"Often\", \"Always\". Create an ordered Categorical from the codes 2, 0, 3, 3, 1, 2. You should assign it to a symbol.",
    "code": "ans = pd.Categorical.from_codes([2, 0, 3, 3, 1, 2],\n                                categories=[\"Never\", \"Sometimes\", \"Often\", \"Always\"],\n                                ordered=True)\nans\n#> ['Often', 'Never', 'Always', 'Always', 'Sometimes', 'Often']\n#> Categories (4, str): ['Never' < 'Sometimes' < 'Often' < 'Always']",
    "comment": "`from_codes` maps code 0 → first category, 1 → second, … (R's `factor(codes, levels = 0:3, labels = ...)`). `ordered=True` makes `<` meaningful, shown as `Never < Sometimes < ...`. *Py 17 → pd.Categorical.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q08",
    "label": "8 · Categories and Codes  (Categoricals)",
    "question": "Extract the categories and the codes of `ans`. What is the code for \"Always\"?",
    "code": "ans.categories\n#> Index(['Never', 'Sometimes', 'Often', 'Always'], dtype='str')\nans.codes\n#> array([2, 0, 3, 3, 1, 2], dtype=int8)\nlist(ans.categories).index(\"Always\")\n#> 3",
    "comment": "`.categories` = the levels; `.codes` = the integer stored for each value (R: `levels()` and `as.integer(f) - 1`). \"Always\" is code 3. *Py 17 → Working with a Categorical.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q09",
    "label": "9 · Comparisons  (Categoricals)",
    "question": "Which answers are at least \"Often\"? How many are there?",
    "code": "ans >= \"Often\"\n#> array([ True, False,  True,  True, False,  True])\n(ans >= \"Often\").sum()\n#> np.int64(4)",
    "comment": "Because it's **ordered**, comparisons follow the category order, not the alphabet (\"Always\" > \"Often\" even though A comes first). An unordered Categorical raises a `TypeError` for `>=`. *Py 17 → Working with a Categorical.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q10",
    "label": "10 · Assigning a New Value  (Categoricals)",
    "question": "Change the first answer to \"Never\", then try changing it to \"Rarely\". What happens?",
    "code": "ans[0] = \"Never\"\nans[:3]\n#> ['Never', 'Never', 'Always']\n#> Categories (4, str): ['Never' < 'Sometimes' < 'Often' < 'Always']\nans[0] = \"Rarely\"\n#> TypeError: Cannot setitem on a Categorical with a new category (Rarely), set the categories first",
    "comment": "You can only assign values that are already categories, like R factors (which give `NA` and a warning). Add it first with `.add_categories()` if needed. *Py 17 → Working with a Categorical.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q11",
    "label": "11 · Text to Category  (Categoricals)",
    "question": "Convert the Series `pitch` from the earlier subproblem to a categorical Series. What are its categories, and is it still a Series?",
    "code": "pitch_cat = pitch.astype(\"category\")\npitch_cat.cat.categories\n#> Index(['change', 'drop', 'rise'], dtype='str')\nisinstance(pitch_cat, pd.Series), isinstance(ans, pd.Series)\n#> (True, False)",
    "comment": "`.astype(\"category\")` keeps it a **Series** with a categorical dtype; categories are sorted alphabetically. Reach the categorical parts through `.cat`. A bare `pd.Categorical` (like `ans`) is **not** a Series. *Py 17 → A Categorical is not a Series.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q12",
    "label": "12 · A Roster  (DataFrames)",
    "question": "Create a DataFrame `roster` with columns `name` (\"Ava\", \"Bea\", \"Cal\", \"Dee\"), `position` (\"P\", \"C\", \"P\", \"SS\") and `avg` (0.210, 0.305, 0.198, 0.288). You should assign it to a symbol.",
    "code": "roster = pd.DataFrame({\"name\": [\"Ava\", \"Bea\", \"Cal\", \"Dee\"],\n                       \"position\": [\"P\", \"C\", \"P\", \"SS\"],\n                       \"avg\": [0.210, 0.305, 0.198, 0.288]})\nroster\n#>   name position    avg\n#> 0  Ava        P  0.210\n#> 1  Bea        C  0.305\n#> 2  Cal        P  0.198\n#> 3  Dee       SS  0.288",
    "comment": "A dict of equal-length lists: keys become column names, lists become columns (R `data.frame(name = ..., ...)`). Rows get labels 0–3. *Py 17 → pd.DataFrame({...}).*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q13",
    "label": "13 · Observations  (DataFrames)",
    "question": "How many observations and variables are in `roster`, and how many cells does it have?",
    "code": "roster.shape\n#> (4, 3)\nroster.size\n#> 12\nlen(roster)\n#> 4",
    "comment": "`.shape` = (rows, columns) as a tuple (R `dim()`). `.size` = rows × columns = 12 cells, **not** the number of rows. `len()` = number of rows (R `nrow()`). Attributes have no parentheses. *Py 17 → DataFrame attributes.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q14",
    "label": "14 · Column Types  (DataFrames)",
    "question": "What is the type of each column in `roster`?",
    "code": "roster.dtypes\n#> name            str\n#> position        str\n#> avg         float64\n#> dtype: object",
    "comment": "`.dtypes` lists one type per column (R `str()`): text columns show as `str` in pandas 3 (`object` in pandas 2), decimals as `float64`. *Py 17 → .dtypes.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q15",
    "label": "15 · Index and Columns  (DataFrames)",
    "question": "Extract the row labels and the column names of `roster`. Then make the `name` column the index.",
    "code": "roster.index\n#> RangeIndex(start=0, stop=4, step=1)\nroster.columns\n#> Index(['name', 'position', 'avg'], dtype='str')\nroster = roster.set_index(\"name\")\nroster\n#>      position    avg\n#> name\n#> Ava         P  0.210\n#> Bea         C  0.305\n#> Cal         P  0.198\n#> Dee        SS  0.288",
    "comment": "`.index` = row labels, `.columns` = column names (R `rownames()`, `names()`). `.set_index(\"name\")` moves a column into the index (like R row names) and returns a **new** DataFrame, so reassign it. *Py 17 → .index, .columns.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q16",
    "label": "16 · A Categorical Column  (DataFrames)",
    "question": "Make `position` an ordered categorical column with the order \"P\" < \"C\" < \"SS\" and sort the roster by it.",
    "code": "roster[\"position\"] = pd.Categorical(roster[\"position\"], categories=[\"P\", \"C\", \"SS\"], ordered=True)\nroster.dtypes\n#> position    category\n#> avg          float64\n#> dtype: object\nroster.sort_values(\"position\")\n#>      position    avg\n#> name\n#> Ava         P  0.210\n#> Cal         P  0.198\n#> Bea         C  0.305\n#> Dee        SS  0.288",
    "comment": "`pd.Categorical(values, categories=, ordered=True)` with your own order (R `factor(x, levels = ..., ordered = TRUE)`). Sorting then follows that order, not the alphabet. *Py 17 → Practice 3.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q17",
    "label": "17 · Loading mtcars  (mtcars)",
    "question": "Execute `sm.datasets.get_rdataset(\"mtcars\", \"datasets\").data` after `import statsmodels.api as sm` and assign the result to `mtcars`. How many observations are there and what are the first and last cars?",
    "code": "import statsmodels.api as sm\nmtcars = sm.datasets.get_rdataset(\"mtcars\", \"datasets\").data\nmtcars.shape\n#> (32, 11)\nmtcars.index[0], mtcars.index[-1]\n#> ('Mazda RX4', 'Volvo 142E')",
    "comment": "`get_rdataset(name, package)` downloads an R dataset (needs internet) and `.data` is the DataFrame; the car names become the index. 32 cars, 11 variables. *Py 17 → Loading mtcars.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q18",
    "label": "18 · Decimal Columns  (mtcars)",
    "question": "Which columns of `mtcars` are stored as floats?",
    "code": "mtcars.dtypes\n#> mpg     float64\n#> cyl       int64\n#> disp    float64\n#> hp        int64\n#> drat    float64\n#> wt      float64\n#> qsec    float64\n#> vs        int64\n#> am        int64\n#> gear      int64\n#> carb      int64\n#> dtype: object\nlist(mtcars.columns[mtcars.dtypes == \"float64\"])\n#> ['mpg', 'disp', 'drat', 'wt', 'qsec']",
    "comment": "Compare `.dtypes` to `\"float64\"` to get True/False per column, then use it to subset `.columns`. Whole-number columns (`cyl`, `hp`, …) are `int64`. *Py 17 → Practice 4.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q19",
    "label": "19 · One Column as a Series  (mtcars)",
    "question": "Extract the `mpg` column. What type is it, and what is the mpg of the \"Datsun 710\"?",
    "code": "mpg = mtcars[\"mpg\"]\ntype(mpg)\n#> <class 'pandas.Series'>\nmpg[\"Datsun 710\"]\n#> np.float64(22.8)",
    "comment": "One column of a DataFrame is a **Series** whose index is the DataFrame's index, so you can look up a car by name. *Py 17 → DataFrame basics.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-17-q20",
    "label": "20 · Counting Cylinders  (mtcars)",
    "question": "How many cars have 4, 6 and 8 cylinders? Sort the answer by the number of cylinders.",
    "code": "mtcars[\"cyl\"].value_counts()\n#> cyl\n#> 8    14\n#> 4    11\n#> 6     7\n#> Name: count, dtype: int64\nmtcars[\"cyl\"].value_counts().sort_index()\n#> cyl\n#> 4    11\n#> 6     7\n#> 8    14\n#> Name: count, dtype: int64",
    "comment": "`.value_counts()` sorts by count; `.sort_index()` re-sorts by the values themselves (4, 6, 8). R: `table(mtcars$cyl)`. *Py 17 → .value_counts().*",
    "key": false,
    "lang": "python",
    "hide": true
   }
  ]
 },
 "quiz-18": {
  "type": "quiz",
  "num": "18",
  "title": "Py 18 quiz: More pandas on the tips data: .loc / .iloc, new columns, summaries, apply and text",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "pandas",
   "read_csv",
   "tips",
   "attributes",
   "shape",
   "size",
   "loc",
   "iloc",
   "boolean subsetting",
   "new column",
   "value_counts",
   "argmax"
  ],
  "pdfs": [],
  "notes": "**20 questions on everything in Py 18, written the way his homework is (HW 4 – HW 6): numbered parts under section headings, each building on the one before.** Write your own answer in a `{python}` chunk first, run it, then click **Show answer** to check the code, the real output (every answer was run) and why it works. Questions also show up in **Self-test**.\n\n**Sections:** Top-level Structure (8 points) · Subsetting (10 points) · New Columns (8 points) · Summaries and apply (8 points) · Text and Categories (6 points)\n\nFirst, execute this\n\n```{python}\nimport pandas as pd\nimport numpy as np\ntips = pd.read_csv(\"https://tinyurl.com/5206tips\")\n```\n\nwhich has 244 restaurant bills: the total bill, the tip, whether the party included a smoker, the day, the time and the party size.",
  "takeaways": [],
  "updatedAt": "2026-12-14T17:00:00Z",
  "chunks": [
   {
    "id": "quiz-18-q01",
    "label": "1 · Observations  (Top-level Structure)",
    "question": "How many observations and variables are there in `tips`, and what are the names of the variables?",
    "code": "tips.shape\n#> (244, 6)\ntips.columns.tolist()\n#> ['total_bill', 'tip', 'smoker', 'day', 'time', 'size']",
    "comment": "`.shape` is (rows, columns). 244 bills, 6 variables. *Py 18 → Attributes.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q02",
    "label": "2 · Types  (Top-level Structure)",
    "question": "What are the types of each field in `tips`?",
    "code": "tips.dtypes\n#> total_bill    float64\n#> tip           float64\n#> smoker            str\n#> day               str\n#> time              str\n#> size            int64\n#> dtype: object",
    "comment": "Numbers with decimals are `float64`, whole numbers `int64`, text `str` (pandas 3; `object` in pandas 2). HW 6 opens with this question on another dataset. *Py 18 → .dtypes.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q03",
    "label": "3 · Missing Values  (Top-level Structure)",
    "question": "How many values are missing on each of the variables in `tips`?",
    "code": "tips.isna().sum()\n#> total_bill    0\n#> tip           0\n#> smoker        0\n#> day           0\n#> time          0\n#> size          0\n#> dtype: int64",
    "comment": "`.isna()` gives True/False for every cell; `.sum()` adds each column (True = 1). None missing here. HW 4 asks exactly this. *Py 18 → .isna().sum().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q04",
    "label": "4 · The size Column  (Top-level Structure)",
    "question": "What does `tips.size` return, and why isn't it the party sizes? How do you get the party-size column?",
    "code": "tips.size\n#> 1464\ntips[\"size\"].head(3)\n#> 0    2\n#> 1    3\n#> 2    3\n#> Name: size, dtype: int64",
    "comment": "`.size` is a DataFrame **attribute** (rows × columns = 1,464 cells), so dot access finds the attribute, not the column. Use brackets for any column whose name clashes with a method or attribute (`size`, `count`, `mean`…). *Py 18 → tips.size is not the size column.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q05",
    "label": "5 · Big Tips  (Subsetting)",
    "question": "Which bills had a tip greater than $6? Show only the `total_bill`, `tip` and `day` of those rows.",
    "code": "tips.loc[tips.tip > 6, [\"total_bill\", \"tip\", \"day\"]]\n#>      total_bill    tip   day\n#> 23        39.42   7.58   Sat\n#> 59        48.27   6.73   Sat\n#> 141       34.30   6.70  Thur\n#> 170       50.81  10.00   Sat\n#> 183       23.17   6.50   Sun\n#> 212       48.33   9.00   Sat\n#> 214       28.17   6.50   Sat",
    "comment": "`.loc[rows, columns]`: a True/False condition for the rows, a list of names for the columns. R: `tips[tips$tip > 6, c(\"total_bill\", \"tip\", \"day\")]`. *Py 18 → .loc[condition].*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q06",
    "label": "6 · Two Conditions  (Subsetting)",
    "question": "How many Saturday dinners had a party of 4 or more?",
    "code": "mask = (tips.day == \"Sat\") & (tips[\"size\"] >= 4)\nmask.sum()\n#> np.int64(14)\nlen(tips.loc[mask])\n#> 14",
    "comment": "Combine conditions with `&` (and), `|` (or), `~` (not), and wrap **each** condition in parentheses, because `&` binds tighter than `==`. `and`/`or` don't work on columns. *Py 18 → Practice 1.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q07",
    "label": "7 · By Position  (Subsetting)",
    "question": "Extract rows 10 through 14 and the first three columns by position. Then extract the same rows with `.loc`. Why are the row ranges written differently?",
    "code": "tips.iloc[10:15, 0:3]\n#>     total_bill   tip smoker\n#> 10       10.27  1.71     No\n#> 11       35.26  5.00     No\n#> 12       15.42  1.57     No\n#> 13       18.43  3.00     No\n#> 14       14.83  3.02     No\ntips.loc[10:14, [\"total_bill\", \"tip\", \"smoker\"]]\n#>     total_bill   tip smoker\n#> 10       10.27  1.71     No\n#> 11       35.26  5.00     No\n#> 12       15.42  1.57     No\n#> 13       18.43  3.00     No\n#> 14       14.83  3.02     No",
    "comment": "`.iloc` slices are positions and **exclude** the end (10:15 = 10–14). `.loc` slices are labels and **include** the end (10:14). Here the labels are 0, 1, 2… so they line up; after filtering or sorting they won't. *Py 18 → .iloc; Practice 4.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q08",
    "label": "8 · One Column or Several  (Subsetting)",
    "question": "What is the type of `tips[\"tip\"]` and of `tips[[\"tip\"]]`?",
    "code": "type(tips[\"tip\"])\n#> <class 'pandas.Series'>\ntype(tips[[\"tip\"]])\n#> <class 'pandas.DataFrame'>\ntips[[\"tip\"]].shape\n#> (244, 1)",
    "comment": "Single brackets with one name → a **Series**. Double brackets (a list of names) → a **DataFrame**, even with one name. Some functions need one or the other (scikit-learn wants a DataFrame of predictors). *Py 18 → Columns by name.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q09",
    "label": "9 · Largest Bill  (Subsetting)",
    "question": "What is the largest total bill, and on which day and at which time was it?",
    "code": "tips.total_bill.max()\n#> np.float64(50.81)\ni = tips.total_bill.idxmax()\ni\n#> 170\ntips.loc[i, [\"day\", \"time\"]]\n#> day        Sat\n#> time    Dinner\n#> Name: 170, dtype: str",
    "comment": "`.max()` gives the value; `.idxmax()` gives the **row label** of the max (R `which.max`), which you then use in `.loc`. `.argmax()` gives the position instead; same number here since labels = positions. *Py 18 → .argmax(), .max().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q10",
    "label": "10 · Tip Percentage  (New Columns)",
    "question": "Create a new column within `tips` called `tip_pct` that is the tip as a percentage of the bill **before** the tip, that is, 100 × tip / (total_bill − tip). What is its mean?",
    "code": "tips[\"tip_pct\"] = 100 * tips.tip / (tips.total_bill - tips.tip)\ntips.tip_pct.mean()\n#> np.float64(20.212349241525445)\ntips.tip_pct.describe()\n#> count    244.000000\n#> mean      20.212349\n#> std       16.338471\n#> min        3.695515\n#> 25%       14.827393\n#> 50%       18.310994\n#> 75%       23.682130\n#> max      245.238095\n#> Name: tip_pct, dtype: float64",
    "comment": "Assigning to a new name in brackets creates the column (R `tips$tip_pct <- ...`). Arithmetic on columns is element by element. New columns must be made with brackets: `tips.tip_pct = ...` does **not** create a column. *Py 18 → A new column.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q11",
    "label": "11 · The Most Generous Bill  (New Columns)",
    "question": "Which bill had the highest tip percentage? Show the whole row. Is it believable?",
    "code": "tips.loc[tips.tip_pct.idxmax()]\n#> total_bill          7.25\n#> tip                 5.15\n#> smoker               Yes\n#> day                  Sun\n#> time              Dinner\n#> size                   2\n#> tip_pct       245.238095\n#> Name: 172, dtype: object",
    "comment": "A \\$5.15 tip on a \\$7.25 bill = 245%: an outlier (maybe a data-entry error or a minimum tip). One reason to report medians too. *Py 18 → Practice 2.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q12",
    "label": "12 · Correlation  (New Columns)",
    "question": "What is the correlation between the total bill and the tip?",
    "code": "tips.total_bill.corr(tips.tip)\n#> np.float64(0.6757341092113641)\ntips[[\"total_bill\", \"tip\", \"size\"]].corr().round(3)\n#>             total_bill    tip   size\n#> total_bill       1.000  0.676  0.598\n#> tip              0.676  1.000  0.489\n#> size             0.598  0.489  1.000",
    "comment": "`a.corr(b)` for two columns (R `cor(a, b)`); `.corr()` on a DataFrame gives the whole matrix. 0.68: bigger bills, bigger tips. HW 4 asks this for GDP vs GDI. *Py 18 → .corr().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q13",
    "label": "13 · Per Person  (New Columns)",
    "question": "Create a column `per_person` with the bill divided by the party size, and report the five-number summary of it.",
    "code": "tips[\"per_person\"] = tips.total_bill / tips[\"size\"]\ntips.per_person.quantile([0, 0.25, 0.5, 0.75, 1]).round(2)\n#> 0.00     2.88\n#> 0.25     5.80\n#> 0.50     7.26\n#> 0.75     9.39\n#> 1.00    20.27\n#> Name: per_person, dtype: float64",
    "comment": "`.quantile(list)` returns several quantiles at once (R `quantile(x, c(...))`); 0 and 1 are min and max. Note `tips[\"size\"]`, not `tips.size`. *Py 18 → Functions on a column.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q14",
    "label": "14 · Describe  (Summaries and apply)",
    "question": "Get a summary of every numeric column of `tips`, rounded to two decimals. How does it differ from R's `summary()`?",
    "code": "tips.describe().round(2)\n#>        total_bill     tip    size  tip_pct  per_person\n#> count      244.00  244.00  244.00   244.00      244.00\n#> mean        19.79    3.00    2.57    20.21        7.89\n#> std          8.90    1.38    0.95    16.34        2.91\n#> min          3.07    1.00    1.00     3.70        2.88\n#> 25%         13.35    2.00    2.00    14.83        5.80\n#> 50%         17.80    2.90    2.00    18.31        7.26\n#> 75%         24.13    3.56    3.00    23.68        9.39\n#> max         50.81   10.00    6.00   245.24       20.27",
    "comment": "`.describe()` gives count, mean, std, min, quartiles, max for numeric columns. R's `summary()` has no std and no count, and also summarizes factors. `include=\"all\"` adds the text columns. *Py 18 → .describe().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q15",
    "label": "15 · Range of Each Column  (Summaries and apply)",
    "question": "Use `.apply()` to compute the range (max minus min) of `total_bill`, `tip` and `size`.",
    "code": "tips[[\"total_bill\", \"tip\", \"size\"]].apply(lambda x: x.max() - x.min())\n#> total_bill    47.74\n#> tip            9.00\n#> size           5.00\n#> dtype: float64",
    "comment": "`.apply(f)` runs `f` on each **column** (default `axis=0`), like R `apply(df, 2, f)`. `lambda x: ...` is a one-line function; `x` is one column (a Series). *Py 18 → apply(f, axis=0).*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q16",
    "label": "16 · Row by Row  (Summaries and apply)",
    "question": "Use `.apply()` with `axis=1` to create a column `big_table` that is True when a party has more than 4 people **and** the bill is over $30. How many big tables are there?",
    "code": "tips[\"big_table\"] = tips.apply(lambda r: r[\"size\"] > 4 and r[\"total_bill\"] > 30, axis=1)\ntips.big_table.sum()\n#> np.int64(4)\n((tips[\"size\"] > 4) & (tips.total_bill > 30)).sum()\n#> np.int64(4)",
    "comment": "`axis=1` passes **one row at a time** (a Series indexed by column names), so `and` works there. The vectorized version (last line) gives the same answer and is much faster; use `apply(axis=1)` only when there's no column-wise way. *Py 18 → apply(f, axis=1).*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q17",
    "label": "17 · Weekend Check  (Text and Categories)",
    "question": "Does any day in `tips` contain the letter \"S\"? How many bills were on a day containing \"S\"?",
    "code": "tips.day.str.contains(\"S\").any()\n#> np.True_\ntips.day.str.contains(\"S\").sum()\n#> np.int64(163)\ntips.day.unique()\n#> <StringArray>\n#> ['Sun', 'Sat', 'Thur', 'Fri']\n#> Length: 4, dtype: str",
    "comment": "String methods on a column go through `.str` (R `grepl(\"S\", tips$day)`). `.any()` = is at least one True; `.sum()` counts them. \"S\" matches Sat and Sun: 163 weekend bills. *Py 18 → Text columns.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q18",
    "label": "18 · Upper Case  (Text and Categories)",
    "question": "Create the uppercase version of `time` and the number of characters in each `day` value, for the first 3 rows.",
    "code": "tips.time.str.upper().head(3)\n#> 0    DINNER\n#> 1    DINNER\n#> 2    DINNER\n#> Name: time, dtype: str\ntips.day.str.len().head(3)\n#> 0    3\n#> 1    3\n#> 2    3\n#> Name: day, dtype: int64",
    "comment": "`.str.upper()`, `.str.len()` work element by element (R `toupper`, `nchar`). Without `.str`, `tips.time.upper()` is an `AttributeError`. *Py 18 → Text columns.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q19",
    "label": "19 · Ordered Days  (Text and Categories)",
    "question": "Convert `day` to an ordered categorical with the order Thur < Fri < Sat < Sun. Then count bills by day in that order.",
    "code": "from pandas.api.types import CategoricalDtype\nday_type = CategoricalDtype([\"Thur\", \"Fri\", \"Sat\", \"Sun\"], ordered=True)\ntips[\"day\"] = tips.day.astype(day_type)\ntips.day.value_counts(sort=False)\n#> day\n#> Thur    62\n#> Fri     19\n#> Sat     87\n#> Sun     76\n#> Name: count, dtype: int64",
    "comment": "Make the type once with `CategoricalDtype(categories, ordered=True)`, then `.astype()` the column (R `factor(day, levels = ..., ordered = TRUE)`). `sort=False` keeps the category order instead of sorting by count. Plots and groupbys now use this order too. *Py 18 → Ordered days.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-18-q20",
    "label": "20 · Lunch vs Dinner  (Text and Categories)",
    "question": "What is the average tip percentage at lunch versus dinner?",
    "code": "tips.groupby(\"time\")[\"tip_pct\"].mean()\n#> time\n#> Dinner    20.327799\n#> Lunch     19.913537\n#> Name: tip_pct, dtype: float64",
    "comment": "`.groupby(\"time\")[\"tip_pct\"].mean()`: split by time, average each group (R `tapply(tips$tip_pct, tips$time, mean)`). Dinner is a little higher (20.3% vs 19.9%), but the 245% outlier is a Sunday dinner, which pulls the dinner mean up: tiny difference, no real story. *Py 18 → Beyond the slides: .groupby(); Practice 3.*",
    "key": false,
    "lang": "python",
    "hide": true
   }
  ]
 },
 "quiz-19": {
  "type": "quiz",
  "num": "19",
  "title": "Py 19 quiz: Visualization in Python: plotnine, seaborn + matplotlib, and pandas plots",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "plotnine",
   "ggplot",
   "aes",
   "geom_point",
   "geom_histogram",
   "facet_wrap",
   "fill",
   "seaborn",
   "matplotlib",
   "plt.subplots",
   "ax=",
   "hue"
  ],
  "pdfs": [],
  "notes": "**20 questions on everything in Py 19, written the way his homework is (HW 4 – HW 6): numbered parts under section headings, each building on the one before.** Write your own answer in a `{python}` chunk first, run it, then click **Show answer** to check the code, the real output (every answer was run) and why it works. Questions also show up in **Self-test**.\n\n**Sections:** The Data (4 points) · plotnine (16 points) · seaborn and matplotlib (12 points) · pandas plots (8 points) · Interpretation (4 points)\n\nFirst, execute this\n\n```{python}\nimport pandas as pd\nimport plotnine as p9\nimport seaborn as sns\nimport matplotlib.pyplot as plt\ntips = pd.read_csv(\"https://tinyurl.com/5206tips\")\npenguins = sns.load_dataset(\"penguins\")\n```\n\nwhich gives you the restaurant tips data from Lecture 18 and the Palmer penguins data (344 penguins on three islands).",
  "takeaways": [],
  "updatedAt": "2026-12-14T17:00:00Z",
  "chunks": [
   {
    "id": "quiz-19-q01",
    "label": "1 · Penguin Structure  (The Data)",
    "question": "How many penguins are there, and how many values are missing on each variable of `penguins`?",
    "code": "penguins.shape\n#> (344, 7)\npenguins.isna().sum()\n#> species               0\n#> island                0\n#> bill_length_mm        2\n#> bill_depth_mm         2\n#> flipper_length_mm     2\n#> body_mass_g           2\n#> sex                  11\n#> dtype: int64",
    "comment": "Check missing values **before** plotting: plotnine and seaborn silently drop rows with NaN in the plotted columns (plotnine prints a warning). 2 penguins have no measurements, 11 have no sex. *Py 18 → .isna().sum(); Py 19 → penguins.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q02",
    "label": "2 · Penguins per Island  (The Data)",
    "question": "How many penguins of each species were measured on each island?",
    "code": "pd.crosstab(penguins.island, penguins.species)\n#> species    Adelie  Chinstrap  Gentoo\n#> island\n#> Biscoe         44          0     124\n#> Dream          56         68       0\n#> Torgersen      52          0       0",
    "comment": "A two-way count table (R `table(island, species)`). Torgersen only has Adelie; Biscoe has Adelie and Gentoo; Dream has Adelie and Chinstrap. Worth knowing before you color plots by species. *Py 21 → crosstab.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q03",
    "label": "3 · A Scatterplot  (plotnine)",
    "question": "Using plotnine, create a scatterplot with the total bill on the horizontal axis and the tip on the vertical axis.",
    "code": "(p9.ggplot(tips, p9.aes(x=\"total_bill\", y=\"tip\"))\n + p9.geom_point())",
    "comment": "Same grammar as ggplot2, three differences: functions start with `p9.`, column names are **quoted strings** in `aes()`, and a multi-line plot is wrapped in **parentheses** so the `+` at the start of a line is allowed. R: `ggplot(tips, aes(total_bill, tip)) + geom_point()`. *Py 19 → plotnine.*\n\n[![Plot for question 3](files/plots/quiz19-q03.png)](files/plots/quiz19-q03.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q04",
    "label": "4 · Color by Group  (plotnine)",
    "question": "Color the points of the previous plot by whether the party had a smoker, and add the axis labels \"Total bill ($)\" and \"Tip ($)\".",
    "code": "(p9.ggplot(tips, p9.aes(x=\"total_bill\", y=\"tip\", color=\"smoker\"))\n + p9.geom_point()\n + p9.labs(x=\"Total bill ($)\", y=\"Tip ($)\", color=\"Smoker\"))",
    "comment": "Map a column to `color` inside `aes()` and plotnine makes the legend. `p9.labs()` sets axis and legend titles. *Py 19 → Beyond the slides: color and labels.*\n\n[![Plot for question 4](files/plots/quiz19-q04.png)](files/plots/quiz19-q04.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q05",
    "label": "5 · A Fitted Line  (plotnine)",
    "question": "Add a straight regression line to the scatterplot of tip against total bill.",
    "code": "(p9.ggplot(tips, p9.aes(x=\"total_bill\", y=\"tip\"))\n + p9.geom_point(alpha=0.5)\n + p9.geom_smooth(method=\"lm\"))",
    "comment": "`geom_smooth(method=\"lm\")` adds the least-squares line with a confidence band, as in R. `alpha=0.5` makes overlapping points visible. *Py 19 → plotnine.*\n\n[![Plot for question 5](files/plots/quiz19-q05.png)](files/plots/quiz19-q05.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q06",
    "label": "6 · A Histogram With Facets  (plotnine)",
    "question": "Using plotnine, create a histogram of the total bill with bins $5 wide, with a separate panel for each day.",
    "code": "(p9.ggplot(tips, p9.aes(x=\"total_bill\"))\n + p9.geom_histogram(binwidth=5)\n + p9.facet_wrap(\"day\"))",
    "comment": "`facet_wrap(\"day\")` takes the column name as a string (R: `facet_wrap(~ day)`). The panels come out alphabetical (Fri, Sat, Sun, Thur); make `day` an ordered categorical first to fix the order (next question). *Py 19 → Drunk driving step 2.*\n\n[![Plot for question 6](files/plots/quiz19-q06.png)](files/plots/quiz19-q06.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q07",
    "label": "7 · Ordered Panels  (plotnine)",
    "question": "Make `day` an ordered categorical (Thur < Fri < Sat < Sun) and draw boxplots of the tip by day.",
    "code": "from pandas.api.types import CategoricalDtype\ntips[\"day\"] = tips.day.astype(CategoricalDtype([\"Thur\", \"Fri\", \"Sat\", \"Sun\"], ordered=True))\n(p9.ggplot(tips, p9.aes(x=\"day\", y=\"tip\"))\n + p9.geom_boxplot())",
    "comment": "Plots follow the category order, so recode first, then plot. Same idea as `factor(levels=)` in R. *Py 18 → Ordered days; Py 19 → Practice 2.*\n\n[![Plot for question 7](files/plots/quiz19-q07.png)](files/plots/quiz19-q07.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q08",
    "label": "8 · A Bar Chart  (plotnine)",
    "question": "Using plotnine, create a bar chart of the number of bills by day, with the bars filled by time (Lunch or Dinner).",
    "code": "(p9.ggplot(tips, p9.aes(x=\"day\", fill=\"time\"))\n + p9.geom_bar())",
    "comment": "`geom_bar()` counts rows for you (R's `geom_bar()`); `fill` splits each bar by a second variable (stacked). Thursday is mostly lunch, the weekend is all dinner. *Py 19 → plotnine.*\n\n[![Plot for question 8](files/plots/quiz19-q08.png)](files/plots/quiz19-q08.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q09",
    "label": "9 · Penguin Bills  (plotnine)",
    "question": "Using plotnine, plot bill length (x) against bill depth (y) for the penguins, colored by species.",
    "code": "(p9.ggplot(penguins.dropna(subset=[\"bill_length_mm\", \"bill_depth_mm\"]),\n           p9.aes(x=\"bill_length_mm\", y=\"bill_depth_mm\", color=\"species\"))\n + p9.geom_point())",
    "comment": "Dropping the 2 rows with missing bills first avoids plotnine's \"Removed 2 rows\" warning. Within each species, longer bills go with deeper bills, but pooled together the relationship looks negative (Simpson's paradox): that's why you color by group. *Py 19 → Practice 4.*\n\n[![Plot for question 9](files/plots/quiz19-q09.png)](files/plots/quiz19-q09.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q10",
    "label": "10 · Saving a Plot  (plotnine)",
    "question": "Assign the previous plot to a symbol `g` and save it to a file `bills.png` that is 6 inches wide and 4 inches tall.",
    "code": "g = (p9.ggplot(penguins.dropna(subset=[\"bill_length_mm\"]),\n               p9.aes(x=\"bill_length_mm\", y=\"bill_depth_mm\", color=\"species\"))\n     + p9.geom_point())\ng.save(\"bills.png\", width=6, height=4, verbose=False)\nimport os\nos.path.exists(\"bills.png\")\n#> True",
    "comment": "`g.save(file, width=, height=)` is R's `ggsave()`. In R Markdown you usually just print `g` and the PDF gets the image. *Py 19 → plotnine.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q11",
    "label": "11 · A Seaborn Scatterplot  (seaborn and matplotlib)",
    "question": "Using seaborn, create a scatterplot of tip against total bill with the points colored by `time`.",
    "code": "sns.scatterplot(data=tips, x=\"total_bill\", y=\"tip\", hue=\"time\")\nplt.show()",
    "comment": "seaborn functions take `data=`, `x=`, `y=` and `hue=` (seaborn's word for color by group). seaborn draws onto matplotlib; `plt.show()` displays it and keeps the `<Axes>` text out of your PDF. *Py 19 → Practice 1.*\n\n[![Plot for question 11](files/plots/quiz19-q11.png)](files/plots/quiz19-q11.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q12",
    "label": "12 · A Seaborn Boxplot  (seaborn and matplotlib)",
    "question": "Using seaborn, create boxplots of flipper length by species.",
    "code": "sns.boxplot(data=penguins, x=\"species\", y=\"flipper_length_mm\")\nplt.show()",
    "comment": "One box per value of `x`. Gentoo flippers are clearly longest. seaborn drops the missing values silently. *Py 19 → seaborn.*\n\n[![Plot for question 12](files/plots/quiz19-q12.png)](files/plots/quiz19-q12.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q13",
    "label": "13 · Side by Side  (seaborn and matplotlib)",
    "question": "Create a figure with two plots side by side: on the left a histogram of `tip` and on the right a boxplot of `tip` by `smoker`, both with seaborn.",
    "code": "fig, axs = plt.subplots(1, 2, figsize=(9, 3.5))\nsns.histplot(data=tips, x=\"tip\", ax=axs[0])\nsns.boxplot(data=tips, x=\"smoker\", y=\"tip\", ax=axs[1])\nplt.tight_layout()\nplt.show()",
    "comment": "`plt.subplots(1, 2)` makes a figure with 1 row and 2 panels and returns the figure and an array of axes; pass `ax=axs[0]` / `ax=axs[1]` to each seaborn call (R: `par(mfrow = c(1, 2))`). `tight_layout()` stops labels overlapping. *Py 19 → Two seaborn plots side by side.*\n\n[![Plot for question 13](files/plots/quiz19-q13.png)](files/plots/quiz19-q13.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q14",
    "label": "14 · Titles With matplotlib  (seaborn and matplotlib)",
    "question": "Give the left panel of the previous figure the title \"Tips\" and the right panel the title \"Tips by smoker\".",
    "code": "fig, axs = plt.subplots(1, 2, figsize=(9, 3.5))\nsns.histplot(data=tips, x=\"tip\", ax=axs[0])\naxs[0].set_title(\"Tips\")\nsns.boxplot(data=tips, x=\"smoker\", y=\"tip\", ax=axs[1])\naxs[1].set_title(\"Tips by smoker\")\nplt.tight_layout()\nplt.show()",
    "comment": "seaborn draws; matplotlib controls the frame: `ax.set_title()`, `ax.set_xlabel()`, `ax.set_ylabel()`. *Py 19 → matplotlib.pyplot vs seaborn.*\n\n[![Plot for question 14](files/plots/quiz19-q14.png)](files/plots/quiz19-q14.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q15",
    "label": "15 · A Density Plot  (pandas plots)",
    "question": "Using pandas' own plotting, draw a density plot of the total bill.",
    "code": "tips.total_bill.plot.density()\nplt.show()",
    "comment": "Every Series has `.plot.density()`, `.plot.hist()`, `.plot.box()`… (R `plot(density(x))`). Quick looks with no extra library; pandas uses matplotlib underneath (and scipy for the density). *Py 19 → pandas' own plots.*\n\n[![Plot for question 15](files/plots/quiz19-q15.png)](files/plots/quiz19-q15.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q16",
    "label": "16 · A Bar Chart From Counts  (pandas plots)",
    "question": "Using pandas, make a bar chart of the number of penguins per island.",
    "code": "penguins.island.value_counts().plot.bar()\nplt.show()",
    "comment": "Count first with `.value_counts()`, then `.plot.bar()` draws one bar per index label (R `barplot(table(x))`). *Py 19 → pandas' own plots.*\n\n[![Plot for question 16](files/plots/quiz19-q16.png)](files/plots/quiz19-q16.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q17",
    "label": "17 · A Scatterplot From a DataFrame  (pandas plots)",
    "question": "Using pandas, make a scatterplot of body mass (y) against flipper length (x).",
    "code": "penguins.plot.scatter(x=\"flipper_length_mm\", y=\"body_mass_g\")\nplt.show()",
    "comment": "On a DataFrame, `.plot.scatter(x=, y=)` takes column names. Used in Py 22 for mean rating by year. *Py 19 → pandas' own plots.*\n\n[![Plot for question 17](files/plots/quiz19-q17.png)](files/plots/quiz19-q17.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q18",
    "label": "18 · Two pandas Plots Side by Side  (pandas plots)",
    "question": "Put a pandas histogram of `bill_length_mm` and a pandas boxplot of it side by side.",
    "code": "fig, axs = plt.subplots(1, 2, figsize=(9, 3.5))\npenguins.bill_length_mm.plot.hist(ax=axs[0])\npenguins.bill_length_mm.plot.box(ax=axs[1])\nplt.tight_layout()\nplt.show()",
    "comment": "pandas plot methods also take `ax=`, so the same `plt.subplots` trick works. *Py 19 → Practice 3.*\n\n[![Plot for question 18](files/plots/quiz19-q18.png)](files/plots/quiz19-q18.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q19",
    "label": "19 · Which Library?  (Interpretation)",
    "question": "You need a faceted plot with a legend and a fitted line for each group. Which of plotnine, seaborn and pandas would you reach for first, and why?",
    "code": "(p9.ggplot(penguins.dropna(subset=[\"flipper_length_mm\", \"body_mass_g\", \"sex\"]),\n           p9.aes(x=\"flipper_length_mm\", y=\"body_mass_g\", color=\"species\"))\n + p9.geom_point(alpha=0.5)\n + p9.geom_smooth(method=\"lm\", se=False)\n + p9.facet_wrap(\"sex\"))",
    "comment": "plotnine: facets, legends and one fitted line per color group come from the grammar, exactly as in ggplot2. seaborn can do it too (`sns.lmplot(..., hue=, col=)`), pandas plots can't easily. Drop the rows with missing `sex` first, or plotnine gives them a third panel labeled \"nan\". *Py 19 → plotnine.*\n\n[![Plot for question 19](files/plots/quiz19-q19.png)](files/plots/quiz19-q19.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-19-q20",
    "label": "20 · Reading a Plot  (Interpretation)",
    "question": "From a plot of tip against total bill, does the spread of the tips stay the same as the bill grows? Support your answer with numbers.",
    "code": "tips[\"bill_group\"] = pd.cut(tips.total_bill, [0, 15, 25, 60])\ntips.groupby(\"bill_group\", observed=True).tip.std().round(2)\n#> bill_group\n#> (0, 15]     0.73\n#> (15, 25]    0.94\n#> (25, 60]    1.72\n#> Name: tip, dtype: float64",
    "comment": "No: the tips fan out for bigger bills (SD grows from about \\$0.8 to \\$1.8). `pd.cut()` bins a number into intervals (R `cut()`). This \"fanning out\" matters for regression (non-constant variance). *Py 19 + Py 21 → groupby.*",
    "key": false,
    "lang": "python",
    "hide": true
   }
  ]
 },
 "quiz-20": {
  "type": "quiz",
  "num": "20",
  "title": "Py 20 quiz: Control flow: for loops, if / elif / else, break / continue, try / except and functions",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "for loop",
   "range",
   "len",
   "enumerate",
   "zip",
   "dict.items",
   "keys",
   "append",
   "accumulator",
   "assert",
   "if",
   "elif"
  ],
  "pdfs": [],
  "notes": "**20 questions on everything in Py 20, written the way his homework is (HW 4 – HW 6): numbered parts under section headings, each building on the one before.** Write your own answer in a `{python}` chunk first, run it, then click **Show answer** to check the code, the real output (every answer was run) and why it works. Questions also show up in **Self-test**.\n\n**Sections:** Loops (12 points) · Conditionals (12 points) · break and continue (6 points) · Errors and Functions (10 points)\n\nYou should create Python chunks below (no R) to answer each of the following questions. Some questions use the tips data:\n\n```{python}\nimport pandas as pd\ntips = pd.read_csv(\"https://tinyurl.com/5206tips\")\n```",
  "takeaways": [],
  "updatedAt": "2026-12-14T17:00:00Z",
  "chunks": [
   {
    "id": "quiz-20-q01",
    "label": "1 · Squares  (Loops)",
    "question": "Write a `for` loop that prints the square of each number from 1 to 5.",
    "code": "for i in range(1, 6):\n    print(i ** 2)\n#> 1\n#> 4\n#> 9\n#> 16\n#> 25",
    "comment": "`range(1, 6)` gives 1, 2, 3, 4, 5 (stop excluded; R `1:5`). The line ends in `:` and the body is indented. *Py 20 → The for loop.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q02",
    "label": "2 · Keeping Results  (Loops)",
    "question": "Use a `for` loop to create a list `squares` that contains the squares of the numbers from 1 to 10. You should assign it to a symbol.",
    "code": "squares = []\nfor i in range(1, 11):\n    squares.append(i ** 2)\nsquares\n#> [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]\n[i ** 2 for i in range(1, 11)]\n#> [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]",
    "comment": "Start with an empty list **outside** the loop and `.append()` inside it (R: `out <- c(); out <- c(out, ...)`, or preallocate). The last line is a **list comprehension**: the same loop in one line. *Py 20 → Keeping results.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q03",
    "label": "3 · An Accumulator  (Loops)",
    "question": "Without using `sum()`, use a loop to add up all the tips in `tips`. Check your answer against `tips.tip.sum()`.",
    "code": "total = 0\nfor t in tips.tip:\n    total += t\nround(total, 2)\n#> 731.58\nround(tips.tip.sum(), 2)\n#> np.float64(731.58)",
    "comment": "Start at 0 before the loop; `total += t` is short for `total = total + t`. Looping over a Series gives its **values**. (Floating-point sums can differ in the last digit, so round before comparing.) *Py 20 → Adding things up in a loop.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q04",
    "label": "4 · Position and Value  (Loops)",
    "question": "For the list `lineup = [\"Ava\", \"Bea\", \"Cal\"]`, print each player with her batting position, starting from 1, like `1 Ava`.",
    "code": "lineup = [\"Ava\", \"Bea\", \"Cal\"]\nfor i, name in enumerate(lineup, start=1):\n    print(i, name)\n#> 1 Ava\n#> 2 Bea\n#> 3 Cal",
    "comment": "`enumerate()` gives (position, value) pairs; unpack them into two loop variables. `start=1` counts from 1 instead of 0. Cleaner than `for i in range(len(lineup))`. *Py 20 → enumerate().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q05",
    "label": "5 · Looping Over a Dictionary  (Loops)",
    "question": "For the dictionary `era = {\"Ava\": 2.10, \"Bea\": 3.45, \"Cal\": 1.88}`, print each pitcher and her ERA, and find the pitcher with the lowest ERA using a loop.",
    "code": "era = {\"Ava\": 2.10, \"Bea\": 3.45, \"Cal\": 1.88}\nfor name, value in era.items():\n    print(name, value)\n#> Ava 2.1\n#> Bea 3.45\n#> Cal 1.88\nbest = None\nfor name, value in era.items():\n    if best is None or value < era[best]:\n        best = name\nbest\n#> 'Cal'\nmin(era, key=era.get)\n#> 'Cal'",
    "comment": "Looping over a dict directly gives the **keys**; `.items()` gives (key, value) pairs. The \"best so far\" pattern starts at `None` and updates when it finds something better. `min(era, key=era.get)` does it in one line. *Py 20 → Looping over a dictionary.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q06",
    "label": "6 · Two Lists Side by Side  (Loops)",
    "question": "Given `names = [\"Ava\", \"Bea\", \"Cal\"]` and `hits = [12, 7, 15]`, build a dictionary mapping each name to her hits with a loop and `zip()`.",
    "code": "names = [\"Ava\", \"Bea\", \"Cal\"]\nhits = [12, 7, 15]\nd = {}\nfor n, h in zip(names, hits):\n    d[n] = h\nd\n#> {'Ava': 12, 'Bea': 7, 'Cal': 15}\ndict(zip(names, hits))\n#> {'Ava': 12, 'Bea': 7, 'Cal': 15}",
    "comment": "`zip(a, b)` pairs up the i-th elements of each list. `dict(zip(...))` builds the dict in one step. *Py 20 → zip().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q07",
    "label": "7 · Letter Grades  (Conditionals)",
    "question": "Write a loop that converts the scores `[93, 81, 67, 88, 55]` to letter grades: A for 90 and above, B for 80–89, C for 70–79 and F otherwise.",
    "code": "scores = [93, 81, 67, 88, 55]\ngrades = []\nfor s in scores:\n    if s >= 90:\n        grades.append(\"A\")\n    elif s >= 80:\n        grades.append(\"B\")\n    elif s >= 70:\n        grades.append(\"C\")\n    else:\n        grades.append(\"F\")\ngrades\n#> ['A', 'B', 'F', 'B', 'F']",
    "comment": "`elif` = R's `else if`. Python checks the branches **in order** and runs only the first True one, so `s >= 80` already implies `s < 90`. Put the strictest condition first. *Py 20 → elif; Practice 2.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q08",
    "label": "8 · Order Matters  (Conditionals)",
    "question": "What grade does the following code give a score of 95, and why is it wrong?\n\n```python\nif s >= 70: g = \"C\"\nelif s >= 80: g = \"B\"\nelif s >= 90: g = \"A\"\n```",
    "code": "s = 95\nif s >= 70:\n    g = \"C\"\nelif s >= 80:\n    g = \"B\"\nelif s >= 90:\n    g = \"A\"\ng\n#> 'C'",
    "comment": "95 ≥ 70 is True, so the first branch runs and the rest are skipped: \"C\". With `elif`, order from most to least restrictive. *Py 20 → elif: order matters.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q09",
    "label": "9 · One-Line If-Else  (Conditionals)",
    "question": "Create a symbol `label` that is \"big\" if a party size `n = 5` is more than 4 and \"small\" otherwise, in one line.",
    "code": "n = 5\nlabel = \"big\" if n > 4 else \"small\"\nlabel\n#> 'big'",
    "comment": "`a if condition else b` (the value comes **first**, then the condition). For a whole column use `np.where(tips[\"size\"] > 4, \"big\", \"small\")`. *Py 20 → Defaults and one-line if-else.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q10",
    "label": "10 · Empty Means False  (Conditionals)",
    "question": "Write an `if` statement that prints \"no games\" when the list `games = []` is empty and the number of games otherwise.",
    "code": "games = []\nif games:\n    print(len(games))\nelse:\n    print(\"no games\")\n#> no games",
    "comment": "An empty list is `False`, so `if games:` reads \"if there are any games\". No need for `len(games) > 0`. *Py 20 → if / else, and what counts as True.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q11",
    "label": "11 · Loop With a Condition  (Conditionals)",
    "question": "Use a single loop over the rows of `tips` (`.itertuples()`) to count how many Sunday bills had a tip of at least $5. Then do it without a loop.",
    "code": "count = 0\nfor row in tips.itertuples():\n    if row.day == \"Sun\" and row.tip >= 5:\n        count += 1\ncount\n#> 12\n((tips.day == \"Sun\") & (tips.tip >= 5)).sum()\n#> np.int64(12)",
    "comment": "`.itertuples()` gives one row at a time with columns as attributes; inside the loop, `and` is fine because each value is a single number. The vectorized line uses `&` on whole columns. Both give 12; on an exam, the vectorized one is shorter and safer. *Py 20 → Beyond the slides: loops with pandas.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q12",
    "label": "12 · Keep and Count  (Conditionals)",
    "question": "From the list `bills = [12.5, 48.2, 7.0, 31.9, 22.4]`, use one loop to make a list of the bills over $20 and count how many there are.",
    "code": "bills = [12.5, 48.2, 7.0, 31.9, 22.4]\nbig = []\nfor b in bills:\n    if b > 20:\n        big.append(b)\nbig, len(big)\n#> ([48.2, 31.9, 22.4], 3)",
    "comment": "Combine the two patterns: append inside an `if`. List comprehension version: `[b for b in bills if b > 20]`. *Py 20 → Practice 1.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q13",
    "label": "13 · Skipping  (break and continue)",
    "question": "Print every number from 1 to 10 except multiples of 3, using `continue`.",
    "code": "for i in range(1, 11):\n    if i % 3 == 0:\n        continue\n    print(i, end=\" \")\n#> 1 2 4 5 7 8 10",
    "comment": "`continue` jumps to the **next** iteration (R `next`). `end=\" \"` prints on one line instead of one per line. *Py 20 → continue vs. break.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q14",
    "label": "14 · Stopping  (break and continue)",
    "question": "Simulate flipping a fair coin (use `np.random.seed(2102)` and `np.random.randint(0, 2)`, with 1 meaning heads) until the first heads. How many flips did it take?",
    "code": "np.random.seed(2102)\nflips = 0\nwhile True:\n    flips += 1\n    if np.random.randint(0, 2) == 1:\n        break\nflips\n#> 8",
    "comment": "`while True:` loops forever until `break` stops it (R `repeat { ... break }`). `np.random.randint(0, 2)` returns 0 or 1 (the upper bound is excluded). The count is a geometric random variable. *Py 20 → continue vs. break.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q15",
    "label": "15 · Predict the Output  (break and continue)",
    "question": "Without running it, what does this print?\n\n```python\nfor x in [4, 0, 7, 0, 2]:\n    if x == 0: continue\n    if x == 7: break\n    print(x)\n```",
    "code": "for x in [4, 0, 7, 0, 2]:\n    if x == 0:\n        continue\n    if x == 7:\n        break\n    print(x)\n#> 4",
    "comment": "4 prints; 0 is skipped; 7 stops the loop, so the second 0 and the 2 are never reached. Only `4`. *Py 20 → Practice 3.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q16",
    "label": "16 · Catching an Error  (Errors and Functions)",
    "question": "The list `raw = [\"3.5\", \"4\", \"n/a\", \"2.25\"]` came from a form. Convert each entry to a float, skipping any that can't be converted, and report how many were skipped.",
    "code": "raw = [\"3.5\", \"4\", \"n/a\", \"2.25\"]\nvals = []\nskipped = 0\nfor r in raw:\n    try:\n        vals.append(float(r))\n    except ValueError:\n        skipped += 1\nvals, skipped\n#> ([3.5, 4.0, 2.25], 1)",
    "comment": "Code that might fail goes in `try:`; what to do instead goes in `except ErrorType:` (R `tryCatch`). Name the specific error (`ValueError`) so you don't hide other bugs. *Py 20 → try / except; Practice 5.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q17",
    "label": "17 · A Function  (Errors and Functions)",
    "question": "Write a function `tip_pct(bill, tip)` that returns the tip as a percentage of the bill, rounded to 1 decimal. Use it on a $40 bill with an $8 tip.",
    "code": "def tip_pct(bill, tip):\n    return round(100 * tip / bill, 1)\ntip_pct(40, 8)\n#> 20.0\ntip_pct(tip=8, bill=40)\n#> 20.0",
    "comment": "`def name(args):`, an indented body, and `return`. Without `return` the function gives back `None`. Arguments can be given by position or by name, as in R. *Py 20 → Writing functions.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q18",
    "label": "18 · Several Results  (Errors and Functions)",
    "question": "Write a function `summary_stats(x)` that returns the mean and the standard deviation (with n − 1) of a list of numbers. Use it on `[2, 4, 4, 4, 5, 5, 7, 9]` and store the two results in separate symbols.",
    "code": "def summary_stats(x):\n    x = np.array(x)\n    return x.mean(), x.std(ddof=1)\nm, s = summary_stats([2, 4, 4, 4, 5, 5, 7, 9])\nm, round(s, 4)\n#> (np.float64(5.0), np.float64(2.1381))",
    "comment": "`return a, b` returns a **tuple**; unpack it with `m, s = ...`. In R you'd return a `list(mean = ..., sd = ...)`. `ddof=1` matches R's `sd()`. *Py 20 → returning several values.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q19",
    "label": "19 · Your Own Error  (Errors and Functions)",
    "question": "Modify `tip_pct` so that it raises a `TypeError` with a helpful message when `bill` is not a number, and a `ValueError` when it is zero or negative.",
    "code": "def tip_pct(bill, tip):\n    if not isinstance(bill, (int, float)):\n        raise TypeError(\"bill must be a number\")\n    if bill <= 0:\n        raise ValueError(\"bill must be positive\")\n    return round(100 * tip / bill, 1)\ntip_pct(\"40\", 8)\n#> TypeError: bill must be a number\ntip_pct(0, 8)\n#> ValueError: bill must be positive\ntip_pct(40, 8)\n#> 20.0",
    "comment": "`raise ErrorType(\"message\")` stops the function with your message (R `stop()`). `isinstance(x, (int, float))` accepts either type. *Py 20 → raise and isinstance(); Practice 4.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-20-q20",
    "label": "20 · Scope  (Errors and Functions)",
    "question": "After running the following, what is `x`?\n\n```python\nx = 10\ndef f():\n    x = 99\n    return x\nf()\n```",
    "code": "x = 10\ndef f():\n    x = 99\n    return x\nf()\n#> 99\nx\n#> 10",
    "comment": "The `x` inside `f` is a separate, **local** name; it disappears when the function ends. The outside `x` is still 10. Same as R. To change something outside, return it and reassign. *Py 20 → Function scope.*",
    "key": false,
    "lang": "python",
    "hide": true
   }
  ]
 },
 "quiz-21": {
  "type": "quiz",
  "num": "21",
  "title": "Py 21 quiz: Joins, pivoting and grouped operations: pivot, melt, groupby, pivot_table and MovieLens merges",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "long data",
   "wide data",
   "pivot",
   "pivot_wider",
   "reset_index",
   "melt",
   "pivot_longer",
   "id_vars",
   "value_vars",
   "list comprehension",
   "apply axis=1",
   "lambda"
  ],
  "pdfs": [],
  "notes": "**20 questions on everything in Py 21, written the way his homework is (HW 4 – HW 6): numbered parts under section headings, each building on the one before.** Write your own answer in a `{python}` chunk first, run it, then click **Show answer** to check the code, the real output (every answer was run) and why it works. Questions also show up in **Self-test**.\n\n**Sections:** Reshaping (12 points) · Grouped Operations (16 points) · Joining (12 points) · MovieLens Analysis (10 points)\n\nFirst, execute this\n\n```{python}\nimport pandas as pd\nimport numpy as np\ntips = pd.read_csv(\"https://tinyurl.com/5206tips\")\nunames = [\"user_id\", \"gender\", \"age\", \"occupation\", \"zip\"]\nusers = pd.read_table(\"https://tinyurl.com/5206users\", sep=\"::\", header=None, names=unames, engine=\"python\")\nrnames = [\"user_id\", \"movie_id\", \"rating\", \"timestamp\"]\nratings = pd.read_table(\"https://tinyurl.com/5206ratings\", sep=\"::\", header=None, names=rnames, engine=\"python\")\nmnames = [\"movie_id\", \"title\", \"genres\"]\nmovies = pd.read_table(\"https://tinyurl.com/5206movies\", sep=\"::\", header=None, names=mnames, engine=\"python\")\n```\n\nwhich gives you the tips data and the three MovieLens 1M tables (users, ratings, movies).",
  "takeaways": [],
  "updatedAt": "2026-12-14T17:00:00Z",
  "chunks": [
   {
    "id": "quiz-21-q01",
    "label": "1 · Long Data  (Reshaping)",
    "question": "Execute\n\n```python\nwx = pd.DataFrame({\"city\": [\"NYC\", \"NYC\", \"LA\", \"LA\", \"NYC\", \"LA\"],\n                   \"day\": [\"Mon\", \"Tue\", \"Mon\", \"Tue\", \"Wed\", \"Wed\"],\n                   \"temp\": [41, 45, 66, 70, 39, 68]})\n```\n\nIs `wx` long or wide? How many rows will it have after you make it wide with one column per city?",
    "code": "wx = pd.DataFrame({\"city\": [\"NYC\", \"NYC\", \"LA\", \"LA\", \"NYC\", \"LA\"],\n                   \"day\": [\"Mon\", \"Tue\", \"Mon\", \"Tue\", \"Wed\", \"Wed\"],\n                   \"temp\": [41, 45, 66, 70, 39, 68]})\nwx.shape\n#> (6, 3)\nwx.day.nunique()\n#> 3",
    "comment": "**Long**: one measurement per row, identified by `city` and `day`. Wide with one column per city has one row per day: 3 rows. *Py 21 → Long data.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q02",
    "label": "2 · Long to Wide  (Reshaping)",
    "question": "Reshape `wx` so that there is one row per day and one column per city. Make `day` a regular column again afterwards.",
    "code": "wide = wx.pivot(index=\"day\", columns=\"city\", values=\"temp\")\nwide\n#> city  LA  NYC\n#> day\n#> Mon   66   41\n#> Tue   70   45\n#> Wed   68   39\nwide = wide.reset_index()\nwide\n#> city  day  LA  NYC\n#> 0     Mon  66   41\n#> 1     Tue  70   45\n#> 2     Wed  68   39",
    "comment": "`pivot(index=rows, columns=new columns, values=cell values)` is R's `pivot_wider(names_from = city, values_from = temp)`. The row labels become the index; `.reset_index()` moves them back into a column. *Py 21 → pd.pivot.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q03",
    "label": "3 · Wide to Long  (Reshaping)",
    "question": "Turn `wide` back into long format with columns `day`, `city` and `temp`. How many rows are there?",
    "code": "long = wide.melt(id_vars=\"day\", value_vars=[\"LA\", \"NYC\"], var_name=\"city\", value_name=\"temp\")\nlong\n#>    day city  temp\n#> 0  Mon   LA    66\n#> 1  Tue   LA    70\n#> 2  Wed   LA    68\n#> 3  Mon  NYC    41\n#> 4  Tue  NYC    45\n#> 5  Wed  NYC    39\nlen(long)\n#> 6",
    "comment": "`melt(id_vars=columns to keep, value_vars=columns to stack)` is R's `pivot_longer()`. Rows = 3 days × 2 cities = 6. `var_name`/`value_name` name the two new columns. *Py 21 → pd.melt.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q04",
    "label": "4 · A Duplicate Reading  (Reshaping)",
    "question": "Add a second NYC reading for Monday (43) to `wx` and try to pivot again. What goes wrong, and how can `pivot_table` fix it?",
    "code": "wx2 = pd.concat([wx, pd.DataFrame({\"city\": [\"NYC\"], \"day\": [\"Mon\"], \"temp\": [43]})], ignore_index=True)\nwx2.pivot(index=\"day\", columns=\"city\", values=\"temp\")\n#> ValueError: Index contains duplicate entries, cannot reshape\nwx2.pivot_table(index=\"day\", columns=\"city\", values=\"temp\", aggfunc=\"mean\")\n#> city    LA   NYC\n#> day\n#> Mon   66.0  42.0\n#> Tue   70.0  45.0\n#> Wed   68.0  39.0",
    "comment": "`pivot` needs exactly one value per (row, column) cell; two NYC-Monday rows → `ValueError` about duplicate entries. `pivot_table` **aggregates** duplicates (mean by default; here (41 + 43) / 2 = 42). Find the duplicates first with `wx2.duplicated([\"city\", \"day\"], keep=False)` and decide what's right. *Py 21 → pivot()'s ValueError.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q05",
    "label": "5 · Mean by Group  (Grouped Operations)",
    "question": "What is the average tip on each day?",
    "code": "tips.groupby(\"day\")[\"tip\"].mean()\n#> day\n#> Fri     2.734737\n#> Sat     2.993103\n#> Sun     3.255132\n#> Thur    2.771452\n#> Name: tip, dtype: float64\ntips.tip.groupby(tips.day).mean()\n#> day\n#> Fri     2.734737\n#> Sat     2.993103\n#> Sun     3.255132\n#> Thur    2.771452\n#> Name: tip, dtype: float64",
    "comment": "Split-apply-combine: split rows by `day`, take the `tip` column, average each piece, combine into one Series (R `tapply(tips$tip, tips$day, mean)` or `group_by(day) |> summarise(mean(tip))`). Both lines are the same. *Py 21 → Split-apply-combine.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q06",
    "label": "6 · Several Summaries  (Grouped Operations)",
    "question": "For each combination of `time` and `smoker`, compute the number of bills, the mean tip and the maximum bill.",
    "code": "tips.groupby([\"time\", \"smoker\"]).agg(n=(\"tip\", \"size\"), mean_tip=(\"tip\", \"mean\"), max_bill=(\"total_bill\", \"max\")).round(2)\n#>                  n  mean_tip  max_bill\n#> time   smoker\n#> Dinner No      106      3.13     48.33\n#>        Yes      70      3.07     50.81\n#> Lunch  No       45      2.67     41.19\n#>        Yes      23      2.83     43.11",
    "comment": "Group by a **list** for combinations. `.agg(new_name=(column, function))` makes several named summaries at once, like `summarise(n = n(), mean_tip = mean(tip), ...)`. *Py 21 → Split-apply-combine.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q07",
    "label": "7 · count vs size  (Grouped Operations)",
    "question": "What is the difference between `tips.groupby(\"smoker\").count()` and `tips.groupby(\"smoker\").size()`?",
    "code": "tips.groupby(\"smoker\").count()\n#>         total_bill  tip  day  time  size\n#> smoker\n#> No             151  151  151   151   151\n#> Yes             93   93   93    93    93\ntips.groupby(\"smoker\").size()\n#> smoker\n#> No     151\n#> Yes     93\n#> dtype: int64",
    "comment": "`.count()` counts the **non-missing** values in every column (a DataFrame); `.size()` counts **rows** per group (a Series). Same numbers here because nothing is missing; with NaN they differ. *Py 21 → .count() vs .size().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q08",
    "label": "8 · Pivot Table  (Grouped Operations)",
    "question": "Make a table of the mean tip with `day` in the rows and `time` in the columns, including the overall means.",
    "code": "tips.pivot_table(index=\"day\", columns=\"time\", values=\"tip\", aggfunc=\"mean\", margins=True).round(2)\n#> time  Dinner  Lunch   All\n#> day\n#> Fri     2.94   2.38  2.73\n#> Sat     2.99    NaN  2.99\n#> Sun     3.26    NaN  3.26\n#> Thur    3.00   2.77  2.77\n#> All     3.10   2.73  3.00",
    "comment": "`pivot_table` = groupby + pivot in one call. `margins=True` adds an `All` row and column. Empty cells (Saturday lunch never happens) are NaN; `fill_value=0` would fill them, but a 0 mean tip would be misleading here. *Py 21 → pivot_table(columns=...); Table 10.2 options.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q09",
    "label": "9 · Counts in a Pivot Table  (Grouped Operations)",
    "question": "How many bills were there for each `day` and `size`? Fill empty cells with 0.",
    "code": "tips.pivot_table(index=\"day\", columns=\"size\", values=\"tip\", aggfunc=\"count\", fill_value=0)\n#> size  1   2   3   4  5  6\n#> day\n#> Fri   1  16   1   1  0  0\n#> Sat   2  53  18  13  1  0\n#> Sun   0  39  15  18  3  1\n#> Thur  1  48   4   5  1  3\npd.crosstab(tips.day, tips[\"size\"])\n#> size  1   2   3   4  5  6\n#> day\n#> Fri   1  16   1   1  0  0\n#> Sat   2  53  18  13  1  0\n#> Sun   0  39  15  18  3  1\n#> Thur  1  48   4   5  1  3",
    "comment": "`aggfunc=\"count\"` counts; `fill_value=0` is right here because \"no bills\" really is 0. `pd.crosstab` gives the same counts more directly (R `table(day, size)`). *Py 21 → Practice 2.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q10",
    "label": "10 · Unstack  (Grouped Operations)",
    "question": "Compute the mean tip by `day` and `time` with `groupby`, then turn `time` into columns.",
    "code": "g = tips.groupby([\"day\", \"time\"])[\"tip\"].mean()\ng\n#> day   time\n#> Fri   Dinner    2.940000\n#>       Lunch     2.382857\n#> Sat   Dinner    2.993103\n#> Sun   Dinner    3.255132\n#> Thur  Dinner    3.000000\n#>       Lunch     2.767705\n#> Name: tip, dtype: float64\ng.unstack(\"time\").round(2)\n#> time  Dinner  Lunch\n#> day\n#> Fri     2.94   2.38\n#> Sat     2.99    NaN\n#> Sun     3.26    NaN\n#> Thur    3.00   2.77",
    "comment": "Grouping by two columns gives a Series with a two-level index. `.unstack(\"time\")` moves that level to the columns: the same table as `pivot_table`. `.stack()` goes back. *Py 21 → .unstack().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q11",
    "label": "11 · Top Per Group  (Grouped Operations)",
    "question": "Write a function `top(df, n=2, column=\"tip\")` that returns the `n` rows of `df` with the largest `column`. Use it to find the biggest tip for smokers and non-smokers.",
    "code": "def top(df, n=2, column=\"tip\"):\n    return df.sort_values(column, ascending=False).head(n)\ntips.groupby(\"smoker\")[[\"total_bill\", \"tip\", \"day\"]].apply(top, n=1)\n#>             total_bill   tip  day\n#> smoker\n#> No     212       48.33   9.0  Sat\n#> Yes    170       50.81  10.0  Sat",
    "comment": "`.groupby().apply(f)` runs **your** function on each group's sub-DataFrame and glues the results (R `group_modify` / `slice_max`). Extra arguments (`n=1`) are passed through to `top`. *Py 21 → groupby().apply(top); Passing arguments.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q12",
    "label": "12 · MovieLens Sizes  (Joining)",
    "question": "How many users, ratings and movies are there?",
    "code": "users.shape, ratings.shape, movies.shape\n#> ((6040, 5), (1000209, 4), (3883, 3))",
    "comment": "6,040 users, 1,000,209 ratings, 3,883 movies. `sep=\"::\"` is the separator in these files; `engine=\"python\"` is needed for a multi-character separator; `header=None` + `names=` because the files have no header row. *Py 21 → MovieLens: pd.read_table.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q13",
    "label": "13 · Combining  (Joining)",
    "question": "Combine `ratings`, `movies` and `users` into a single dataframe `data` that is tidy by rating. Check that no ratings were lost.",
    "code": "data = ratings.merge(movies, on=\"movie_id\").merge(users, on=\"user_id\")\ndata.shape\n#> (1000209, 10)\nlen(data) == len(ratings)\n#> True",
    "comment": "Start from `ratings`, the table with both keys, and merge one table at a time on the shared ID (R `inner_join(by = ...)`). One row per rating: 1,000,209 rows before and after. *Py 21 → Join the three tables.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q14",
    "label": "14 · Auditing a Join  (Joining)",
    "question": "Use `validate=` and `indicator=True` to check that each rating matches exactly one movie, and count the movies that nobody rated.",
    "code": "chk = ratings.merge(movies, on=\"movie_id\", how=\"outer\", validate=\"many_to_one\", indicator=True)\nchk[\"_merge\"].value_counts()\n#> _merge\n#> both          1000209\n#> right_only        177\n#> left_only           0\n#> Name: count, dtype: int64\nmovies.movie_id.nunique() - ratings.movie_id.nunique()\n#> 177",
    "comment": "`validate=\"many_to_one\"` raises an error if a movie_id appears twice in `movies`. With `how=\"outer\"`, `indicator=True` adds `_merge`: `right_only` = movies with no ratings (177). An inner join drops them silently. *Rec 12 → audit a join; Py 21.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q15",
    "label": "15 · Rating by Gender  (Joining)",
    "question": "What is the mean rating given by women and by men?",
    "code": "data.groupby(\"gender\")[\"rating\"].mean()\n#> gender\n#> F    3.620366\n#> M    3.568879\n#> Name: rating, dtype: float64",
    "comment": "Needs the merged `data`, because gender is in `users` and ratings in `ratings`. Very close: 3.62 vs 3.57. *Py 21 → Beyond the slides: mean rating by gender.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q16",
    "label": "16 · Popular Movies  (MovieLens Analysis)",
    "question": "Which movies have at least 250 ratings? How many are there?",
    "code": "counts = data.groupby(\"title\").size()\nactive = counts.index[counts >= 250]\nlen(active)\n#> 1216",
    "comment": "`.size()` counts ratings per title; keep the titles (index labels) where the count is at least 250. Means of a handful of ratings are noisy, so we restrict to popular movies. *Py 21 → movies with 250+ ratings.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q17",
    "label": "17 · Best Rated by Women  (MovieLens Analysis)",
    "question": "Among movies with at least 250 ratings, which five have the highest mean rating among women?",
    "code": "mean_by_gender = data.pivot_table(index=\"title\", columns=\"gender\", values=\"rating\", aggfunc=\"mean\")\nmean_by_gender = mean_by_gender.loc[active]\nmean_by_gender.sort_values(\"F\", ascending=False).head(5).round(2)\n#> gender                                                 F     M\n#> title\n#> Close Shave, A (1995)                               4.64  4.47\n#> Wrong Trousers, The (1993)                          4.59  4.48\n#> Sunset Blvd. (a.k.a. Sunset Boulevard) (1950)       4.57  4.46\n#> Wallace & Gromit: The Best of Aardman Animation...  4.56  4.39\n#> Schindler's List (1993)                             4.56  4.49",
    "comment": "`pivot_table` gives one row per title and one column per gender. `.loc[active]` keeps the popular ones; sort by the `F` column. (Close Shave and Wrong Trousers are Wallace & Gromit shorts.) *Py 21 → Practice 4 (Python for Data Analysis 13.2).*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q18",
    "label": "18 · Biggest Disagreement  (MovieLens Analysis)",
    "question": "Among those same movies, which three do men rate most highly relative to women?",
    "code": "mean_by_gender[\"diff\"] = mean_by_gender[\"M\"] - mean_by_gender[\"F\"]\nmean_by_gender.sort_values(\"diff\", ascending=False).head(3).round(2)\n#> gender                                     F     M  diff\n#> title\n#> Good, The Bad and The Ugly, The (1966)  3.49  4.22  0.73\n#> Kentucky Fried Movie, The (1977)        2.88  3.56  0.68\n#> Dumb & Dumber (1994)                    2.70  3.34  0.64",
    "comment": "A new column of differences, then sort descending. (Good, Bad and the Ugly; Kentucky Fried Movie; Dumb & Dumber.) *Python for Data Analysis 13.2.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q19",
    "label": "19 · Ratings by Age  (MovieLens Analysis)",
    "question": "The `age` column is coded (1 = under 18, 18 = 18–24, …, 56 = 56+). What is the mean rating in each age group, and how many ratings is each based on?",
    "code": "data.groupby(\"age\")[\"rating\"].agg([\"mean\", \"size\"]).round(3)\n#>       mean    size\n#> age\n#> 1    3.550   27211\n#> 18   3.508  183536\n#> 25   3.545  395556\n#> 35   3.618  199003\n#> 45   3.638   83633\n#> 50   3.715   72490\n#> 56   3.767   38780",
    "comment": "`.agg([\"mean\", \"size\"])` gives both per group. Older raters give slightly higher ratings; the under-18 group is smallest. *Py 21 → Practice 4.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-21-q20",
    "label": "20 · Most Rated Genre Combination  (MovieLens Analysis)",
    "question": "Which five values of `genres` received the most ratings?",
    "code": "data.genres.value_counts().head(5)\n#> genres\n#> Comedy            116883\n#> Drama             111423\n#> Comedy|Romance     42712\n#> Comedy|Drama       42245\n#> Drama|Romance      29170\n#> Name: count, dtype: int64",
    "comment": "`genres` is a text field like `Comedy|Romance`, so this counts combinations, not single genres. Splitting it (`.str.split(\"|\")` then `.explode()`) would count single genres (HW 6's `explode`). *Py 21 / HW 6.*",
    "key": false,
    "lang": "python",
    "hide": true
   }
  ]
 },
 "quiz-22": {
  "type": "quiz",
  "num": "22",
  "title": "Py 22 quiz: JSON data and text slicing: MovieLens release years and nested NYT records",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [
   "json",
   "json.load",
   "json.loads",
   "with open",
   "encoding",
   "hierarchical data",
   "nested data",
   "dict",
   "list",
   "keys",
   "dict comprehension",
   "update"
  ],
  "pdfs": [],
  "notes": "**20 questions on everything in Py 22, written the way his homework is (HW 4 – HW 6): numbered parts under section headings, each building on the one before.** Write your own answer in a `{python}` chunk first, run it, then click **Show answer** to check the code, the real output (every answer was run) and why it works. Questions also show up in **Self-test**.\n\n**Sections:** String Slicing (8 points) · Are Movies Getting Worse? (8 points) · JSON Structure (8 points) · Flattening (10 points) · Read JSON Into pandas (6 points)\n\nFirst, execute the MovieLens code from the Lecture 21 quiz so that you have `ratings`, `movies` and `users`, and then\n\n```{python}\nimport json\nwith open(\"nytimes_metadata_example.json\", \"r\", encoding=\"utf-8\") as f:\n    meta = json.load(f)\n```\n\nafter downloading `nytimes_metadata_example.json` (his version is on Canvas; the stand-in on this site has the same structure: https://etd2122.github.io/2102-Study-Guide-/files/nytimes_metadata_example.json).",
  "takeaways": [],
  "updatedAt": "2026-12-14T17:00:00Z",
  "chunks": [
   {
    "id": "quiz-22-q01",
    "label": "1 · Predict the Slices  (String Slicing)",
    "question": "For `t = \"Toy Story (1995)\"`, what are `t[-6:]`, `t[-5:-1]`, `t[:-7]` and `t[0]`?",
    "code": "t = \"Toy Story (1995)\"\nt[-6:]\n#> '(1995)'\nt[-5:-1]\n#> '1995'\nt[:-7]\n#> 'Toy Story'\nt[0]\n#> 'T'",
    "comment": "Negative positions count from the end; a slice stops **before** its end position. `[-6:]` = last 6 characters; `[-5:-1]` = the 4 digits (the `)` is excluded); `[:-7]` = all but the last 7 (space + `(1995)`). *Py 22 → Practice 1.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q02",
    "label": "2 · Release Year  (String Slicing)",
    "question": "Create a new column within `movies` called `year` that contains the release year of each movie as an integer, using a `lambda` function to take the last six characters of `title` first.",
    "code": "movies[\"year\"] = movies.title.apply(lambda x: x[-6:])\nmovies.year.head(3)\n#> 0    (1995)\n#> 1    (1995)\n#> 2    (1995)\n#> Name: year, dtype: str\nmovies[\"year\"] = movies.year.str.replace(\"(\", \"\").str.replace(\")\", \"\").astype(int)\nmovies.year.head(3)\n#> 0    1995\n#> 1    1995\n#> 2    1995\n#> Name: year, dtype: int64\nmovies.year.dtype\n#> dtype('int64')",
    "comment": "`.apply(lambda x: x[-6:])` slices each title. Two chained `.str.replace` calls remove the parentheses in any pandas version (the slide's dict version, `.str.replace({...})`, needs pandas 3). `.astype(int)` makes it a number you can average. *Py 22 → Pull the year out; Remove the parentheses.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q03",
    "label": "3 · A Safer Way  (String Slicing)",
    "question": "Extract the year straight from `title` with `.str.extract` and check that it agrees with the `year` column for every movie.",
    "code": "yr = movies.title.str.extract(r\"\\((\\d{4})\\)$\")[0].astype(int)\n(yr == movies.year).all()\n#> np.True_\nmovies.year.min(), movies.year.max()\n#> (np.int64(1919), np.int64(2000))",
    "comment": "The regular expression matches `(`, exactly 4 digits, `)` at the **end** (`$`), and keeps only the part in the inner parentheses. `.all()` is True only if every row matches. Years run 1919–2000. *Py 22 → Remove the parentheses (alternatives).*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q04",
    "label": "4 · Movies per Decade  (String Slicing)",
    "question": "Create a `decade` column (1975 → 1970) and count the movies released in each decade.",
    "code": "movies[\"decade\"] = movies.year // 10 * 10\nmovies.decade.value_counts().sort_index()\n#> decade\n#> 1910       3\n#> 1920      34\n#> 1930      77\n#> 1940     126\n#> 1950     168\n#> 1960     191\n#> 1970     247\n#> 1980     598\n#> 1990    2283\n#> 2000     156\n#> Name: count, dtype: int64",
    "comment": "`//` drops the last digit, `* 10` puts the 0 back. Requires `year` to be an int. Most of the movies are from the 1990s. *Py 22 → Practice 4.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q05",
    "label": "5 · Mean Rating by Year  (Are Movies Getting Worse?)",
    "question": "Combine `ratings` with `movies`. Then compute the mean rating for each release year and report the years with the three highest and three lowest mean ratings.",
    "code": "data = ratings.merge(movies, on=\"movie_id\")\nby_year = data.groupby(\"year\")[\"rating\"].mean()\nby_year.sort_values().head(3).round(3)\n#> year\n#> 1923    3.118\n#> 1929    3.163\n#> 2000    3.373\n#> Name: rating, dtype: float64\nby_year.sort_values().tail(3).round(3)\n#> year\n#> 1946    4.163\n#> 1941    4.180\n#> 1927    4.278\n#> Name: rating, dtype: float64",
    "comment": "`groupby(\"year\")` then `.mean()`. The highest means are 1920s–40s years; the lowest include 1923, 1929 and 2000, years with few ratings or (2000) many brand-new movies. *Py 22 → Are movies getting worse?*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q06",
    "label": "6 · How Many Ratings?  (Are Movies Getting Worse?)",
    "question": "How many ratings and how many different movies are behind the means for 1919, 1922, 1950 and 1999?",
    "code": "data.groupby(\"year\").agg(mean=(\"rating\", \"mean\"), n=(\"rating\", \"size\"), movies=(\"movie_id\", \"nunique\")).loc[[1919, 1922, 1950, 1999]].round(3)\n#>        mean      n  movies\n#> year\n#> 1919  3.467     45       3\n#> 1922  3.992    238       1\n#> 1950  4.005   2590      12\n#> 1999  3.496  86833     271",
    "comment": "Early years rest on a handful of ratings of one or two movies, so their means jump around. Always look at `n` next to a mean. *Py 22 → Are movies getting worse?*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q07",
    "label": "7 · A Scatterplot  (Are Movies Getting Worse?)",
    "question": "Make a scatterplot of the mean rating against the release year with pandas.",
    "code": "import matplotlib.pyplot as plt\nby_year.reset_index().plot.scatter(x=\"year\", y=\"rating\")\nplt.show()",
    "comment": "`.reset_index()` turns `year` back into a column so `plot.scatter` can name it. *Py 22 → .plot.scatter.*\n\n[![Plot for question 7](files/plots/quiz22-q07.png)](files/plots/quiz22-q07.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q08",
    "label": "8 · Interpretation  (Are Movies Getting Worse?)",
    "question": "Does the plot show that movies are getting worse? Give one statistical reason why not.",
    "code": "old = data.loc[data.year < 1960]\nold.groupby(\"title\").size().sort_values(ascending=False).head(5)\n#> title\n#> Wizard of Oz, The (1939)     1718\n#> Casablanca (1942)            1669\n#> North by Northwest (1959)    1315\n#> Gone with the Wind (1939)    1156\n#> Citizen Kane (1941)          1116\n#> dtype: int64",
    "comment": "No. **Selection (survivorship) bias**: in 2000, people mostly watch and rate the old movies that became classics (Casablanca, Psycho…), while every new movie gets rated, good or bad. Plus the early years rest on few ratings. *Py 22 → Are movies getting worse?*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q09",
    "label": "9 · Top-level Structure  (JSON Structure)",
    "question": "What type is `meta`, how many articles does it hold, and what are the fields of each article?",
    "code": "type(meta)\n#> <class 'list'>\nlen(meta)\n#> 4\ntype(meta[0])\n#> <class 'dict'>\nlist(meta[0].keys())\n#> ['abstract', 'web_url', 'snippet', 'lead_paragraph', 'print_section', 'print_page', 'source', 'multimedia', 'headline', 'keywords', 'pub_date', 'document_type', 'news_desk', 'section_name', 'subsection_name', 'byline', 'type_of_material', '_id', 'word_count', 'uri']",
    "comment": "`json.load` turns JSON `[ ]` into a list and `{ }` into a dict. So `meta` is a **list of dicts**, one per article. *Py 22 → Open a JSON file.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q10",
    "label": "10 · Nested Fields  (JSON Structure)",
    "question": "What is the main headline of the second article, and what are the first names of its authors?",
    "code": "meta[1][\"headline\"][\"main\"]\n#> 'Hospitals in NYC Are Making an Example'\ntype(meta[1][\"byline\"][\"person\"])\n#> <class 'list'>\n[p[\"firstname\"] for p in meta[1][\"byline\"][\"person\"]]\n#> ['Mary', 'Ana', 'Wei']",
    "comment": "One bracket per level: article → `headline` (a dict) → `main`. `byline` → `person` is a **list** of dicts (one per author), so loop over it. *Py 22 → Investigating the data.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q11",
    "label": "11 · Authors per Article  (JSON Structure)",
    "question": "How many authors does each article have? Which article has none?",
    "code": "[len(a[\"byline\"][\"person\"]) for a in meta]\n#> [1, 3, 1, 0]\n[a[\"headline\"][\"main\"] for a in meta if not a[\"byline\"][\"person\"]]\n#> ['An Example Wire Story']",
    "comment": "An empty `person` list is False, so `if not ...` finds it. This article will vanish from a one-row-per-author table (data loss). *Py 22 → Data loss.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q12",
    "label": "12 · Field Types  (JSON Structure)",
    "question": "What are the types of the `headline`, `keywords`, `word_count` and `pub_date` fields of the first article?",
    "code": "{k: type(meta[0][k]).__name__ for k in [\"headline\", \"keywords\", \"word_count\", \"pub_date\"]}\n#> {'headline': 'dict', 'keywords': 'list', 'word_count': 'int', 'pub_date': 'str'}",
    "comment": "A dict comprehension: one `key: value` per field. JSON has no date type, so `pub_date` is a string until you convert it (`pd.to_datetime`). HW 6 asks for the types of each field. *Py 22 / HW 6 → Top-level structure.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q13",
    "label": "13 · One Article  (Flattening)",
    "question": "Write a function `step_two(article)` that returns a list with one dict per author, each containing `web_url`, `section_name`, `main_headline`, and the author's `firstname` and `lastname`. Use it on the second article.",
    "code": "def step_two(article):\n    record = {k: article[k] for k in [\"web_url\", \"section_name\"]}\n    record[\"main_headline\"] = article[\"headline\"][\"main\"]\n    rows = []\n    for person in article[\"byline\"][\"person\"]:\n        r = record.copy()   # Important\n        r.update({k: person[k] for k in [\"firstname\", \"lastname\"]})\n        rows.append(r)\n    return rows\nrows = step_two(meta[1])\nlen(rows)\n#> 3\n[(r[\"firstname\"], r[\"section_name\"]) for r in rows]\n#> [('Mary', 'New York'), ('Ana', 'New York'), ('Wei', 'New York')]",
    "comment": "Build the article-level part once, then one **copy** per author with the author's names added. The article info repeats on every author's row. *Py 22 → Build the rows for ONE article.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q14",
    "label": "14 · Why copy()?  (Flattening)",
    "question": "What happens if you remove `.copy()` from `step_two`?",
    "code": "def no_copy(article):\n    record = {\"web_url\": article[\"web_url\"]}\n    rows = []\n    for person in article[\"byline\"][\"person\"]:\n        record[\"firstname\"] = person[\"firstname\"]\n        rows.append(record)\n    return rows\n[r[\"firstname\"] for r in no_copy(meta[1])]\n#> ['Wei', 'Wei', 'Wei']",
    "comment": "Every row is **the same dict**, so they all show the last author. No error, just wrong data. *Py 22 → Why record.copy() is Important.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q15",
    "label": "15 · All Articles  (Flattening)",
    "question": "Use `step_two` on every article to create a DataFrame `authors` with one row per author per article. How many rows does it have?",
    "code": "records = []\nfor a in meta:\n    records.extend(step_two(a))\nauthors = pd.DataFrame(records)\nauthors.shape\n#> (5, 5)\nauthors[[\"firstname\", \"lastname\", \"section_name\"]]\n#>   firstname lastname section_name\n#> 0       Bob      Doe      Opinion\n#> 1      Mary    Smith     New York\n#> 2       Ana    Lopez     New York\n#> 3       Wei     Chen     New York\n#> 4      Mary    Smith       Sports",
    "comment": "`extend` adds each row-dict; `append` would add a whole list per article. `pd.DataFrame(list_of_dicts)` makes one row per dict. 5 rows from 4 articles: one had 3 authors, one had none. *Py 22 → Scale it up.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q16",
    "label": "16 · Checking for Data Loss  (Flattening)",
    "question": "How many articles appear in `authors`, compared to the number in `meta`?",
    "code": "authors.web_url.nunique(), len(meta)\n#> (3, 4)",
    "comment": "3 vs 4: one article (no listed author) is silently gone. Compare counts after every reshape. *Py 22 → Data loss.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q17",
    "label": "17 · Articles per Author  (Flattening)",
    "question": "How many articles did each author write? Then answer again excluding the Opinion section.",
    "code": "authors.groupby([\"firstname\", \"lastname\"]).size()\n#> firstname  lastname\n#> Ana        Lopez       1\n#> Bob        Doe         1\n#> Mary       Smith       2\n#> Wei        Chen        1\n#> dtype: int64\nauthors[authors.section_name != \"Opinion\"].groupby([\"firstname\", \"lastname\"]).size()\n#> firstname  lastname\n#> Ana        Lopez       1\n#> Mary       Smith       2\n#> Wei        Chen        1\n#> dtype: int64",
    "comment": "Group by both name columns (two people could share a first name). Filtering first removes Bob's Op-Ed. *Py 22 → Use it.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q18",
    "label": "18 · json_normalize  (Flattening)",
    "question": "Use `pd.json_normalize` to make the same one-row-per-author table in one line, keeping `web_url` and `section_name`. Then try to keep the main headline too.",
    "code": "flat = pd.json_normalize(meta, record_path=[\"byline\", \"person\"], meta=[\"web_url\", \"section_name\"])\nflat[[\"firstname\", \"lastname\", \"section_name\"]]\n#>   firstname lastname section_name\n#> 0       Bob      Doe      Opinion\n#> 1      Mary    Smith     New York\n#> 2       Ana    Lopez     New York\n#> 3       Wei     Chen     New York\n#> 4      Mary    Smith       Sports\npd.json_normalize(meta, record_path=[\"byline\", \"person\"], meta=[\"web_url\", [\"headline\", \"main\"]])\n#> KeyError: \"Key 'main' not found. To replace missing values of 'main' with np.nan, pass in errors='ignore'\"",
    "comment": "`record_path` = the list to make rows from; `meta` = article-level fields to copy onto each row. Same 5 rows, same data loss as the loop. **Trap:** with a two-level `record_path`, a nested meta field like `[\"headline\", \"main\"]` fails with a `KeyError` (it works when `record_path` is one level, as in the Function finder card). Get the headline with `step_two`, or add it afterwards with a merge on `web_url`. *Py 22 → Beyond the slides: json_normalize.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q19",
    "label": "19 · pd.read_json  (Read JSON Into pandas)",
    "question": "Execute\n\n```python\nfrom io import StringIO\nfood = pd.read_json(StringIO('[{\"id\": 1, \"name\": \"apple\", \"portions\": [{\"grams\": 182}, {\"grams\": 5}]}, {\"id\": 2, \"name\": \"tea\", \"portions\": [{\"grams\": 240}]}]'))\n```\n\nUse a `lambda` function to replace the `portions` field with the number of grams from the *first* portion given for each observation.",
    "code": "from io import StringIO\nfood = pd.read_json(StringIO('[{\"id\": 1, \"name\": \"apple\", \"portions\": [{\"grams\": 182}, {\"grams\": 5}]}, {\"id\": 2, \"name\": \"tea\", \"portions\": [{\"grams\": 240}]}]'))\nfood\n#>    id   name                        portions\n#> 0   1  apple  [{'grams': 182}, {'grams': 5}]\n#> 1   2    tea                [{'grams': 240}]\nfood[\"portions\"] = food.portions.apply(lambda p: p[0][\"grams\"])\nfood\n#>    id   name  portions\n#> 0   1  apple       182\n#> 1   2    tea       240",
    "comment": "Each `portions` cell is a **list of dicts**: `p[0]` = first portion, `[\"grams\"]` = its grams. Exactly HW 6's \"Portions Information\" question. (Newer pandas wants literal JSON text wrapped in `StringIO`; a URL or file name works directly.) *HW 6; Py 22.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-22-q20",
    "label": "20 · Explode  (Read JSON Into pandas)",
    "question": "Starting again from the original `food`, use `.explode()` so that each portion gets its own row. How many rows are there?",
    "code": "food = pd.read_json(StringIO('[{\"id\": 1, \"name\": \"apple\", \"portions\": [{\"grams\": 182}, {\"grams\": 5}]}, {\"id\": 2, \"name\": \"tea\", \"portions\": [{\"grams\": 240}]}]'))\nlong = food.explode(\"portions\")\nlong\n#>    id   name        portions\n#> 0   1  apple  {'grams': 182}\n#> 0   1  apple    {'grams': 5}\n#> 1   2    tea  {'grams': 240}\nlen(long)\n#> 3",
    "comment": "`.explode(col)` repeats the row once per list element (R `unnest_longer`), keeping the original index (0, 0, 1). That's the first step of HW 6's Nutrients question; `pd.DataFrame(long.portions.to_list())` would then spread the dicts into columns. *HW 6.*",
    "key": false,
    "lang": "python",
    "hide": true
   }
  ]
 },
 "quiz-23": {
  "type": "quiz",
  "num": "23",
  "title": "Py 23 quiz: Statistics in Python: SciPy distributions and tests, AR(1), and linear models",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [],
  "pdfs": [],
  "notes": "**20 questions on everything in Py 23, written the way his homework is (HW 4 – HW 6): numbered parts under section headings, each building on the one before.** Write your own answer in a `{python}` chunk first, run it, then click **Show answer** to check the code, the real output (every answer was run) and why it works. Questions also show up in **Self-test**.\n\n**Sections:** Random Variables (14 points) · Tests (14 points) · Time Series (8 points) · Linear Models (14 points)\n\nFirst, execute this\n\n```{python}\nimport numpy as np\nimport pandas as pd\nimport scipy.stats\nimport statsmodels.api as sm\nimport statsmodels.formula.api as smf\nfrom statsmodels.tsa.ar_model import AutoReg\ntips = pd.read_csv(\"https://tinyurl.com/5206tips\")\nmtcars = sm.datasets.get_rdataset(\"mtcars\", \"datasets\").data\n```",
  "takeaways": [],
  "updatedAt": "2026-12-14T17:00:00Z",
  "chunks": [
   {
    "id": "quiz-23-q01",
    "label": "1 · Getting on Base  (Random Variables)",
    "question": "A softball player gets on base with probability 0.4 in each plate appearance. Using `scipy.stats.bernoulli`, what is the probability she does **not** get on base in one appearance, and what are the mean and standard deviation of this random variable?",
    "code": "K = scipy.stats.bernoulli\nK.pmf(k=0, p=0.4)\n#> np.float64(0.6)\nK.mean(p=0.4)\n#> np.float64(0.4)\nK.std(p=0.4)\n#> np.float64(0.4898979485566356)",
    "comment": "Pr(0) = 1 − p = 0.6. Mean = p = 0.4. SD = √(p(1 − p)) = √0.24 = 0.49. R: `dbinom(0, 1, 0.4)`. *Py 23 → Bernoulli.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q02",
    "label": "2 · Simulating Appearances  (Random Variables)",
    "question": "Simulate 1,000 plate appearances for her with `random_state=2102`. What proportion of the simulated appearances did she get on base?",
    "code": "k = scipy.stats.bernoulli.rvs(p=0.4, size=1000, random_state=2102)\nk[:10]\n#> array([0, 1, 1, 1, 1, 1, 0, 1, 1, 1])\nk.mean()\n#> np.float64(0.428)",
    "comment": "`.rvs(size=)` draws random values (R `rbinom(1000, 1, 0.4)`). The mean of 0/1 values is the proportion of 1s, close to 0.4. `random_state` makes it reproducible. *Py 23 → Bernoulli.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q03",
    "label": "3 · Home Runs  (Random Variables)",
    "question": "A team hits home runs at an average rate of 1.2 per game, which we model as Poisson. Compute the probability of exactly 2 home runs in a game, of at most 2, and of 3 or more.",
    "code": "H = scipy.stats.poisson\nH.pmf(2, mu=1.2)\n#> np.float64(0.2168598325767855)\nH.cdf(2, mu=1.2)\n#> np.float64(0.8794870987836302)\n1 - H.cdf(2, mu=1.2)\n#> np.float64(0.12051290121636982)\nH.sf(2, mu=1.2)\n#> np.float64(0.12051290121636986)",
    "comment": "`.pmf` = exactly; `.cdf` = at most (≤); 3 or more = 1 − Pr(≤ 2), which `.sf` (survival function) computes directly. R: `dpois`, `ppois`, `1 - ppois(2, 1.2)`. *Py 23 → Poisson.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q04",
    "label": "4 · Mean and Variance  (Random Variables)",
    "question": "Verify that the mean and the variance of the Poisson in the previous subproblem are equal, both with the methods and with 100,000 simulated games (`random_state=1`).",
    "code": "H.mean(mu=1.2), H.var(mu=1.2)\n#> (np.float64(1.2), np.float64(1.2))\nsim = H.rvs(mu=1.2, size=100_000, random_state=1)\nsim.mean().round(3), sim.var().round(3)\n#> (np.float64(1.197), np.float64(1.191))",
    "comment": "For a Poisson, mean = variance = μ. The simulation gets close (law of large numbers). `100_000` is just 100000 with a separator for readability. *Py 23 → Poisson.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q05",
    "label": "5 · Pitch Speeds  (Random Variables)",
    "question": "Pitch speeds are normally distributed with mean 62 mph and standard deviation 2.5 mph. Using `scipy.stats.Normal`, what fraction of pitches are faster than 65 mph, and what speed is the 90th percentile?",
    "code": "X = scipy.stats.Normal(mu=62, sigma=2.5)\n1 - X.cdf(65)\n#> np.float64(0.11506967022170822)\nX.icdf(0.90)\n#> np.float64(65.2038789138615)",
    "comment": "New-style SciPy: set the parameters once, then `.cdf()` (R `pnorm`) and `.icdf()` (R `qnorm`). About 11.5% of pitches are over 65; 90% are below 65.2 mph. *Py 23 → Normal.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q06",
    "label": "6 · Old-Style Normal  (Random Variables)",
    "question": "Answer the previous subproblem again with the old-style `scipy.stats.norm`, and compute the density at 62.",
    "code": "scipy.stats.norm.sf(65, loc=62, scale=2.5)\n#> np.float64(0.11506967022170822)\nscipy.stats.norm.ppf(0.90, loc=62, scale=2.5)\n#> np.float64(65.2038789138615)\nscipy.stats.norm.pdf(62, loc=62, scale=2.5)\n#> np.float64(0.15957691216057307)",
    "comment": "Old style passes the parameters every time as `loc=` (mean) and `scale=` (SD), and calls the quantile `.ppf`. Same answers. The density at the mean (0.16) is a height, not a probability. *Py 23 → The same normal, old style.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q07",
    "label": "7 · Simulated Speeds  (Random Variables)",
    "question": "Simulate 50 pitch speeds from that normal distribution (use `rng=2102`) and compare their sample mean and standard deviation with 62 and 2.5.",
    "code": "x = X.sample(shape=50, rng=2102)\nx.mean().round(3), x.std(ddof=1).round(3)\n#> (np.float64(62.057), np.float64(2.097))",
    "comment": "`.sample(shape=)` (new style; `.rvs(size=)` in the old style). Sample statistics are near, not equal to, the population values. `ddof=1` = R's `sd()`. *Py 23 → Normal.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q08",
    "label": "8 · One-Sample t Test  (Tests)",
    "question": "Using the 50 simulated speeds `x`, test the null hypothesis that the population mean speed is 62 mph. Report the t statistic, the degrees of freedom, the p-value and a 95% confidence interval.",
    "code": "r = scipy.stats.ttest_1samp(x, popmean=62)\nr.statistic, r.df, r.pvalue\n#> (np.float64(0.1922183435825713), np.int64(49), np.float64(0.848365590494368))\nr.confidence_interval()\n#> ConfidenceInterval(low=np.float64(61.46093842980444), high=np.float64(62.653092581363424))",
    "comment": "df = n − 1 = 49. A large p-value: no evidence against a mean of 62 (true, since that's how we simulated it), and the CI contains 62. R: `t.test(x, mu = 62)`. *Py 23 → One-sample t test.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q09",
    "label": "9 · Lunch vs Dinner Bills  (Tests)",
    "question": "Test whether the mean total bill differs between lunch and dinner, the way R's `t.test()` does by default.",
    "code": "lunch = tips.loc[tips.time == \"Lunch\", \"total_bill\"]\ndinner = tips.loc[tips.time == \"Dinner\", \"total_bill\"]\nlunch.mean().round(2), dinner.mean().round(2)\n#> (np.float64(17.17), np.float64(20.8))\nscipy.stats.ttest_ind(dinner, lunch, equal_var=False)\n#> TtestResult(statistic=np.float64(3.122986183296264), pvalue=np.float64(0.002166573514803896), df=np.float64(143.29265556532653))",
    "comment": "R's default is **Welch's** test, so `equal_var=False` (SciPy's default is the pooled test). p = 0.002: dinner bills are higher on average (\\$20.80 vs \\$17.17). *Py 23 → Two-sample t test.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q10",
    "label": "10 · Pooled vs Welch  (Tests)",
    "question": "Run the pooled version of the previous test. What are its degrees of freedom, and why do they differ from Welch's?",
    "code": "r = scipy.stats.ttest_ind(dinner, lunch)\nr.df, round(r.pvalue, 5)\n#> (np.float64(242.0), np.float64(0.0041))\nlen(dinner) + len(lunch) - 2\n#> 242",
    "comment": "Pooled df = n₁ + n₂ − 2 = 242 (assumes equal variances). Welch estimates df from the two variances (143.3 here, not a whole number). Same conclusion either way here. *Py 23 → Two-sample t test.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q11",
    "label": "11 · KS Test  (Tests)",
    "question": "Use a Kolmogorov–Smirnov test to check whether the distribution of tips is the same for smokers and non-smokers.",
    "code": "s = tips.loc[tips.smoker == \"Yes\", \"tip\"]\nn = tips.loc[tips.smoker == \"No\", \"tip\"]\nscipy.stats.ks_2samp(s, n)\n#> KstestResult(statistic=np.float64(0.07156590472121338), pvalue=np.float64(0.9025966039492076), statistic_location=np.float64(2.83), statistic_sign=np.int8(-1))",
    "comment": "H0: the two samples come from the same distribution. p = 0.90 → no evidence of any difference in tip distributions (center, spread or shape). Not proof they're identical. R: `ks.test(s, n)`. *Py 23 → KS test.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q12",
    "label": "12 · Means vs Distributions  (Tests)",
    "question": "Simulate 300 values from N(0, 1) and 300 from N(0, 2) (use `rng=1` and `rng=2`). Run a t test and a KS test. Which one detects the difference, and why?",
    "code": "a = scipy.stats.Normal(mu=0, sigma=1).sample(300, rng=1)\nb = scipy.stats.Normal(mu=0, sigma=2).sample(300, rng=2)\nscipy.stats.ttest_ind(a, b, equal_var=False).pvalue\n#> np.float64(0.9737955115842866)\nscipy.stats.ks_2samp(a, b).pvalue\n#> np.float64(5.439158189288132e-08)",
    "comment": "Same mean, different spread. The t test only compares **means**, so it finds nothing; the KS test compares whole distributions and rejects strongly. *Py 23 → KS test.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q13",
    "label": "13 · Interpreting a p-value  (Tests)",
    "question": "A classmate runs `ttest_ind` on two groups of 8 and gets p = 0.41. She concludes \"the two groups have the same mean\". What is wrong with that conclusion? Show it with a simulation where the true means differ by 0.5 SD (use `rng=7` and `rng=8`).",
    "code": "g1 = scipy.stats.Normal(mu=0, sigma=1).sample(8, rng=7)\ng2 = scipy.stats.Normal(mu=0.5, sigma=1).sample(8, rng=8)\nscipy.stats.ttest_ind(g1, g2, equal_var=False).pvalue\n#> np.float64(0.502635580904844)",
    "comment": "A large p-value means **no evidence** of a difference, not evidence of no difference. With 8 per group, a real difference of half an SD is usually missed, as here. Say \"we can't tell\" instead. *Py 23 → t tests.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q14",
    "label": "14 · AR(1) Fit  (Time Series)",
    "question": "Load the yearly sunspot data with `sm.datasets.sunspots.load_pandas().data[\"SUNACTIVITY\"]` and fit an AR(1) model. Report the estimated coefficients and their 95% confidence intervals.",
    "code": "y = sm.datasets.sunspots.load_pandas().data[\"SUNACTIVITY\"]\nres = AutoReg(y, lags=[1]).fit()\nres.params\n#> const             8.786942\n#> SUNACTIVITY.L1    0.823787\n#> dtype: float64\nres.conf_int()\n#>                        0          1\n#> const           4.720911  12.852972\n#> SUNACTIVITY.L1  0.760438   0.887136",
    "comment": "`const` = α̂ = 8.79 and `SUNACTIVITY.L1` = ρ̂ = 0.82 (CI 0.76 to 0.89). Call `.conf_int()` on the **fitted** result. *Py 23 → AR(1).*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q15",
    "label": "15 · Long-run Mean  (Time Series)",
    "question": "The AR(1) model is Yₜ = μ(1 − ρ) + ρ·Yₜ₋₁ + εₜ. Use the estimates to compute the long-run mean μ, and compare it with the sample mean.",
    "code": "alpha, rho = res.params\nalpha / (1 - rho)\n#> 49.865527882208795\ny.mean()\n#> np.float64(49.75210355987054)",
    "comment": "The intercept is α = μ(1 − ρ), so μ = α / (1 − ρ) = 49.9, close to the sample mean 49.8. *Py 23 → AR(1).*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q16",
    "label": "16 · AR(1) Is a Regression  (Time Series)",
    "question": "Fit the same model by OLS, regressing `y` on its value in the previous year, and show the coefficients match.",
    "code": "df = pd.DataFrame({\"y\": y, \"ylag\": y.shift(1)}).dropna()\nsmf.ols(\"y ~ ylag\", data=df).fit().params\n#> Intercept    8.786942\n#> ylag         0.823787\n#> dtype: float64",
    "comment": "`.shift(1)` moves values down one row (R `dplyr::lag`); the first year has no lag, so `.dropna()`. Identical coefficients: AR(1) is \"a regression where the only predictor is the lagged outcome\". *Py 23 → AR(1) is just OLS.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q17",
    "label": "17 · Regression of Tips  (Linear Models)",
    "question": "Using `statsmodels.formula.api`, regress `tip` on `total_bill` and `size`. Report the coefficients and the R-squared.",
    "code": "m = smf.ols(\"tip ~ total_bill + size\", data=tips).fit()\nm.params.round(4)\n#> Intercept     0.6689\n#> total_bill    0.0927\n#> size          0.1926\n#> dtype: float64\nm.rsquared.round(3)\n#> np.float64(0.468)",
    "comment": "Like R's `lm(tip ~ total_bill + size, data = tips)`; the intercept is added automatically. Holding size fixed, each extra dollar of bill → 9.3¢ more tip; R² = 0.47. *Py 23 → smf.ols.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q18",
    "label": "18 · Significance  (Linear Models)",
    "question": "Which coefficients in the previous model are significant at the 5% level? Give the p-values and 95% confidence intervals.",
    "code": "m.pvalues.round(4)\n#> Intercept     0.0006\n#> total_bill    0.0000\n#> size          0.0249\n#> dtype: float64\nm.conf_int().round(3)\n#>                 0      1\n#> Intercept   0.288  1.050\n#> total_bill  0.075  0.111\n#> size        0.025  0.361",
    "comment": "All three p-values are below 0.05 and no CI contains 0. These are the `P>|t|` and `[0.025 0.975]` columns of `m.summary()`. *Py 23 → Summaries of OLS.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q19",
    "label": "19 · Design Matrices  (Linear Models)",
    "question": "Build the outcome and design matrices for `mpg ~ wt + hp` on `mtcars` with `patsy.dmatrices`, fit them with `sm.OLS`, and confirm you get the same coefficients as `smf.ols`.",
    "code": "import patsy\ny_m, X_m = patsy.dmatrices(\"mpg ~ wt + hp\", mtcars)\nX_m.design_info.column_names\n#> ['Intercept', 'wt', 'hp']\nsm.OLS(y_m, X_m).fit().params\n#> array([ 3.72272701e+01, -3.87783074e+00, -3.17729470e-02])\nsmf.ols(\"mpg ~ wt + hp\", data=mtcars).fit().params\n#> Intercept    37.227270\n#> wt           -3.877831\n#> hp           -0.031773\n#> dtype: float64",
    "comment": "`dmatrices` adds the `Intercept` column; `sm.OLS` returns an **unlabeled** array, `smf.ols` a labeled Series, same numbers. Each 1,000 lb of weight costs 3.9 mpg holding horsepower fixed. *Py 23 → Patsy; Statsmodels.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-23-q20",
    "label": "20 · Prediction and Residuals  (Linear Models)",
    "question": "Using the `mtcars` model, predict the mpg of a car weighing 3,000 lb (`wt = 3`) with 150 horsepower. Which car has the largest positive residual?",
    "code": "fit = smf.ols(\"mpg ~ wt + hp\", data=mtcars).fit()\nfit.predict(pd.DataFrame({\"wt\": [3], \"hp\": [150]}))\n#> 0    20.827836\n#> dtype: float64\nfit.resid.idxmax(), fit.resid.max().round(2)\n#> ('Toyota Corolla', np.float64(5.85))",
    "comment": "`.predict(new_df)` needs the formula's column names. `.resid` = observed − fitted, indexed by car name, so `.idxmax()` names the car that beats its prediction the most (the Toyota Corolla, by 5.8 mpg). R: `predict(fit, newdata)`, `resid(fit)`. *Py 23 → More R-like way.*",
    "key": false,
    "lang": "python",
    "hide": true
   }
  ]
 },
 "quiz-24": {
  "type": "quiz",
  "num": "24",
  "title": "Review quiz for the final: everything from Py 14 to Py 24, mixed",
  "date": "",
  "exams": [
   "Final"
  ],
  "topics": [],
  "pdfs": [],
  "notes": "**20 questions on the whole Python half, written the way his homework is (HW 4 – HW 6).** Lecture 24 has no new code, so this quiz is a review for the final instead of a quiz on one lecture. Try it without looking anything up, then use the table in **Py 24** to see which lecture to review for each question you missed.\n\nType your answer in the box under a question and press **Check**, or write it in a `{python}` chunk. **Show answer** has the code, the real output (every answer was run) and why it works.\n\n**Sections:** Basic Python and NumPy (8 points) · Penguins (12 points) · Nested Data (6 points) · Distributions and Tests (4 points) · Linear Models (10 points)\n\nFirst, execute this\n\n```{python}\nimport numpy as np\nimport pandas as pd\nimport seaborn as sns\nimport patsy\nimport scipy.stats\nimport statsmodels.api as sm\nimport statsmodels.formula.api as smf\npenguins = sns.load_dataset(\"penguins\")\n```\n\nwhich gives you the Palmer penguins data from Lecture 19. In the boxes on this page the packages and data are already loaded.",
  "takeaways": [],
  "updatedAt": "2026-12-17T17:30:00Z",
  "chunks": [
   {
    "id": "quiz-24-q01",
    "label": "1 · Average per Player  (Basic Python and NumPy)",
    "question": "Execute\n\n```python\nruns = {\"Ava\": [3, 0, 2], \"Bea\": [1, 4, 4], \"Cal\": []}\n```\n\nwhich has the runs each player scored in each of her games. Use a loop to create a dictionary `average` whose keys are the players and whose values are the mean runs per game, rounded to two decimals. A player with no games should get `None`.",
    "code": "runs = {\"Ava\": [3, 0, 2], \"Bea\": [1, 4, 4], \"Cal\": []}\naverage = {}\nfor name, r in runs.items():\n    if r:\n        average[name] = round(sum(r) / len(r), 2)\n    else:\n        average[name] = None\naverage\n#> {'Ava': 1.67, 'Bea': 3.0, 'Cal': None}",
    "comment": "`.items()` gives the key and the value together. `if r:` is False for an empty list, and without that check Cal gives `ZeroDivisionError`. Assigning to `average[name]` adds a key. *Py 15 → Dictionaries; Py 20 → if / else.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q02",
    "label": "2 · Same List or a Copy?  (Basic Python and NumPy)",
    "question": "Without running it, what are `len(fall)`, `len(plan)` and `result` at the end?\n\n```python\nfall = [\"STAT2102\", \"ECON3412\"]\nspring = fall\nspring.append(\"STAT2103\")\nplan = fall.copy()\nresult = plan.append(\"MUSI1123\")\n```",
    "code": "fall = [\"STAT2102\", \"ECON3412\"]\nspring = fall\nspring.append(\"STAT2103\")\nplan = fall.copy()\nresult = plan.append(\"MUSI1123\")\nlen(fall), len(plan), result\n#> (3, 4, None)",
    "comment": "`spring = fall` is a second name for the **same** list, so appending to `spring` changes `fall` (3 courses). `.copy()` makes a new list, so `plan` grows to 4 and `fall` stays at 3. `.append()` changes the list in place and returns `None`, which is why `x = x.append(...)` loses your list. *Py 16 → copies.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q03",
    "label": "3 · A z-Score Function  (Basic Python and NumPy)",
    "question": "Write a function `zscore(x)` that returns (x − mean) / SD for a NumPy array, where the SD divides by n. It should raise a `ValueError` with a helpful message when every value is the same. Use it on `np.array([2., 4., 6.])`.",
    "code": "def zscore(x):\n    sd = x.std()\n    if sd == 0:\n        raise ValueError(\"every value is the same, so the SD is 0\")\n    return (x - x.mean()) / sd\n\nzscore(np.array([2., 4., 6.]))\n#> array([-1.22474487,  0.        ,  1.22474487])\nzscore(np.array([5., 5.]))\n#> ValueError: every value is the same, so the SD is 0",
    "comment": "NumPy's `.std()` divides by **n**, which is what patsy's `standardize()` in Lecture 24 does. pandas' `.std()` divides by n − 1 (like R's `sd()`), so on a Series you would write `.std(ddof=0)`. Don't name your own function `standardize`: patsy would then use yours inside formulas. Check for the problem **before** dividing, or NumPy only warns and returns `nan`. *Py 20 → raise; Py 23 → Two regression traps.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q04",
    "label": "4 · Subsetting Rows  (Basic Python and NumPy)",
    "question": "Execute\n\n```python\nm = np.random.default_rng(2102).normal(loc=2, scale=3, size=(10, 4))\n```\n\nCreate a new matrix `big` with only the **rows** of `m` where the value in the first column is greater than 2. What is its shape, and what is the mean of each of its columns?",
    "code": "m = np.random.default_rng(2102).normal(loc=2, scale=3, size=(10, 4))\nbig = m[m[:, 0] > 2, :]\nbig.shape\n#> (6, 4)\nbig.mean(axis=0)\n#> array([3.55946378, 1.75971805, 3.74074223, 3.22116964])",
    "comment": "`m[:, 0] > 2` is a mask with one True/False per row, so it goes **before** the comma. HW 4 asked for columns, where the mask goes after it: `m[:, m[0, :] > 1]`. `axis=0` goes down the rows and leaves one number per column; `axis=1` gives rowsums. *Py 16 → masks.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q05",
    "label": "5 · Complete Observations  (Penguins)",
    "question": "How many penguins have at least one missing value? Create `complete`, which has only the penguins with no missing values. How many are left?",
    "code": "penguins.isna().any(axis=1).sum()\n#> np.int64(11)\ncomplete = penguins.dropna()\nlen(complete)\n#> 333",
    "comment": "`.isna()` gives a True/False table and `.any(axis=1)` asks \"any True in this row?\". `penguins.isna().sum()` counts per **column** instead; adding those up (19) counts some penguins more than once. *Py 18 → missing values.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q06",
    "label": "6 · Bill Shape  (Penguins)",
    "question": "Create a new column within `complete` called `bill_ratio` that is the bill length divided by the bill depth. Which species has the highest average ratio?",
    "code": "complete = complete.copy()\ncomplete[\"bill_ratio\"] = complete.bill_length_mm / complete.bill_depth_mm\ncomplete.groupby(\"species\").bill_ratio.mean()\n#> species\n#> Adelie       2.121478\n#> Chinstrap    2.653756\n#> Gentoo       3.176602\n#> Name: bill_ratio, dtype: float64\ncomplete.groupby(\"species\").bill_ratio.mean().idxmax()\n#> 'Gentoo'",
    "comment": "A new column needs `complete[\"...\"] =`, not `complete.bill_ratio =`. Arithmetic on two columns works row by row. `.idxmax()` gives the **label** of the largest value, `.max()` the value itself. *Py 18 → new columns; Py 21 → groupby.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q07",
    "label": "7 · The Heaviest Penguin  (Penguins)",
    "question": "What are the species, island and body mass of the heaviest penguin in `complete`?",
    "code": "complete.loc[complete.body_mass_g.idxmax(), [\"species\", \"island\", \"body_mass_g\"]]\n#> species        Gentoo\n#> island         Biscoe\n#> body_mass_g    6300.0\n#> Name: 237, dtype: object",
    "comment": "`.idxmax()` returns a row **label**, so it goes in `.loc`, not `.iloc`. After `.dropna()` the labels have gaps, so `.iloc` would give a different penguin. *Py 18 → .loc / .iloc.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q08",
    "label": "8 · Species by Sex  (Penguins)",
    "question": "Make a table of the mean body mass with `species` in the rows and `sex` in the columns. In which species is the difference between males and females the largest?",
    "code": "mass = complete.pivot_table(index=\"species\", columns=\"sex\",\n                            values=\"body_mass_g\", aggfunc=\"mean\")\nmass.round(1)\n#> sex        Female    Male\n#> species                  \n#> Adelie     3368.8  4043.5\n#> Chinstrap  3527.2  3939.0\n#> Gentoo     4679.7  5484.8\n(mass[\"Male\"] - mass[\"Female\"]).round(1)\n#> species\n#> Adelie       674.7\n#> Chinstrap    411.8\n#> Gentoo       805.1\n#> dtype: float64\n(mass[\"Male\"] - mass[\"Female\"]).idxmax()\n#> 'Gentoo'",
    "comment": "`pivot_table` groups by both variables and spreads `sex` into columns. The same table: `complete.groupby([\"species\", \"sex\"]).body_mass_g.mean().unstack()`. *Py 21 → pivot_table.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q09",
    "label": "9 · Wide to Long  (Penguins)",
    "question": "Make a dataframe `long` that is tidy by measurement-within-penguin: keep `species`, put the names `bill_length_mm`, `bill_depth_mm` and `flipper_length_mm` in a column `measure` and the values in a column `mm`. How many rows does it have, and what is the mean of each measure for each species?",
    "code": "long = complete.melt(id_vars=\"species\",\n                     value_vars=[\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\"],\n                     var_name=\"measure\", value_name=\"mm\")\nlen(long)\n#> 999\nlong.groupby([\"species\", \"measure\"]).mm.mean().round(1)\n#> species    measure          \n#> Adelie     bill_depth_mm         18.3\n#>            bill_length_mm        38.8\n#>            flipper_length_mm    190.1\n#> Chinstrap  bill_depth_mm         18.4\n#>            bill_length_mm        48.8\n#>            flipper_length_mm    195.8\n#> Gentoo     bill_depth_mm         15.0\n#>            bill_length_mm        47.6\n#>            flipper_length_mm    217.2\n#> Name: mm, dtype: float64",
    "comment": "`melt` is R's `pivot_longer()`: `id_vars` stay, `value_vars` are stacked. Three measures for each of 333 penguins = 999 rows. *Py 21 → melt.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q10",
    "label": "10 · A Scatterplot  (Penguins)",
    "question": "Make a scatterplot of body mass against flipper length, using `complete`. What does it suggest about the relationship?",
    "code": "import matplotlib.pyplot as plt\ncomplete.plot.scatter(x=\"flipper_length_mm\", y=\"body_mass_g\")\nplt.show()",
    "comment": "\"Body mass **against** flipper length\" puts body mass on y. The relationship is positive and close to linear, so the regressions at the end of this quiz are reasonable. With plotnine: `p9.ggplot(complete, p9.aes(x=\"flipper_length_mm\", y=\"body_mass_g\")) + p9.geom_point()`. *Py 19 → pandas plots.*\n\n[![Plot for question 10](files/plots/quiz24-q10.png)](files/plots/quiz24-q10.png)",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q11",
    "label": "11 · Flattening Games  (Nested Data)",
    "question": "Execute\n\n```python\ngames = [\n    {\"date\": \"2026-04-04\", \"opponent\": \"Yale\",\n     \"pitchers\": [{\"name\": \"Ava\", \"ip\": 5, \"so\": 7}, {\"name\": \"Bea\", \"ip\": 2, \"so\": 1}]},\n    {\"date\": \"2026-04-05\", \"opponent\": \"Yale\",\n     \"pitchers\": [{\"name\": \"Ava\", \"ip\": 7, \"so\": 9}]},\n    {\"date\": \"2026-04-11\", \"opponent\": \"Brown\",\n     \"pitchers\": [{\"name\": \"Cal\", \"ip\": 4, \"so\": 3}, {\"name\": \"Ava\", \"ip\": 3, \"so\": 4}]},\n    {\"date\": \"2026-04-12\", \"opponent\": \"Penn\", \"pitchers\": []}\n]\n```\n\nCreate a dataframe `lines` with one row per pitcher per game and the columns `opponent`, `name`, `ip` and `so`. How many rows does it have, and which game is missing from it?",
    "code": "games = [\n    {\"date\": \"2026-04-04\", \"opponent\": \"Yale\",\n     \"pitchers\": [{\"name\": \"Ava\", \"ip\": 5, \"so\": 7}, {\"name\": \"Bea\", \"ip\": 2, \"so\": 1}]},\n    {\"date\": \"2026-04-05\", \"opponent\": \"Yale\",\n     \"pitchers\": [{\"name\": \"Ava\", \"ip\": 7, \"so\": 9}]},\n    {\"date\": \"2026-04-11\", \"opponent\": \"Brown\",\n     \"pitchers\": [{\"name\": \"Cal\", \"ip\": 4, \"so\": 3}, {\"name\": \"Ava\", \"ip\": 3, \"so\": 4}]},\n    {\"date\": \"2026-04-12\", \"opponent\": \"Penn\", \"pitchers\": []}\n]\nrows = []\nfor game in games:\n    for p in game[\"pitchers\"]:\n        rows.append({\"opponent\": game[\"opponent\"], \"name\": p[\"name\"],\n                     \"ip\": p[\"ip\"], \"so\": p[\"so\"]})\nlines = pd.DataFrame(rows)\nlines\n#>   opponent name  ip  so\n#> 0     Yale  Ava   5   7\n#> 1     Yale  Bea   2   1\n#> 2     Yale  Ava   7   9\n#> 3    Brown  Cal   4   3\n#> 4    Brown  Ava   3   4\nlen(lines)\n#> 5\nset(g[\"opponent\"] for g in games) - set(lines.opponent)\n#> {'Penn'}",
    "comment": "One loop per level: games, then the pitchers inside each game. The Penn game has an empty list, so the inner loop never runs and the game disappears with no error, like the NYT articles with no authors. One line instead: `pd.json_normalize(games, record_path=\"pitchers\", meta=\"opponent\")`. *Py 22 → step_two, data loss.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q12",
    "label": "12 · Strikeouts per 7 Innings  (Nested Data)",
    "question": "Using `lines`, compute the number of strikeouts per 7 innings for each pitcher over all of her games.",
    "code": "totals = lines.groupby(\"name\")[[\"ip\", \"so\"]].sum()\n(7 * totals.so / totals.ip).round(2)\n#> name\n#> Ava    9.33\n#> Bea    3.50\n#> Cal    5.25\n#> dtype: float64",
    "comment": "Add up first, then divide. Averaging the rate from each game gives a different answer (9.38 instead of 9.33 for Ava), because a 3-inning game would count as much as a 7-inning game. *Py 21 → split-apply-combine.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q13",
    "label": "13 · Joining the Roster  (Nested Data)",
    "question": "Execute\n\n```python\nroster = pd.DataFrame({\"name\": [\"Ava\", \"Bea\", \"Dee\"],\n                       \"year\": [2027, 2028, 2029]})\n```\n\nAdd the graduation year to `lines` without losing any rows of `lines`. Who is missing from the roster? How many rows would an inner join have?",
    "code": "roster = pd.DataFrame({\"name\": [\"Ava\", \"Bea\", \"Dee\"],\n                       \"year\": [2027, 2028, 2029]})\nboth = lines.merge(roster, on=\"name\", how=\"left\")\nboth\n#>   opponent name  ip  so    year\n#> 0     Yale  Ava   5   7  2027.0\n#> 1     Yale  Bea   2   1  2028.0\n#> 2     Yale  Ava   7   9  2027.0\n#> 3    Brown  Cal   4   3     NaN\n#> 4    Brown  Ava   3   4  2027.0\nboth.loc[both.year.isna(), \"name\"].unique().tolist()\n#> ['Cal']\nlen(lines.merge(roster, on=\"name\"))\n#> 4",
    "comment": "`how=\"left\"` keeps every row of the left table and fills in `NaN` where there is no match. `merge` is an **inner** join by default, which drops Cal without telling you. Dee pitched in no games, so neither version has her. `year` became a float because `NaN` is a float. *Py 21 → merge; Rec 12.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q14",
    "label": "14 · Two Species  (Distributions and Tests)",
    "question": "Do Adelie and Chinstrap penguins in `complete` have the same mean body mass? Test it without assuming equal variances. Then test whether the two body mass **distributions** are the same.",
    "code": "a = complete.loc[complete.species == \"Adelie\", \"body_mass_g\"]\nc = complete.loc[complete.species == \"Chinstrap\", \"body_mass_g\"]\na.mean().round(1), c.mean().round(1)\n#> (np.float64(3706.2), np.float64(3733.1))\nscipy.stats.ttest_ind(a, c, equal_var=False)\n#> TtestResult(statistic=np.float64(-0.44792967534690686), pvalue=np.float64(0.6548333152810651), df=np.float64(154.03261935924448))\nscipy.stats.ks_2samp(a, c)\n#> KstestResult(statistic=np.float64(0.12026591458501208), pvalue=np.float64(0.4680655161653631), statistic_location=np.float64(3200.0), statistic_sign=np.int8(1))",
    "comment": "`equal_var=False` is Welch's test, which R's `t.test()` uses by default; SciPy's default assumes equal variances. p = 0.65 for the means and p = 0.47 for the distributions, so there is no evidence of a difference in either. That is not proof that the two species weigh the same. *Py 23 → Two-sample t test; KS test.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q15",
    "label": "15 · A Normal Model  (Distributions and Tests)",
    "question": "Suppose the body mass of Adelie penguins is normal with the mean and standard deviation (with n − 1) in `complete`. According to this model, what proportion weigh more than 4,500 grams? What proportion of the Adelie penguins in the data do?",
    "code": "X = scipy.stats.Normal(mu=a.mean(), sigma=a.std())\n1 - X.cdf(4500)\n#> np.float64(0.041732851119941294)\n(a > 4500).mean()\n#> np.float64(0.04794520547945205)",
    "comment": "About 4.2% under the model and 4.8% in the data, so the model is close here. pandas' `.std()` already uses n − 1. The mean of a True/False Series is the proportion of `True`. Old style: `scipy.stats.norm.sf(4500, loc=a.mean(), scale=a.std())`. *Py 23 → Normal.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q16",
    "label": "16 · Design Matrix  (Linear Models)",
    "question": "Use `patsy.dmatrices` on `complete` to make `y` and `X` for a regression of `body_mass_g` on `flipper_length_mm` and the standardized `bill_length_mm`. What are the shape and the column names of `X`? What is the shape if you use the original `penguins` instead?",
    "code": "f = \"body_mass_g ~ flipper_length_mm + standardize(bill_length_mm)\"\ny, X = patsy.dmatrices(f, complete)\nX.shape\n#> (333, 3)\nX.design_info.column_names\n#> ['Intercept', 'flipper_length_mm', 'standardize(bill_length_mm)']\npatsy.dmatrices(f, penguins)[1].shape\n#> (0, 3)",
    "comment": "The formula adds the `Intercept` column, so 2 predictors give 3 columns. With the original `penguins` you get **0 rows** and no error: 2 bill lengths are missing, so the mean that `standardize()` computes is `NaN`, every standardized value is `NaN`, and patsy drops every row. Use `.dropna()` first. *Py 24 → Missing values and standardize().*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q17",
    "label": "17 · Statsmodels  (Linear Models)",
    "question": "Fit that regression by OLS using the matrices `y` and `X`. Report the coefficients and the R-squared.",
    "code": "results = sm.OLS(y, X).fit()\nresults.params\n#> array([-5618.15601445,    48.88969177,    27.07619897])\nresults.rsquared\n#> np.float64(0.7627425336380345)",
    "comment": "The order is the order of the columns of `X`: intercept, flipper, standardized bill. Holding bill length fixed, 1 mm more flipper goes with about 49 grams more body mass. R² = 0.76: the two predictors account for 76% of the variation in body mass. The outcome comes **first** in `sm.OLS(y, X)`, and nothing is estimated until `.fit()`. *Py 24 → Statsmodels.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q18",
    "label": "18 · The R-like Way  (Linear Models)",
    "question": "Fit the same regression with `smf.ols`. Then predict the body mass of a penguin with a 200 mm flipper and a 45 mm bill.",
    "code": "f = \"body_mass_g ~ flipper_length_mm + standardize(bill_length_mm)\"\nfit = smf.ols(f, data=complete).fit()\nfit.params\n#> Intercept                     -5618.156014\n#> flipper_length_mm                48.889692\n#> standardize(bill_length_mm)      27.076199\n#> dtype: float64\nnew = pd.DataFrame({\"flipper_length_mm\": [200], \"bill_length_mm\": [45]})\nfit.predict(new)\n#> 0    4164.776679\n#> dtype: float64",
    "comment": "The coefficients match, now with names. Give `.predict()` the **raw** 45: patsy remembers the mean and SD of the original data and standardizes it for you. The column names have to match the formula. *Py 24 → More R-like way.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q19",
    "label": "19 · Reading the Summary  (Linear Models)",
    "question": "These lines are from `results.summary()` in Lecture 24, with one number removed:\n\n```\nNo. Observations:   5      R-squared:   0.042\n\n                     coef   std err        t    P>|t|    [0.025    0.975]\nIntercept          0.5173     3.467    0.149    0.895   -14.401    15.436\nx0                -0.0791     1.057        ?    0.947    -4.628     4.470\nstandardize(x1)   -0.4427     1.495   -0.296    0.795    -6.876     5.990\n```\n\nWhat is the missing t statistic? How many residual degrees of freedom are there? How many of the three coefficients are significant at the 5% level?",
    "code": "round(-0.0791 / 1.057, 3)\n#> -0.075\n5 - 3\n#> 2",
    "comment": "t = coef / std err = −0.075. Residual df = observations − coefficients = 5 − 3 = 2 (the intercept counts). **None** are significant: every p-value is above 0.05 and every interval contains 0, which are two ways of saying the same thing. *Py 24 → Summaries of OLS.*",
    "key": false,
    "lang": "python",
    "hide": true
   },
   {
    "id": "quiz-24-q20",
    "label": "20 · Does Standardizing Matter?  (Linear Models)",
    "question": "Fit the regression again with the raw `bill_length_mm` instead of the standardized one. Compare the bill length coefficient, its t statistic and the R-squared of the two fits. Which of them change?",
    "code": "raw = smf.ols(\"body_mass_g ~ flipper_length_mm + bill_length_mm\", data=complete).fit()\nraw.params[\"bill_length_mm\"], fit.params[\"standardize(bill_length_mm)\"]\n#> (np.float64(4.958601257760243), np.float64(27.076198973756167))\nraw.tvalues[\"bill_length_mm\"], fit.tvalues[\"standardize(bill_length_mm)\"]\n#> (np.float64(0.9511070010073763), np.float64(0.9511070010074008))\nraw.rsquared, fit.rsquared\n#> (np.float64(0.7627425336380346), np.float64(0.7627425336380345))",
    "comment": "Only the coefficient (and the intercept) changes. 4.96 is grams per **1 mm** of bill; 27.08 is grams per **1 SD** of bill (5.46 mm), and 4.96 × 5.46 = 27.08. The t statistic (0.95), p-value, R² and predictions are the same, because it is the same model in different units. *Py 24 → Summaries of OLS; Py 23 → Two regression traps.*",
    "key": false,
    "lang": "python",
    "hide": true
   }
  ]
 }
};
