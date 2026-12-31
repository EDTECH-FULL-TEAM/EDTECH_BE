'use strict';

const { T, E, F, keys, rule, sec, table } = require('../kit');

module.exports = {
  subject: 'computer',
  topic: 'ms_excel',
  title: T('MS Excel', 'এমএস এক্সেল (MS Excel)'),
  emoji: '📊',
  intro: T(
    'Excel is a page full of boxes that can calculate. A shop bill, a marks list or a salary sheet is easy to make in it. The exam asks keys, small formulas and what the errors mean.',
    'Excel হল ঘরকাটা একটি পাতা, যা নিজে হিসাব করতে পারে। দোকানের বিল, নম্বরের তালিকা, মাইনের হিসাব এতে সহজে হয়। পরীক্ষায় আসে key, ছোট ছোট formula আর error-এর মানে।',
  ),
  levels: [
    {
      level: 'basic',
      sections: [
        sec('Workbook, sheet, cell', 'Workbook, sheet আর cell',
          T(`- An Excel file is a **workbook**. It has one or more **worksheets**. A new workbook in Excel 2021 has **1** sheet.
- **Columns** go down the page and have letters: A, B, C. **Rows** go across and have numbers: 1, 2, 3.
- The box where they meet is a **cell**. Its address is letter first, then number: **B3** = column B, row 3.
- **A1:B3** is a **range**: all cells from A1 to B3, which is 2 columns × 3 rows = 6 cells.`,
          `- Excel-এর file-কে বলে **workbook**। তাতে এক বা একাধিক **worksheet** থাকে। Excel 2021-এ নতুন workbook-এ থাকে **1**টি sheet।
- **Column** উপর থেকে নিচে, নাম অক্ষরে: A, B, C। **Row** পাশাপাশি, নাম সংখ্যায়: 1, 2, 3।
- যে ঘরে দুটো মেলে সেটি **cell**। ঠিকানায় আগে অক্ষর, পরে সংখ্যা: **B3** = column B, row 3।
- **A1:B3** একটি **range**: A1 থেকে B3 পর্যন্ত সব cell, মানে 2 column × 3 row = 6টি cell।`),
          table([['Limit in one sheet', 'এক sheet-এর সীমা'], ['Number', 'সংখ্যা']], [
            [['Rows', 'Row'], '**1,048,576**'],
            [['Columns', 'Column'], ['**16,384** (the last is **XFD**)', '**16,384** (শেষটি **XFD**)']],
            [['Characters in one cell', 'এক cell-এ অক্ষর'], '**32,767**'],
          ])),
        sec('Parts of the window', 'পর্দার অংশ',
          T(`- **Name Box** (left of the formula bar): shows the address of the active cell.
- **Formula bar**: shows what is really in the cell. If C1 has ${F('=10+5')}, the cell shows 15 but the formula bar shows ${F('=10+5')}. Click here, or press **F2**, to edit.
- **Fill handle**: the small square at the bottom-right corner of the cell. Drag it to copy or to continue a series: 2, 4 becomes 6, 8.
- By default numbers sit at the **right** of a cell and text at the **left**.`,
          `- **Name Box** (formula bar-এর বাঁদিকে): active cell-এর ঠিকানা দেখায়।
- **Formula bar**: cell-এ আসলে কী আছে তা দেখায়। C1-এ ${F('=10+5')} থাকলে cell-এ দেখাবে 15, কিন্তু formula bar-এ ${F('=10+5')}। বদলাতে এখানে click করো, বা **F2** চাপো।
- **Fill handle**: cell-এর নিচে ডান কোণের ছোট চৌকো দাগ। টানলে copy হয় বা ধারা এগোয়: 2, 4 থেকে 6, 8।
- সাধারণত সংখ্যা বসে cell-এর **ডানদিকে**, লেখা **বাঁদিকে**।`)),
        sec('Every formula starts with =', 'Formula শুরু হয় = দিয়ে',
          T('Without the equal sign Excel takes it as ordinary text.', 'সমান চিহ্ন না দিলে Excel সেটিকে সাধারণ লেখা ধরে।'),
          table([['Sign', 'চিহ্ন'], ['Meaning', 'মানে'], ['Example', 'উদাহরণ']], [
            ['`+` `-`', ['add, subtract', 'যোগ, বিয়োগ'], `${F('=8-3')} → 5`],
            ['`*`', ['multiply', 'গুণ'], `${F('=4*3')} → 12`],
            ['`/`', ['divide', 'ভাগ'], `${F('=12/4')} → 3`],
            ['`^`', ['power', 'ঘাত (power)'], `${F('=2^3')} → 8`],
            ['`&`', ['joins text', 'লেখা জোড়ে'], `${F('="Kol"&"kata"')} → Kolkata`],
            ['`<>`', ['not equal', 'সমান নয়'], `${F('=5<>3')} → TRUE`],
          ]),
          T(`Order of work: **brackets, minus sign, %, power, × and ÷, + and −, &, comparison**. Equal ones go left to right.

${F('=2+3*4')} is 14, not 20.`,
          `কাজের ক্রম: **bracket, ঋণ চিহ্ন, %, power, গুণ-ভাগ, যোগ-বিয়োগ, &, তুলনা**। সমান মানের হলে বাঁ থেকে ডানে।

${F('=2+3*4')} হয় 14, 20 নয়।`)),
        sec('The first functions', 'প্রথম কয়েকটি function',
          T('Suppose A1 = 10, A2 = 20, A3 is empty, A4 = Rina (a name), A5 = 0. Type each one as `=SUM(A1:A5)`.', 'ধরো A1 = 10, A2 = 20, A3 ফাঁকা, A4 = Rina (একটি নাম), A5 = 0। প্রতিটি লেখা হয় `=SUM(A1:A5)` এভাবে।'),
          table(['Function', ['What it does', 'কাজ'], ['Answer', 'উত্তর']], [
            ['`=SUM`', ['adds the numbers', 'সংখ্যাগুলো যোগ'], '30'],
            ['`=AVERAGE`', ['sum ÷ how many numbers (0 counts, empty and text do not)', 'যোগফল ÷ কটি সংখ্যা (0 ধরে, ফাঁকা আর লেখা ধরে না)'], '30 ÷ 3 = 10'],
            ['`=MAX`', ['largest', 'সবচেয়ে বড়'], '20'],
            ['`=MIN`', ['smallest', 'সবচেয়ে ছোট'], '0'],
            ['`=COUNT`', ['how many **numbers**', 'কটি **সংখ্যা**'], '3'],
            ['`=COUNTA`', ['how many cells are **not empty**', 'কটি cell **ফাঁকা নয়**'], '4'],
            ['`=COUNTBLANK`', ['how many are empty', 'কটি ফাঁকা'], '1'],
          ]),
          T('Dates are stored as numbers, so COUNT counts a date too.', 'তারিখ ভিতরে সংখ্যা হিসেবে থাকে, তাই COUNT তারিখও গোনে।')),
        sec('First keys', 'প্রথমে যে key শিখবে',
          keys([
            ['F2', 'Edit the active cell', 'Active cell বদলানো'],
            ['Enter / Shift + Enter', 'Finish and go down / up', 'লেখা শেষ, নিচে / উপরে যাওয়া'],
            ['Tab', 'Finish and go right', 'লেখা শেষ, ডানে যাওয়া'],
            ['Esc', 'Cancel what you are typing', 'যা লিখছ বাতিল'],
            ['Alt + Enter', 'New line inside the cell', 'Cell-এর ভিতরে নতুন লাইন'],
            ['Alt + =', 'AutoSum', 'AutoSum'],
            ['Ctrl + ;', "Today's date (does not change later)", 'আজকের তারিখ (পরে বদলায় না)'],
            ['Ctrl + Shift + :', 'Time now', 'এখনকার সময়'],
            ['Ctrl + O / S / W', 'Open / save / close workbook', 'Workbook খোলা / save / বন্ধ'],
            ['F12', 'Save As', 'Save As'],
            ['Ctrl + Home', 'Go to A1', 'A1-এ যাওয়া'],
          ])),
      ],
      examples: [
        E(T('How many cells are in B2:D5?', 'B2:D5-এ কটি cell?'), [
          T('Columns B, C, D: 3.', 'Column B, C, D: 3টি।'),
          T('Rows 2, 3, 4, 5: 4.', 'Row 2, 3, 4, 5: 4টি।'),
          T('3 × 4 = 12.', 'গুণ করো: 3 × 4 = 12।'),
        ], T('**12**', 'উত্তর: **12টি**')),
        E(T(`What does ${F('=20-6/2*3')} give?`, `${F('=20-6/2*3')} কত হবে?`), [
          T('Divide and multiply first, left to right: 6/2 = 3, then 3 × 3 = 9.', 'আগে ভাগ-গুণ, বাঁ থেকে ডানে: 6/2 = 3, তারপর 3 × 3 = 9।'),
          T('Then subtract: 20 − 9 = 11.', 'তারপর বিয়োগ: 20 − 9 = 11।'),
        ], T('**11**', 'উত্তর: **11**')),
        E(T('A1 = 30, A2 is empty, A3 = 60. What is the AVERAGE of A1:A3?', 'A1 = 30, A2 ফাঁকা, A3 = 60। A1:A3-এর AVERAGE কত?'), [
          T('Sum = 90.', 'যোগফল = 90।'),
          T('The empty cell is left out, so there are 2 numbers.', 'ফাঁকা cell বাদ, তাই সংখ্যা 2টি।'),
          T('90 ÷ 2 = 45.', 'গড়: 90 ÷ 2 = 45।'),
        ], T('**45** (not 30)', 'উত্তর: **45** (30 নয়)')),
        E(T('B1 = 8, B2 = Yes, B3 = a date, B4 is empty. Find COUNT and COUNTA of B1:B4.', 'B1 = 8, B2 = Yes, B3 = একটি তারিখ, B4 ফাঁকা। B1:B4-এর COUNT আর COUNTA কত?'), [
          T('COUNT takes numbers: 8 and the date.', 'COUNT শুধু সংখ্যা ধরে: 8 আর তারিখ।'),
          T('COUNTA takes everything that is not empty: 8, Yes, the date.', 'COUNTA ফাঁকা নয় এমন সব ধরে: 8, Yes, তারিখ।'),
        ], T('**COUNT 2, COUNTA 3**', 'উত্তর: **COUNT 2, COUNTA 3**')),
        E(T('You want today\'s date to stay the same tomorrow. Key or =TODAY()?', 'আজকের তারিখ কালও একই থাকবে, এমন চাও। Key না =TODAY()?'), [
          T('TODAY() shows the new date each day.', 'TODAY() রোজ নতুন তারিখ দেখায়।'),
          T('The key types a fixed date.', 'Key চাপলে স্থির তারিখ বসে।'),
        ], T('**Ctrl + ;**', 'উত্তর: **Ctrl + ;**')),
      ],
    },
    {
      level: 'intermediate',
      sections: [
        sec('What changes when a formula is copied', 'Formula copy করলে কী বদলায়',
          T('A dollar sign locks the part just after it. **F4** puts and changes the dollar signs.', 'Dollar চিহ্ন ঠিক তার পরের অংশকে আটকে রাখে। **F4** চাপলে dollar চিহ্ন বসে ও বদলায়।'),
          table([['Written', 'লেখা'], ['Column', 'Column'], ['Row', 'Row']], [
            [`${F('A1')} Relative`, ['changes', 'বদলায়'], ['changes', 'বদলায়']],
            [`${F('$A$1')} Absolute`, ['locked', 'আটকানো'], ['locked', 'আটকানো']],
            [`${F('$A1')} Mixed`, ['locked', 'আটকানো'], ['changes', 'বদলায়']],
            [`${F('A$1')} Mixed`, ['changes', 'বদলায়'], ['locked', 'আটকানো']],
          ]),
          T(`Excel uses **relative** references unless you add a dollar sign.

**How to find the new formula:** count how many rows down and columns right the formula moved. Add the same to each part that has no dollar sign.

D1 has ${F('=A$1+$B1')}. Copy to E3: 1 column right, 2 rows down.
A${'&#36;'}1 → column moves: B${'&#36;'}1. ${'&#36;'}B1 → row moves: ${'&#36;'}B3.
Result: ${F('=B$1+$B3')}

**Cut** and paste is different: the formula stays exactly the same.`,
          `Dollar চিহ্ন না দিলে Excel **relative** ধরে।

**নতুন formula বের করার উপায়:** কত row নিচে আর কত column ডানে গেল গোনো। যে অংশে dollar নেই, শুধু সেখানে ততটা যোগ করো।

D1-এ আছে ${F('=A$1+$B1')}। E3-তে copy করলে: 1 column ডানে, 2 row নিচে।
A${'&#36;'}1 → column এগোয়: B${'&#36;'}1। ${'&#36;'}B1 → row এগোয়: ${'&#36;'}B3।
ফল: ${F('=B$1+$B3')}

**Cut** করে paste করলে আলাদা: formula হুবহু একই থাকে।`)),
        sec('IF, AND, OR, NOT', 'শর্তের function: IF, AND, OR, NOT',
          T(`${F('=IF(test, value if yes, value if no)')}

- **AND**: TRUE only if **all** are true.
- **OR**: TRUE if **at least one** is true.
- **NOT**: turns TRUE into FALSE and the other way.
- **IFERROR(formula, "Check")**: shows Check in place of an error.

Watch the edge: with **A1 = 40**, ${F('A1>40')} is FALSE but ${F('A1>=40')} is TRUE.

An IF inside another IF is read from the left. Stop at the first test that is true.`,
          `${F('=IF(শর্ত, হ্যাঁ হলে, না হলে)')}

- **AND**: **সবগুলো** সত্যি হলে তবেই TRUE।
- **OR**: **একটিও** সত্যি হলে TRUE।
- **NOT**: TRUE-কে FALSE করে, FALSE-কে TRUE।
- **IFERROR(formula, "Check")**: error এলে তার বদলে Check দেখায়।

কিনারায় খেয়াল রাখো: **A1 = 40** হলে ${F('A1>40')} হয় FALSE, কিন্তু ${F('A1>=40')} হয় TRUE।

IF-এর ভিতরে IF থাকলে বাঁ থেকে পড়ো। যে শর্ত প্রথম সত্যি হবে সেখানেই থামো।`)),
        sec('Count and add with a condition', 'শর্ত দিয়ে গোনা আর যোগ',
          T(`- ${F('=COUNTIF(A1:A6,">=50")')}: how many cells are 50 or more
- ${F('=COUNTIF(A1:A5,"R*")')}: how many begin with R (\`*\` = any letters)
- ${F('=SUMIF(A1:A4,"Pen",B1:B4)')}: find Pen in A, add the numbers beside it in B
- ${F('=SUMIFS(C1:C4,A1:A4,"East",B1:B4,"Pen")')}: add C where **both** conditions match
- ${F('=AVERAGEIF(A1:A5,">50")')}: average of cells above 50`,
          `- ${F('=COUNTIF(A1:A6,">=50")')}: কটি cell 50 বা বেশি
- ${F('=COUNTIF(A1:A5,"R*")')}: কটি R দিয়ে শুরু (\`*\` মানে যে কোনো অক্ষর)
- ${F('=SUMIF(A1:A4,"Pen",B1:B4)')}: A-তে Pen খোঁজে, পাশের B-র সংখ্যা যোগ করে
- ${F('=SUMIFS(C1:C4,A1:A4,"East",B1:B4,"Pen")')}: **দুটি** শর্তই মিললে C যোগ
- ${F('=AVERAGEIF(A1:A5,">50")')}: 50-এর বেশি cell-এর গড়`),
          T('In SUMIF the range to add comes **last**. In SUMIFS it comes **first**.', 'SUMIF-এ যে range যোগ হবে সেটি **শেষে**। SUMIFS-এ সেটি **প্রথমে**।')),
        sec('Functions for text', 'লেখার function',
          table([['Function → answer', 'Function → উত্তর'], ['What it does', 'কাজ']], [
            [`${F('=LEFT("Kolkata",3)')} → Kol`, ['3 letters from the left', 'বাঁদিক থেকে 3 অক্ষর']],
            [`${F('=RIGHT("Kolkata",2)')} → ta`, ['2 letters from the right', 'ডানদিক থেকে 2 অক্ষর']],
            [`${F('=MID("Kolkata",4,2)')} → ka`, ['start at letter 4, take 2', '4 নম্বর অক্ষর থেকে 2টি']],
            [`${F('=LEN("New Town")')} → 8`, ['number of characters, space too', 'কটি অক্ষর, space-ও ধরে']],
            [`${F('=UPPER("wb")')} → WB`, ['capital letters', 'সব বড় হাতের']],
            [`${F('=LOWER("WB")')} → wb`, ['small letters', 'সব ছোট হাতের']],
            [`${F('=PROPER("asha roy")')} → Asha Roy`, ['first letter of each word capital', 'প্রতি শব্দের প্রথম অক্ষর বড়']],
            [`${F('=TRIM("  Asha   Roy ")')} → Asha Roy`, ['removes extra spaces, keeps one between words', 'বাড়তি space বাদ, দুই শব্দের মাঝে একটি থাকে']],
            [`${F('=SUBSTITUTE("1-2-3","-","/")')} → 1/2/3`, ['changes one piece of text into another', 'একটি লেখার জায়গায় অন্যটি']],
            [`${F('=REPT("*",4)')} → \\*\\*\\*\\*`, ['repeats', 'বারবার লেখে']],
          ])),
        sec('What each error says', 'কোন error কী বলে',
          table([['You see', 'যা দেখায়'], ['Reason', 'কারণ']], [
            ['`#DIV/0!`', ['divided by 0 or by an empty cell', '0 বা ফাঁকা cell দিয়ে ভাগ']],
            ['`#NAME?`', ['Excel does not know the name, as in =SUMM(A1:A3)', 'নামটা Excel চেনে না, যেমন =SUMM(A1:A3)']],
            ['`#VALUE!`', ['wrong kind of value, such as a word + 5', 'ভুল ধরনের মান, যেমন শব্দ + 5']],
            ['`#REF!`', ['the cell it used was deleted, or VLOOKUP asks for a column outside the table', 'যে cell ব্যবহার করছিল সেটি মোছা, বা VLOOKUP table-এর বাইরের column চাইছে']],
            ['`#N/A`', ['the value was not found', 'মান খুঁজে পাওয়া যায়নি']],
            ['`#####`', ['not an error in the sum: the column is too narrow, or the date is negative', 'হিসাবের ভুল নয়: column সরু, বা তারিখ ঋণাত্মক']],
          ]),
          T(`**Circular reference**: a formula that uses its own cell, such as ${F('=SUM(A1:A3)')} typed in A3.`,
            `**Circular reference**: formula নিজের cell-কেই ব্যবহার করছে, যেমন A3-তেই লেখা ${F('=SUM(A1:A3)')}।`)),
        sec('Which tab?', 'কোন tab-এ কী',
          table(['Tab', ['Main things', 'প্রধান জিনিস']], [
            ['**Home**', 'Font, Alignment (Wrap Text, Merge & Center), Number, Styles (Conditional Formatting), Sort & Filter, Find & Select'],
            ['**Insert**', 'Table, PivotTable, Charts, Recommended Charts, Sparklines, Slicer, Link'],
            ['**Page Layout**', 'Margins, Orientation, Print Area, Print Titles'],
            ['**Formulas**', 'Insert Function, AutoSum, Define Name, Trace Precedents, Calculation'],
            ['**Data**', 'Sort, Filter, Text to Columns, Remove Duplicates, Data Validation, What-If Analysis, Subtotal'],
            ['**Review**', 'Spelling, Comments, Protect Sheet, Protect Workbook'],
            ['**View**', 'Normal, Page Break Preview, Freeze Panes, Split, Zoom, Macros'],
          ]),
          T('Keys that open tabs: **Alt + A** Data, **Alt + M** Formulas.', 'Tab খোলার key: **Alt + A** Data, **Alt + M** Formulas।')),
        sec('Charts', 'কোন chart কখন',
          table(['Chart', ['Use', 'কাজ']], [
            ['**Column**', ['compare values across a few categories (standing bars)', 'কয়েকটি ভাগের মান তুলনা (খাড়া দণ্ড)']],
            ['**Bar**', ['the same with lying bars; good for long names', 'একই কাজ, শোয়ানো দণ্ড; নাম লম্বা হলে ভালো']],
            ['**Line**', ['change over time', 'সময়ের সঙ্গে বদল']],
            ['**Pie**', ['parts of one whole', 'একটি গোটা জিনিসের ভাগ']],
            ['**XY (scatter)**', ['relation of two sets of numbers', 'দুই দল সংখ্যার সম্পর্ক']],
            ['**Histogram**', ['how many fall in each range', 'কোন সীমার মধ্যে কটি পড়ে']],
            ['**100% stacked column**', ['share of each part in per cent', 'প্রতিটি অংশের শতকরা ভাগ']],
          ]),
          T('**Legend** tells which colour is what. **Data labels** write the values. **F11** makes a chart on its own sheet. A **sparkline** is a tiny chart inside one cell.',
            '**Legend** বলে কোন রং কীসের। **Data label** মান লিখে দেয়। **F11** চাপলে আলাদা sheet-এ chart হয়। **Sparkline** হল একটি cell-এর ভিতরে খুদে chart।')),
      ],
      examples: [
        E(T(`C2 has ${F('=A2*$B$1')}. It is copied to C5. What is in C5?`, `C2-তে আছে ${F('=A2*$B$1')}। C5-এ copy করলে C5-এ কী থাকবে?`), [
          T('C2 to C5: 3 rows down, 0 columns right.', 'C2 থেকে C5: 3 row নিচে, 0 column ডানে।'),
          T('A2 has no dollar sign: it becomes A5.', 'A2-তে dollar নেই: হয় A5।'),
          T('The other part is locked, so it stays.', 'অন্য অংশটি আটকানো, তাই একই থাকে।'),
        ], T(F('=A5*$B$1'), `উত্তর: ${F('=A5*$B$1')}`)),
        E(T(`A1 = 60. What does ${F('=IF(A1>=80,"A",IF(A1>=60,"B","C"))')} show?`, `A1 = 60। ${F('=IF(A1>=80,"A",IF(A1>=60,"B","C"))')} কী দেখাবে?`), [
          T('60 >= 80? No. Go to the second IF.', '60 >= 80? না। দ্বিতীয় IF-এ যাও।'),
          T('60 >= 60? Yes, because equal is allowed.', '60 >= 60? হ্যাঁ, কারণ সমান হলেও চলবে।'),
        ], T('**B**', 'উত্তর: **B**')),
        E(T(`A1:A5 hold 35, 50, 62, 48, 50. What does ${F('=COUNTIF(A1:A5,">50")')} give?`, `A1:A5-এ আছে 35, 50, 62, 48, 50। ${F('=COUNTIF(A1:A5,">50")')} কত?`), [
          T('Only "more than 50" counts; 50 itself does not.', 'শুধু 50-এর বেশি ধরবে; 50 নিজে নয়।'),
          T('Only 62 fits.', 'মেলে শুধু 62।'),
        ], T('**1**', 'উত্তর: **1**')),
        E(T(`A1:A3 hold Pen, Bag, Pen and B1:B3 hold 6, 9, 4. What does ${F('=SUMIF(A1:A3,"Pen",B1:B3)')} give?`, `A1:A3-তে Pen, Bag, Pen আর B1:B3-তে 6, 9, 4। ${F('=SUMIF(A1:A3,"Pen",B1:B3)')} কত?`), [
          T('Pen is in rows 1 and 3.', 'Pen আছে 1 আর 3 নম্বর row-তে।'),
          T('Beside them: 6 and 4. Sum = 10.', 'পাশে আছে 6 আর 4। যোগফল 10।'),
        ], T('**10**', 'উত্তর: **10**')),
        E(T(`What does ${F('=MID("PASSBOOK",5,4)')} give?`, `${F('=MID("PASSBOOK",5,4)')} কী দেবে?`), [
          T('Number the letters: P1 A2 S3 S4 B5 O6 O7 K8.', 'অক্ষরে নম্বর দাও: P1 A2 S3 S4 B5 O6 O7 K8।'),
          T('Start at 5 and take 4.', '5 থেকে শুরু করে 4টি নাও।'),
        ], T('**BOOK**', 'উত্তর: **BOOK**')),
      ],
    },
    {
      level: 'advanced',
      sections: [
        sec('Look up a value', 'মান খুঁজে আনা: VLOOKUP, INDEX, MATCH',
          T('Suppose A2:C4 holds roll number, name and marks:', 'ধরো A2:C4-এ আছে roll নম্বর, নাম আর নম্বর:'),
          table(['', 'A', 'B', 'C'], [['**2**', '101', 'Amal', '56'], ['**3**', '102', 'Bina', '73'], ['**4**', '103', 'Chand', '64']]),
          T(`${F('=VLOOKUP(102,A2:C4,3,FALSE)')} → **73**

1. Look for 102 in the **first** column.
2. Stay in that row and go to column **3** of the table.
3. **FALSE** = exact match. Not found gives \`#N/A\`.

**TRUE** = the same value or, if it is not there, the nearest smaller one. It needs the first column in ascending order, and is used for slabs (marks to grade).

- ${F('=INDEX(A2:C4,2,3)')} → row 2, column 3 of the table → **73**
- ${F('=MATCH("Chand",B2:B4,0)')} → its position → **3**
- ${F('=INDEX(C2:C4,MATCH("Bina",B2:B4,0))')} → **73**
- **XLOOKUP** (Microsoft 365, Excel 2021) can look in any direction and can show your own words if nothing is found.`,
          `${F('=VLOOKUP(102,A2:C4,3,FALSE)')} → **73**

1. **প্রথম** column-এ 102 খোঁজে।
2. সেই row-তেই থেকে table-এর **3** নম্বর column-এ যায়।
3. **FALSE** = হুবহু মিল। না পেলে \`#N/A\`।

**TRUE** = একই মান, আর না থাকলে তার চেয়ে ছোট সবচেয়ে কাছের মান। এতে প্রথম column ছোট থেকে বড় সাজানো থাকা চাই; ধাপের হিসাবে লাগে (নম্বর থেকে grade)।

- ${F('=INDEX(A2:C4,2,3)')} → table-এর 2 নম্বর row, 3 নম্বর column → **73**
- ${F('=MATCH("Chand",B2:B4,0)')} → কত নম্বরে আছে → **3**
- ${F('=INDEX(C2:C4,MATCH("Bina",B2:B4,0))')} → **73**
- **XLOOKUP** (Microsoft 365, Excel 2021) যে কোনো দিকে খুঁজতে পারে, আর না পেলে তোমার দেওয়া কথা দেখাতে পারে।`)),
        sec('Rounding and number functions', 'সংখ্যার function',
          table([['Function → answer', 'Function → উত্তর'], ['Rule', 'নিয়ম']], [
            [`${F('=ROUND(26.374,1)')} → 26.4`, ['1 place after the point', 'দশমিকের পরে 1 ঘর']],
            [`${F('=ROUND(2468,-2)')} → 2500`, ['minus: nearest hundred', 'ঋণ সংখ্যা: কাছের শতক']],
            [`${F('=ROUNDUP(5.12,1)')} → 5.2`, ['away from 0', '0 থেকে দূরে']],
            [`${F('=ROUNDDOWN(5.19,1)')} → 5.1`, ['towards 0', '0-র দিকে']],
            [`${F('=INT(-4.2)')} → -5`, ['down to the smaller whole number', 'নিচের ছোট পূর্ণসংখ্যা']],
            [`${F('=TRUNC(-4.2)')} → -4`, ['just cuts the decimal part', 'শুধু দশমিক অংশ কাটে']],
            [`${F('=MOD(17,5)')} → 2`, ['remainder', 'ভাগশেষ']],
            [`${F('=MOD(-7,3)')} → 2`, ['sign follows the divisor', 'চিহ্ন হয় ভাজকের মতো']],
            [`${F('=QUOTIENT(17,5)')} → 3`, ['whole part of the division', 'ভাগফলের পূর্ণ অংশ']],
            [`${F('=ABS(-9)')} → 9`, ['without the minus sign', 'ঋণ চিহ্ন বাদ']],
            [`${F('=POWER(3,2)')} → 9`, ['3 × 3', '3 × 3']],
            [`${F('=SQRT(49)')} → 7`, ['square root', 'বর্গমূল']],
            [`${F('=PRODUCT(2,3,4)')} → 24`, ['multiplies', 'গুণ']],
            [`${F('=MROUND(23,5)')} → 25`, ['nearest multiple of 5', '5-এর কাছের গুণিতক']],
            [`${F('=CEILING(21,5)')} → 25`, ['next multiple of 5 upwards', '5-এর পরের বড় গুণিতক']],
          ]),
          T(`For a list 4, 9, 9, 2, 6:

- **LARGE(list, 2)** = 9 (second place; repeated values count again)
- **SMALL(list, 2)** = 4
- **MEDIAN** = 6 (middle after sorting 2, 4, 6, 9, 9; with an even count, average of the middle two)
- **MODE** = 9 (comes most often)

Special: ${F('=-3^2')} is **9** in Excel, because the minus sign is taken first.`,
          `4, 9, 9, 2, 6 এই তালিকার জন্য:

- **LARGE(তালিকা, 2)** = 9 (দ্বিতীয় স্থান; একই মান দুবার থাকলে দুবারই গোনে)
- **SMALL(তালিকা, 2)** = 4
- **MEDIAN** = 6 (সাজালে 2, 4, 6, 9, 9-এর মাঝেরটি; সংখ্যা জোড় হলে মাঝের দুটির গড়)
- **MODE** = 9 (সবচেয়ে বেশিবার আছে)

বিশেষ: Excel-এ ${F('=-3^2')} হয় **9**, কারণ ঋণ চিহ্ন আগে ধরে।`)),
        sec('Dates', 'তারিখের function',
          T(`- **TODAY()**: date. **NOW()**: date and time. Both change by themselves.
- **DATE(year, month, day)**: ${F('=DATE(2025,14,3)')} → month 14 is 2 months into the next year → 3 February 2026.
- **DAYS(end, start)**: ${F('=DAYS(DATE(2025,1,31),DATE(2025,1,1))')} → 30.
- **EOMONTH(date, 0)**: last day of that month. **EOMONTH(date, 1)**: last day of the next month.
- **WEEKDAY**: Sunday = 1, Monday = 2 ... Saturday = 7, unless you choose another way.
- **YEAR, MONTH, DAY**: take out one part.`,
          `- **TODAY()**: তারিখ। **NOW()**: তারিখ আর সময়। দুটিই নিজে বদলায়।
- **DATE(year, month, day)**: ${F('=DATE(2025,14,3)')} → 14 নম্বর মাস মানে পরের বছরের 2 নম্বর মাস → 3 February 2026।
- **DAYS(শেষ, শুরু)**: ${F('=DAYS(DATE(2025,1,31),DATE(2025,1,1))')} → 30।
- **EOMONTH(তারিখ, 0)**: সেই মাসের শেষ দিন। **EOMONTH(তারিখ, 1)**: পরের মাসের শেষ দিন।
- **WEEKDAY**: রবিবার = 1, সোমবার = 2 ... শনিবার = 7, অন্য নিয়ম না বাছলে।
- **YEAR, MONTH, DAY**: তারিখ থেকে একটি অংশ আলাদা করে।`)),
        sec('Function categories', 'কোন function কোন দলে',
          T('The exam asks "to which category does ... belong?"', 'পরীক্ষায় আসে: "to which category does ... belong?"'),
          table([['Category', 'দল (category)'], ['Functions', 'Function']], [
            ['**Math and trigonometry**', 'SUM, SUMIF, ROUND, INT, TRUNC, MOD, SQRT, PRODUCT, POWER'],
            ['**Statistical**', 'AVERAGE, COUNT, COUNTA, COUNTIF, MAX, MIN, LARGE, MEDIAN'],
            ['**Logical**', 'IF, AND, OR, NOT, XOR, IFERROR'],
            ['**Text**', 'LEFT, MID, LEN, TRIM, PROPER, SUBSTITUTE, TEXT'],
            ['**Lookup and reference**', 'VLOOKUP, INDEX, MATCH, XLOOKUP, ADDRESS, TRANSPOSE, SORT'],
            ['**Date and time**', 'TODAY, NOW, DATE, DAYS, EOMONTH, WEEKDAY'],
            ['**Information**', 'ISBLANK, ISNUMBER, ISERROR'],
            ['**Financial**', 'PMT, PV, FV, RATE'],
            ['**Database**', 'DSUM, DCOUNT'],
            ['**Engineering**', 'BIN2DEC, CONVERT'],
          ]),
          T('Trap: **SUM** and **SUMIF** are Math, but **COUNT**, **COUNTIF** and **AVERAGE** are Statistical.', 'ফাঁদ: **SUM** আর **SUMIF** হল Math, কিন্তু **COUNT**, **COUNTIF**, **AVERAGE** হল Statistical।'),
          T(`**ADDRESS(row, column)** writes a cell address: ${F('=ADDRESS(3,2)')} → row 3, column 2 (B) → ${F('$B$3')}`, `**ADDRESS(row, column)** cell-এর ঠিকানা লেখে: ${F('=ADDRESS(3,2)')} → row 3, column 2 (B) → ${F('$B$3')}`)),
        sec('Tools for big lists', 'বড় তালিকার জন্য tool',
          table(['Tool', ['Use', 'কাজ']], [
            ['**Sort**', ['put in order; Add Level sorts by a second column', 'সাজানো; Add Level দিলে দ্বিতীয় column ধরেও সাজায়']],
            ['**Filter**', ['hides rows that do not match; they are not deleted', 'যে row মেলে না তা লুকোয়, মোছে না']],
            ['**Conditional Formatting**', ['colours cells by a rule, such as marks below 40', 'নিয়ম মেনে cell-এ রং, যেমন 40-এর কম নম্বর']],
            ['**Data Validation**', ['limits what can be typed; List makes a drop-down', 'কী লেখা যাবে বেঁধে দেয়; List দিলে drop-down হয়']],
            ['**Freeze Panes**', ['keeps the rows above and the columns to the left of the active cell in view. Choose B2 to keep row 1 and column A.', 'Active cell-এর উপরের row আর বাঁদিকের column সবসময় দেখা যায়। Row 1 আর column A রাখতে B2 বাছো।']],
            ['**PivotTable**', ['summary of a big table. After the data changes, press Refresh.', 'বড় table-এর সারাংশ। Data বদলালে Refresh দাও।']],
            ['**Text to Columns**', ['splits one column into more, as at a comma', 'এক column-এর লেখা ভেঙে একাধিক column, যেমন comma-য়']],
            ['**Flash Fill** (Ctrl + E)', ['fills the rest by following your first example', 'তোমার প্রথম উদাহরণ দেখে বাকিটা ভরে']],
            ['**Goal Seek**', ['you know the answer, it finds **one** input', 'উত্তর জানা, **একটি** input বের করে']],
            ['**Scenario Manager**', ['keeps several sets of inputs', 'কয়েক দল input জমিয়ে রাখে']],
            ['**Data Table**', ['results for 1 or 2 changing inputs', '1 বা 2টি input বদলালে কী ফল হয়']],
          ]),
          T('Goal Seek, Scenario Manager and Data Table are under **Data > What-If Analysis**.', 'Goal Seek, Scenario Manager আর Data Table থাকে **Data > What-If Analysis**-এ।')),
        sec('Sheets, merging, file types', 'অন্য sheet, merge আর file-এর ধরন',
          T(`- A cell in another sheet: ${F('=Sales!A1')}
- The same cell in many sheets: ${F('=SUM(Jan:Mar!B2)')} (every sheet from Jan to Mar)
- **Merge & Center** keeps only the value of the **top-left** cell.
- **Wrap Text** shows a long line on several lines in the cell.
- Type an **apostrophe** first to keep zeros: '007.
- **Paste Special > Values** pastes the result, not the formula.
- Changing decimals changes only the look: 2.4 + 2.4 may show as 2 + 2 = 5, because the real total is 4.8.
- **.xlsx** normal, **.xlsm** with macros, **.xltx** template, **.csv** plain text with commas.`,
          `- অন্য sheet-এর cell: ${F('=Sales!A1')}
- অনেক sheet-এর একই cell: ${F('=SUM(Jan:Mar!B2)')} (Jan থেকে Mar পর্যন্ত সব sheet)
- **Merge & Center** করলে থাকে শুধু **উপরের বাঁদিকের** cell-এর মান।
- **Wrap Text** লম্বা লেখা cell-এর ভিতরে কয়েক লাইনে দেখায়।
- শুরুর শূন্য রাখতে আগে **apostrophe** দাও: '007।
- **Paste Special > Values**: formula নয়, শুধু ফল বসে।
- দশমিক কমালে শুধু দেখা বদলায়: 2.4 + 2.4 দেখাতে পারে 2 + 2 = 5, কারণ আসল যোগফল 4.8।
- **.xlsx** সাধারণ, **.xlsm** macro সহ, **.xltx** template, **.csv** comma দেওয়া সাদামাটা লেখা।`)),
        sec('More keys', 'আরও key',
          keys([
            ['F4', 'Change the reference type while editing', 'Formula লেখার সময় reference-এর ধরন বদল'],
            ['Shift + F3', 'Insert Function', 'Insert Function'],
            ['Ctrl + `', 'Show formulas', 'Formula দেখানো'],
            ['Ctrl + 1', 'Format Cells', 'Format Cells'],
            ['Ctrl + D / R', 'Fill down / right', 'নিচে / ডানে ভরা'],
            ['Ctrl + Enter', 'Same entry in all selected cells', 'Select করা সব cell-এ একই লেখা'],
            ['Ctrl + Spacebar / Shift + Spacebar', 'Select column / row', 'Column / row select'],
            ['Ctrl + 9 / 0', 'Hide rows / columns', 'Row / column লুকোনো'],
            ['Ctrl + T', 'Create Table', 'Create Table'],
            ['Ctrl + Shift + L', 'Filter on or off', 'Filter চালু বা বন্ধ'],
            ['Ctrl + Alt + V', 'Paste Special', 'Paste Special'],
            ['Ctrl + Shift + %', 'Per cent format', 'শতকরা format'],
            ['Ctrl + 5', 'Strikethrough', 'মাঝখান দিয়ে দাগ'],
            ['F5 / Ctrl + H', 'Go To / Replace', 'Go To / Replace'],
            ['F7', 'Spelling', 'বানান'],
            ['F9 / Shift + F9', 'Calculate all / this sheet', 'সব / এই sheet-এর হিসাব আবার করা'],
            ['Shift + F11', 'New sheet', 'নতুন sheet'],
            ['Ctrl + Page Down / Up', 'Next / previous sheet', 'পরের / আগের sheet'],
            ['Alt + F8', 'Macro box', 'Macro box'],
            ['Ctrl + F1', 'Hide or show the ribbon', 'Ribbon লুকোনো বা দেখানো'],
          ])),
      ],
      examples: [
        E(T('In the roll-number table above, what does VLOOKUP(103, A2:C4, 2, FALSE) give?', 'উপরের roll নম্বরের table-এ VLOOKUP(103, A2:C4, 2, FALSE) কী দেবে?'), [
          T('103 is in the last row of the table.', '103 আছে table-এর শেষ row-তে।'),
          T('Column 2 of the table is the name.', 'Table-এর 2 নম্বর column হল নাম।'),
        ], T('**Chand**', 'উত্তর: **Chand**')),
        E(T('Find INT(-6.5) and TRUNC(-6.5).', 'INT(-6.5) আর TRUNC(-6.5) বের করো।'), [
          T('INT goes down on the number line: below -6.5 is -7.', 'INT সংখ্যারেখায় নিচে নামে: -6.5-এর নিচে -7।'),
          T('TRUNC only cuts .5 and leaves -6.', 'TRUNC শুধু .5 কেটে দেয়, থাকে -6।'),
        ], T('**-7 and -6**', 'উত্তর: **-7 আর -6**')),
        E(T(`B1 has ${F('=SUM($A$1:A1)')} and is copied to B4. What is in B4, and what does it show if A1:A4 = 5, 10, 15, 20?`, `B1-এ আছে ${F('=SUM($A$1:A1)')}, B4-এ copy করা হল। B4-এ কী থাকবে, আর A1:A4 = 5, 10, 15, 20 হলে কত দেখাবে?`), [
          T('3 rows down: the locked start stays, the end A1 becomes A4.', '3 row নিচে: আটকানো শুরু একই থাকে, শেষের A1 হয় A4।'),
          T('5 + 10 + 15 + 20 = 50.', 'যোগফল: 5 + 10 + 15 + 20 = 50।'),
        ], T(`${F('=SUM($A$1:A4)')}, which shows **50** (a running total)`, `উত্তর: ${F('=SUM($A$1:A4)')}, দেখাবে **50** (চলতি যোগফল)`)),
        E(T('To which categories do COUNTIF and SUMIF belong?', 'COUNTIF আর SUMIF কোন category-র?'), [
          T('Counting belongs with averages: Statistical.', 'গোনা থাকে গড়ের দলে: Statistical।'),
          T('Adding belongs with SUM: Math and trigonometry.', 'যোগ থাকে SUM-এর দলে: Math and trigonometry।'),
        ], T('**COUNTIF: Statistical; SUMIF: Math and trigonometry**', 'উত্তর: **COUNTIF: Statistical; SUMIF: Math and trigonometry**')),
        E(T('A loan formula gives the monthly instalment. You want the instalment to be exactly 5,000 and need the loan amount. Which tool?', 'একটি formula ঋণের মাসিক কিস্তি বের করে। কিস্তি ঠিক 5,000 করতে ঋণ কত হবে, জানতে চাও। কোন tool?'), [
          T('The result is fixed; one input is unknown.', 'ফল ঠিক করা আছে; একটি input অজানা।'),
          T('Scenario Manager only stores inputs, it does not search.', 'Scenario Manager শুধু input জমায়, খোঁজে না।'),
        ], T('**Goal Seek**', 'উত্তর: **Goal Seek**')),
      ],
    },
  ],
  strategy: {
    heading: T('How to answer', 'কীভাবে উত্তর করবে'),
    sections: [
      sec('1. Write the cells down', '১. Cell-গুলো লিখে নাও', T('Draw a small table with the values. Mark empty cells and words.', 'মান বসিয়ে ছোট একটি table আঁকো। ফাঁকা cell আর লেখা আছে কি না দাগাও।')),
      sec('2. Work from the inside', '২. ভিতর থেকে শুরু করো', T('In a formula inside a formula, solve the innermost bracket first.', 'Formula-র ভিতরে formula থাকলে সবচেয়ে ভিতরের bracket আগে করো।')),
      sec('3. Look at the edge', '৩. কিনারা দেখো', T('> leaves the number out; >= takes it in.', '> হলে সংখ্যাটি নিজে বাদ; >= হলে থাকে।')),
      sec('4. For a copy, count the move', '৪. Copy হলে কত সরেছে গোনো', T('Rows down, columns right. Change only the parts without a dollar sign.', 'কত row নিচে, কত column ডানে। Dollar নেই এমন অংশই শুধু বদলাও।')),
    ],
  },
  practice: E(
    T('A1:A4 hold 12, (empty), Rina, 8. Find COUNT, COUNTA, SUM and AVERAGE of A1:A4.', 'A1:A4-এ আছে 12, (ফাঁকা), Rina, 8। A1:A4-এর COUNT, COUNTA, SUM আর AVERAGE বের করো।'),
    [
      T('COUNT takes numbers only: 12 and 8, so 2.', 'COUNT শুধু সংখ্যা ধরে: 12 আর 8, তাই 2।'),
      T('COUNTA leaves out only the empty cell: 3.', 'COUNTA শুধু ফাঁকা cell বাদ দেয়: 3।'),
      T('SUM = 12 + 8 = 20. AVERAGE = 20 ÷ 2 = 10.', 'SUM = 12 + 8 = 20। AVERAGE = 20 ÷ 2 = 10।'),
    ],
    T('**2, 3, 20, 10**', 'উত্তর: **2, 3, 20, 10**'),
  ),
  rules: [
    rule('Formula begins with =', 'Formula-র শুরুতে =', 'Without it Excel shows plain text.', 'না দিলে Excel সাধারণ লেখা ধরে।'),
    rule('Dollar sign locks the next part', 'Dollar চিহ্ন পরের অংশ আটকায়', 'F4 adds and changes it.', 'F4 চাপলে বসে ও বদলায়।'),
    rule('COUNT numbers, COUNTA all', 'COUNT সংখ্যা, COUNTA সব', 'COUNTBLANK counts the empty cells.', 'COUNTBLANK ফাঁকা cell গোনে।'),
    rule('AVERAGE and empty cells', 'AVERAGE আর ফাঁকা cell', 'An empty cell is left out; a 0 is counted.', 'ফাঁকা cell বাদ; 0 থাকলে ধরে।'),
    rule('VLOOKUP looks in the first column', 'VLOOKUP খোঁজে প্রথম column-এ', 'The number is the column of the table, not of the sheet.', 'নম্বরটি table-এর column, sheet-এর নয়।'),
    rule('INT down, TRUNC cut', 'INT নামায়, TRUNC কাটে', 'They differ only for negative numbers.', 'তফাত হয় শুধু ঋণাত্মক সংখ্যায়।'),
  ],
  tips: [
    T('`#####` means the column is narrow. Make it wider first.', '`#####` মানে column সরু। আগে চওড়া করো।'),
    T('Cut keeps a formula the same. Copy changes the relative parts.', 'Cut করলে formula একই থাকে। Copy করলে relative অংশ বদলায়।'),
    T('LEN counts spaces too.', 'LEN space-ও গোনে।'),
    T('Ctrl + T is Create Table in Excel, but the Font box in PowerPoint and hanging indent in Word.', 'Ctrl + T: Excel-এ Create Table, কিন্তু PowerPoint-এ Font box আর Word-এ hanging indent।'),
    T('Do not guess a formula answer. Thirty seconds on paper gives a sure mark.', 'Formula-র উত্তর আন্দাজে দিও না। কাগজে ত্রিশ সেকেন্ড কষলে নম্বরটা পাকা।'),
  ],
};
