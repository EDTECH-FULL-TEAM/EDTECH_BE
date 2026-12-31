'use strict';

const { T, E, keys, rule, sec, table } = require('../kit');

module.exports = {
  subject: 'computer',
  topic: 'ms_word',
  title: T('MS Word', 'এমএস ওয়ার্ড (MS Word)'),
  emoji: '📝',
  intro: T(
    'MS Word is a program for writing letters, notices and reports on a computer. In the exam you must know which button is on which tab, which keys do which job, and what each feature is for.',
    'কম্পিউটারে চিঠি, নোটিস, রিপোর্ট লেখার program হল MS Word। পরীক্ষায় জানতে চায় কোন button কোন tab-এ থাকে, কোন key চাপলে কী হয়, আর কোন feature কী কাজে লাগে।',
  ),
  levels: [
    {
      level: 'basic',
      sections: [
        sec('The Word window', 'Word-এর পর্দা চেনো',
          T('Look at the screen from top to bottom.', 'পর্দাটা উপর থেকে নিচে দেখো।'),
          table([['Part', 'অংশ'], ['What it is', 'কী কাজ']], [
            ['**Quick Access Toolbar**', ['Small row of buttons such as Save and Undo. You can choose which buttons it has.', 'Save, Undo-র মতো ছোট button-এর সারি। কোন button থাকবে তুমি নিজে ঠিক করতে পারো।']],
            ['**Ribbon**', ['The wide band of buttons. It is divided into tabs, and each tab into groups.', 'Button-এর চওড়া পটি। এটি কয়েকটি tab-এ ভাগ করা, আর প্রতিটি tab কয়েকটি group-এ।']],
            ['**File tab**', ['Opens the Backstage view: Info, Save As, Print, Export, Options.', 'Backstage view খোলে: Info, Save As, Print, Export, Options।']],
            ['**Ruler**', ['Shows margins, indents and tab stops. Show or hide it from the View tab.', 'Margin, indent আর tab stop দেখায়। View tab থেকে দেখানো বা লুকোনো যায়।']],
            ['**Status bar**', ['The bottom line: page number, word count, view buttons and the zoom slider at the right end.', 'একদম নিচের পটি: page number, শব্দের সংখ্যা, view button আর ডান মাথায় zoom slider।']],
          ]),
          T('Word files are called **documents**.', 'Word-এর file-কে বলে **document**।')),
        sec('What is on which tab', 'কোন tab-এ কী থাকে',
          table(['Tab', ['What is on it', 'কী থাকে']], [
            ['**Home**', ['*how the text looks*: Clipboard (Cut, Copy, Paste, Format Painter), Font, Paragraph (Bullets, Borders, Shading, line spacing), Styles, Editing (Find, Replace)', '*লেখার চেহারা*: Clipboard (Cut, Copy, Paste, Format Painter), Font, Paragraph (Bullets, Borders, Shading, line spacing), Styles, Editing (Find, Replace)']],
            ['**Insert**', ['*put a new thing in*: Table, Pictures, Shapes, SmartArt, Link, Bookmark, Header, Footer, Page Number, WordArt, Drop Cap, Equation, Symbol, Cover Page', '*নতুন জিনিস বসানো*: Table, Pictures, Shapes, SmartArt, Link, Bookmark, Header, Footer, Page Number, WordArt, Drop Cap, Equation, Symbol, Cover Page']],
            ['**Design**', ['*look of the whole document*: Themes, Style Set, Watermark, Page Color, Page Borders', '*গোটা document-এর সাজ*: Themes, Style Set, Watermark, Page Color, Page Borders']],
            ['**Layout**', ['*the paper*: Margins, Orientation, Size, Columns, Breaks, Line Numbers, Indent, Spacing', '*কাগজ*: Margins, Orientation, Size, Columns, Breaks, Line Numbers, Indent, Spacing']],
            ['**References**', ['*book work*: Table of Contents, Footnote, Citations, Bibliography, Caption', '*বইয়ের কাজ*: Table of Contents, Footnote, Citations, Bibliography, Caption']],
            ['**Mailings**', ['*many letters*: Envelopes, Labels, Start Mail Merge', '*অনেকজনকে চিঠি*: Envelopes, Labels, Start Mail Merge']],
            ['**Review**', ['*checking*: Spelling, Thesaurus, Word Count, Translate, Comments, Track Changes, Compare, Restrict Editing', '*পরীক্ষা করা*: Spelling, Thesaurus, Word Count, Translate, Comments, Track Changes, Compare, Restrict Editing']],
            ['**View**', ['*only seeing*: Print Layout, Read Mode, Web Layout, Outline, Draft, Ruler, Navigation Pane, Zoom, Split, Macros', '*শুধু দেখা*: Print Layout, Read Mode, Web Layout, Outline, Draft, Ruler, Navigation Pane, Zoom, Split, Macros']],
          ]),
          T('Mind these two: **Watermark** is on **Design**, not on Layout or Insert. **Borders** for a paragraph is on **Home**; **Page Borders** is on **Design**.',
            'দুটি জায়গায় খেয়াল রাখো: **Watermark** থাকে **Design**-এ, Layout বা Insert-এ নয়। Paragraph-এর **Borders** থাকে **Home**-এ; **Page Borders** থাকে **Design**-এ।')),
        sec('File keys', 'File-এর কাজের key',
          keys([
            ['Ctrl + N', 'New blank document', 'নতুন ফাঁকা document'],
            ['Ctrl + O', 'Open', 'পুরনো document খোলা'],
            ['Ctrl + S', 'Save', 'Save'],
            ['F12', 'Save As (new name, place or type)', 'Save As (নতুন নাম, জায়গা বা ধরন)'],
            ['Ctrl + P', 'Print', 'Print'],
            ['Ctrl + W', 'Close this document', 'এই document বন্ধ'],
            ['Ctrl + Z / Ctrl + Y', 'Undo / Redo', 'শেষ কাজ ফেরানো / আবার করা'],
            ['Ctrl + X / C / V', 'Cut / Copy / Paste', 'কাটা / copy / paste'],
            ['F1', 'Help', 'Help'],
          ])),
        sec('Look of letters and lines', 'অক্ষর আর লাইনের চেহারার key',
          keys([
            ['Ctrl + B / I / U', 'Bold / Italic / Underline', 'মোটা / হেলানো / নিচে দাগ'],
            ['Ctrl + L / E / R / J', 'Left / Centre / Right / Justify', 'বাঁয়ে / মাঝে / ডানে / দুই ধার সমান'],
            ['Ctrl + 1 / 5 / 2', 'Line spacing 1 / 1.5 / 2', 'Line spacing 1 / 1.5 / 2'],
            ['Ctrl + ] / [', 'Font 1 point bigger / smaller', 'Font 1 point বড় / ছোট'],
            ['Shift + F3', 'Change case: small, CAPITAL, First Letter', 'ছোট হাত, বড় হাত, প্রথম অক্ষর বড়: ঘুরে ঘুরে বদলায়'],
            ['Ctrl + D', 'Font box', 'Font box'],
          ]),
          T('Most alignment keys use the first letter: **L**eft, **R**ight, **J**ustify. Only the centre is different: **E**.',
            'Alignment-এর বেশির ভাগ key নামের প্রথম অক্ষর: **L**eft, **R**ight, **J**ustify। শুধু মাঝখানে আনার key আলাদা: **E**।')),
        sec('Moving and selecting', 'লেখার মধ্যে চলা আর select করা',
          keys([
            ['Home / End', 'Start / end of the line', 'লাইনের শুরু / শেষ'],
            ['Ctrl + Home / End', 'Start / end of the document', 'Document-এর শুরু / শেষ'],
            ['Ctrl + Right / Left Arrow', 'One word right / left', 'এক শব্দ ডানে / বাঁয়ে'],
            ['Ctrl + Up / Down Arrow', 'One paragraph up / down', 'এক paragraph উপরে / নিচে'],
            ['Ctrl + A', 'Select everything', 'সব select'],
            ['Shift + End', 'Select up to the end of the line', 'লাইনের শেষ পর্যন্ত select'],
          ]),
          T(`With the mouse:

- **Double-click** a word: that word
- **Three clicks**: that paragraph
- **Ctrl + click**: that sentence
- **One click in the left margin**: that line
- **Hold Ctrl** and select: two or more separate pieces
- **Hold Alt** and drag: a rectangular block`,
          `Mouse দিয়ে:

- শব্দের উপর **দুবার click**: সেই শব্দ
- **তিনবার click**: সেই paragraph
- **Ctrl + click**: সেই বাক্য
- **বাঁদিকের margin-এ একবার click**: সেই লাইন
- **Ctrl ধরে** select: দূরে দূরে থাকা একাধিক অংশ
- **Alt ধরে** টানা: চৌকো একটি অংশ`)),
      ],
      examples: [
        E(T('On which tab will you find the Clipboard group?', 'Clipboard group কোন tab-এ থাকে?'), [
          T('Clipboard means Cut, Copy and Paste.', 'Clipboard মানে Cut, Copy, Paste।'),
          T('These everyday buttons are on the first working tab.', 'রোজকার এই button-গুলো থাকে সবচেয়ে বেশি ব্যবহারের tab-এ।'),
        ], T('**Home**', 'উত্তর: **Home**')),
        E(T('The date must touch the right margin. Which keys?', 'তারিখটি ডান margin-এ বসাতে হবে। কোন key?'), [
          T('Right alignment is needed.', 'লেখা ডানদিকে আনতে হবে, মানে Right।'),
          T('First letter of Right is R.', 'Right-এর প্রথম অক্ষর R।'),
        ], T('**Ctrl + R**', 'উত্তর: **Ctrl + R**')),
        E(T('What will Ctrl + E do to a heading?', 'Heading-এ Ctrl + E চাপলে কী হবে?'), [
          T('E is not Edit, and not End.', 'E মানে Edit নয়, End-ও নয়।'),
          T('L, E, R, J are the four alignment keys; E is the middle one.', 'L, E, R, J হল alignment-এর চারটি key; E হল মাঝেরটি।'),
        ], T('**It goes to the centre of the line.**', 'উত্তর: **Heading লাইনের মাঝখানে যাবে।**')),
        E(T('How do you select just one sentence with the mouse?', 'Mouse দিয়ে শুধু একটি বাক্য কীভাবে select করবে?'), [
          T('Double-click takes a word, three clicks take a paragraph.', 'দুবার click-এ শব্দ, তিনবার click-এ paragraph।'),
          T('For a sentence, hold a key and click once.', 'বাক্যের জন্য একটি key ধরে একবার click করতে হয়।'),
        ], T('**Hold Ctrl and click in the sentence.**', 'উত্তর: **Ctrl ধরে বাক্যের ভিতরে click।**')),
        E(T('You want to keep the old file and save a copy under a new name. Which key?', 'পুরনো file থাকবে, নতুন নামে আর একটি রাখতে চাও। কোন key?'), [
          T('Ctrl + S saves over the same file.', 'Ctrl + S একই file-এর উপর save করে।'),
          T('A new name needs Save As.', 'নতুন নাম দিতে Save As লাগে।'),
        ], T('**F12**', 'উত্তর: **F12**')),
      ],
    },
    {
      level: 'intermediate',
      sections: [
        sec('Find, Replace, Go To', 'খোঁজা, বদলানো, লাফ দেওয়া',
          keys([
            ['Ctrl + F', 'Find: opens the Navigation pane', 'খোঁজা: Navigation pane খোলে'],
            ['Ctrl + H', 'Replace one word by another everywhere', 'একটি শব্দ সব জায়গায় বদলে দেওয়া'],
            ['F5 or Ctrl + G', 'Go To a page, line or section', 'নির্দিষ্ট page, লাইন বা section-এ যাওয়া'],
            ['Shift + F5', 'Back to the place of the last edit', 'শেষ যেখানে লিখেছিলে সেখানে ফেরা'],
          ]),
          T('**H** is Replace, not Help. Help is **F1**.', '**H** মানে Replace, Help নয়। Help হল **F1**।')),
        sec('Paragraph: indent, spacing, tab stop', 'Paragraph সাজানো: indent, ফাঁক, tab stop',
          table([['Indent', 'Indent'], ['What moves in', 'কোনটা ভিতরে ঢোকে'], ['Keys', 'Key']], [
            ['**Left indent**', ['the whole paragraph, from the left', 'গোটা paragraph, বাঁদিক থেকে'], ['Ctrl + M (back: Ctrl + Shift + M)', 'Ctrl + M (ফেরাতে Ctrl + Shift + M)']],
            ['**Right indent**', ['the whole paragraph, from the right', 'গোটা paragraph, ডানদিক থেকে'], ['ruler or Paragraph box', 'ruler বা Paragraph box']],
            ['**First line indent**', ['only the first line', 'শুধু প্রথম লাইন'], ['ruler or Paragraph box', 'ruler বা Paragraph box']],
            ['**Hanging indent**', ['all lines except the first', 'প্রথমটি বাদে সব লাইন'], 'Ctrl + T'],
          ]),
          T(`"Center" is an alignment, not an indent.

- **Spacing Before / After** makes a gap between paragraphs without pressing Enter twice.
- Line spacing **Exactly** keeps the height fixed even if a letter is big.
- **Decimal tab** lines up numbers at the point: 12.5 above 1450.75.
- **Bar tab** only draws a vertical line.
- **Keep with next** stops a heading from being left alone at the bottom of a page.`,
          `"Center" হল alignment, indent নয়।

- **Spacing Before / After**: দুবার Enter না চেপেই দুই paragraph-এর মাঝে ফাঁক।
- Line spacing **Exactly**: অক্ষর বড় হলেও লাইনের উচ্চতা একই থাকে।
- **Decimal tab**: সংখ্যাগুলো দশমিক বিন্দুতে এক সারিতে বসে, যেমন 12.5-এর নিচে 1450.75।
- **Bar tab**: শুধু একটি খাড়া দাগ টানে।
- **Keep with next**: heading একা page-এর নিচে পড়ে থাকে না, পরের paragraph-এর সঙ্গে যায়।`)),
        sec('Breaks', 'Break: কোথায় কোনটা',
          table([['Break', 'Break'], ['Keys or place', 'Key বা জায়গা'], ['Use', 'কাজ']], [
            ['**Line break**', 'Shift + Enter', ['new line, same paragraph', 'নতুন লাইন, একই paragraph']],
            ['**Page break**', 'Ctrl + Enter', ['next words start on a new page', 'পরের লেখা নতুন page-এ']],
            ['**Column break**', 'Ctrl + Shift + Enter', ['next words go to the next column', 'পরের লেখা পাশের column-এ']],
            ['**Section break**', 'Layout > Breaks', ['a part with its own margins, orientation, header or columns', 'এক অংশের আলাদা margin, orientation, header বা column']],
          ]),
          T(`Kinds of section break: **Next Page** (starts on a new page), **Continuous** (same page), **Even Page** and **Odd Page**. Chapters of a book that must start on a right-hand page use **Odd Page**.`,
            `Section break-এর ধরন: **Next Page** (নতুন page থেকে), **Continuous** (একই page-এ), **Even Page** আর **Odd Page**। বইয়ের প্রতিটি অধ্যায় ডানদিকের page থেকে শুরু করতে হলে **Odd Page**।`)),
        sec('Page, header and footer', 'Page, header আর footer',
          T(`- **Portrait** page is tall; **Landscape** page is wide.
- **Size** (Layout tab): Letter, A4 and so on.
- **Normal margins** in Word 2021 (US settings): 1 inch on all four sides.
- **Gutter**: extra space for binding.
- **Header** is at the top of every page, **footer** at the bottom. Double-click the top margin to edit the header.
- **Different First Page**: the title page has its own header, or none.
- **Different Odd & Even Pages**: left and right pages of a booklet differ.
- **Link to Previous**: when on, the header of a section copies the section before it. Turn it off to make them different.
- **Watermark**: faint words such as DRAFT behind the text.`,
          `- **Portrait** page লম্বা; **Landscape** page চওড়া।
- **Size** (Layout tab): Letter, A4 ইত্যাদি কাগজের মাপ।
- Word 2021-এ **Normal margin** (US settings): চারদিকেই 1 inch।
- **Gutter**: বাঁধাইয়ের জন্য বাড়তি ফাঁক।
- **Header** প্রতি page-এর উপরে, **footer** নিচে। উপরের margin-এ দুবার click করলে header লেখা যায়।
- **Different First Page**: প্রথম page-এর header আলাদা, বা একেবারেই নেই।
- **Different Odd & Even Pages**: পুস্তিকার বাঁ আর ডান page-এর header আলাদা।
- **Link to Previous**: চালু থাকলে এক section-এর header আগের section-এর মতোই হয়। আলাদা করতে এটি বন্ধ করো।
- **Watermark**: লেখার পিছনে হালকা শব্দ, যেমন DRAFT।`)),
        sec('Tables', 'Table-এর কাজ',
          T(`- Insert a table from the **Insert** tab.
- **Tab** key in the last cell adds a new row.
- **Merge Cells** joins cells; **Split Table** makes two tables.
- **Delete** key clears the words but the table stays. Use Delete Table to remove it.
- **Repeat Header Rows** shows the first row again on every page.
- **AutoFit Window** fits a wide table between the margins.
- **Distribute Rows** makes rows equal in height. **Text Direction** turns the words.
- **Sort** puts names in A to Z order. **Convert to Text** removes the grid and keeps the words.
- A table can have at most **63** columns.
- Cells have addresses: column letter, then row number. Second column, third row = **B3**.
- \`=SUM(ABOVE)\` adds the numbers above.`,
          `- Table বসাও **Insert** tab থেকে।
- শেষ cell-এ **Tab** চাপলে নতুন row যোগ হয়।
- **Merge Cells** কয়েকটি cell জুড়ে এক করে; **Split Table** একটি table-কে দুটি করে।
- **Delete** key শুধু লেখা মোছে, table থেকে যায়। Table সরাতে Delete Table।
- **Repeat Header Rows**: প্রথম row প্রতি page-এ আবার দেখায়।
- **AutoFit Window**: চওড়া table দুই margin-এর মধ্যে আনে।
- **Distribute Rows**: সব row সমান উঁচু। **Text Direction**: লেখা ঘুরিয়ে খাড়া করে।
- **Sort**: নাম A থেকে Z সাজায়। **Convert to Text**: ঘরকাটা দাগ সরে, লেখা থাকে।
- একটি table-এ সবচেয়ে বেশি **63**টি column।
- Cell-এর ঠিকানা: আগে column-এর অক্ষর, পরে row-এর সংখ্যা। দ্বিতীয় column, তৃতীয় row = **B3**।
- \`=SUM(ABOVE)\` উপরের সংখ্যাগুলো যোগ করে।`)),
        sec('Copying the look, lists and styles', 'চেহারা copy, তালিকা আর style',
          T(`- **Format Painter** copies the look, not the words. One click: use once. **Double-click**: use many times; Esc to stop.
- **Style** is a saved look. Change **Heading 1** once and every line with Heading 1 changes.
- Bulleted list: type \`*\` and a space at the start of a paragraph.
- **Multilevel List**: 1, 1.1, 1.1.1. **Restart at 1**: begin the numbers again.
- **Drop Cap**: a big first letter, 3 lines deep by default.
- **Keep Text Only** (paste): leaves behind the old font, colour and links.
- **Highlight** marks selected words with a bright colour, like a marker pen. **Shading** (Paragraph group) can fill the background of a whole paragraph, or of selected words.`,
          `- **Format Painter** চেহারা copy করে, লেখা নয়। একবার click: একবার ব্যবহার। **দুবার click**: বারবার ব্যবহার; থামাতে Esc।
- **Style** মানে জমিয়ে রাখা চেহারা। **Heading 1** একবার বদলালে Heading 1 দেওয়া সব লাইন বদলে যায়।
- Bullet তালিকা: paragraph-এর শুরুতে \`*\` আর একটি space দাও।
- **Multilevel List**: 1, 1.1, 1.1.1। **Restart at 1**: নম্বর আবার 1 থেকে।
- **Drop Cap**: paragraph-এর বড় প্রথম অক্ষর, সাধারণত 3 লাইন জুড়ে।
- **Keep Text Only** (paste): পুরনো font, রং, link বাদ দিয়ে শুধু লেখা আনে।
- **Highlight** marker কলমের মতো বাছা শব্দে উজ্জ্বল রং দেয়। **Shading** (Paragraph group) গোটা paragraph-এর পিছনে রং দিতে পারে, বাছা শব্দের পিছনেও পারে।`)),
        sec('File types', 'File-এর ধরন',
          table(['Extension', ['What it is', 'কী']], [
            ['**.docx**', ['normal document', 'সাধারণ document']],
            ['**.doc**', ['document of Word 97-2003', 'Word 97-2003-এর document']],
            ['**.docm**', ['document with macros', 'macro সহ document']],
            ['**.dotx**', ['template; double-click opens a new document made from it', 'template; দুবার click করলে তা থেকে নতুন document খোলে']],
            ['**.rtf**', ['Rich Text Format', 'Rich Text Format']],
            ['**.odt**', ['OpenDocument Text', 'OpenDocument Text']],
            ['**.txt**', ['plain text; bold and pictures are lost', 'শুধু লেখা; bold আর ছবি হারিয়ে যায়']],
            ['**.pdf**', ['looks the same on every computer. Word can also open a PDF and turn it into editable text.', 'সব কম্পিউটারে একই দেখায়। PDF খুলে Word সেটিকে edit করার মতো লেখায় বদলাতেও পারে।']],
          ])),
      ],
      examples: [
        E(T('Only one page inside a portrait report must be landscape. What do you need?', 'একটি portrait report-এর মাঝের শুধু একটি page landscape হবে। কী লাগবে?'), [
          T('A page break only starts a new page; the direction stays the same.', 'Page break শুধু নতুন page শুরু করে, দিক একই থাকে।'),
          T('A different page setting needs its own section.', 'আলাদা page setting-এর জন্য আলাদা section চাই।'),
          T('So put a section break before it and one after it.', 'তাই ওই page-এর আগে একটি আর পরে একটি section break।'),
        ], T('**Section breaks before and after the page**', 'উত্তর: **Page-এর আগে ও পরে section break**')),
        E(T('Which of these is not an indent: Left, First Line, Hanging, Center?', 'কোনটি indent নয়: Left, First Line, Hanging, Center?'), [
          T('An indent moves a line away from the margin.', 'Indent মানে margin থেকে লাইন সরে আসা।'),
          T('Center places the line in the middle; that is alignment.', 'Center লাইনকে মাঝখানে রাখে; সেটি alignment।'),
        ], T('**Center**', 'উত্তর: **Center**')),
        E(T('You select a full table and press Delete. What is left?', 'গোটা table select করে Delete চাপলে। কী থাকবে?'), [
          T('The Delete key works on the contents.', 'Delete key কাজ করে ভিতরের লেখার উপর।'),
          T('Rows and columns are not contents.', 'Row আর column ভিতরের লেখা নয়।'),
        ], T('**An empty table**', 'উত্তর: **ফাঁকা table**')),
        E(T('"Calcutta" must become "Kolkata" in 40 places. What is the quickest way?', '৪০ জায়গায় "Calcutta" বদলে "Kolkata" করতে হবে। সবচেয়ে তাড়াতাড়ি কীভাবে?'), [
          T('Finding is not enough; the word must change.', 'শুধু খুঁজলে হবে না, শব্দ বদলাতেও হবে।'),
          T('Open Replace and choose Replace All.', 'Replace খুলে Replace All দাও।'),
        ], T('**Ctrl + H, then Replace All**', 'উত্তর: **Ctrl + H, তারপর Replace All**')),
        E(T('What is the address of the cell in the 4th column and 2nd row of a Word table?', 'Word table-এর চতুর্থ column, দ্বিতীয় row-র cell-এর ঠিকানা কী?'), [
          T('Columns are A, B, C, D: the 4th is D.', 'Column হল A, B, C, D: চতুর্থটি D।'),
          T('Write the row number after it.', 'তার পরে row-র সংখ্যা লেখো।'),
        ], T('**D2**', 'উত্তর: **D2**')),
      ],
    },
    {
      level: 'advanced',
      sections: [
        sec('Mail Merge', 'Mail Merge: এক চিঠি, অনেক মানুষ',
          T(`The same letter goes to many people, each with their own name and address.

1. **Main document**: the letter that is the same for all.
2. **Data source**: the list of names and addresses, such as an Excel sheet.
3. **Merge fields**: places for the details, shown as «FirstName». **Address Block** puts name and address together.
4. **Preview Results**: see the real names.
5. **Finish & Merge**: print, send by e-mail, or **Edit Individual Documents** to get one new file with all the letters.

**Edit Recipient List** lets you leave some people out. Start Mail Merge offers Letters, E-mail Messages, Envelopes, Labels and Directory. A spreadsheet can be the data source, but it is not one of these document types.`,
          `একই চিঠি অনেকজনকে যাবে, কিন্তু প্রত্যেকের নিজের নাম-ঠিকানা থাকবে।

1. **Main document**: যে চিঠি সবার জন্য এক।
2. **Data source**: নাম-ঠিকানার তালিকা, যেমন একটি Excel sheet।
3. **Merge field**: নাম-ঠিকানা বসার জায়গা, দেখায় «FirstName» এভাবে। **Address Block** নাম আর ঠিকানা একসঙ্গে বসায়।
4. **Preview Results**: আসল নাম বসিয়ে দেখো।
5. **Finish & Merge**: ছাপাও, e-mail করো, বা **Edit Individual Documents** দিয়ে সব চিঠি একটি নতুন file-এ আনো।

**Edit Recipient List** দিয়ে কয়েকজনকে বাদ দেওয়া যায়। Start Mail Merge-এ থাকে Letters, E-mail Messages, Envelopes, Labels আর Directory। Spreadsheet data source হতে পারে, কিন্তু এই তালিকার document type নয়।`)),
        sec('Checking and sharing', 'পরীক্ষা করা আর অন্যকে দেখানো',
          T(`- **F7**: spelling and grammar. **Red wavy line** = possible spelling mistake. **Ignore All** skips a word in the whole document.
- **AutoCorrect** changes *teh* to *the* by itself.
- **Thesaurus**: words with the same or opposite meaning.
- **Track Changes** (Ctrl + Shift + E): marks each insertion and deletion. Then **Accept** or **Reject** (Changes group).
- **No Markup**: see the document as if all changes were accepted. The changes are still there.
- **New comment**: Ctrl + Alt + M.
- **Compare**: shows the differences between two versions.
- **Restrict Editing** (Review): limits what others can change.
- Password to open: **File > Info > Protect Document > Encrypt with Password**.`,
          `- **F7**: বানান ও grammar। **লাল ঢেউ-দাগ** = বানান ভুল হতে পারে। **Ignore All** দিলে গোটা document-এ সেই শব্দ আর ধরে না।
- **AutoCorrect** নিজে থেকেই *teh*-কে *the* করে দেয়।
- **Thesaurus**: একই বা উল্টো মানের শব্দ।
- **Track Changes** (Ctrl + Shift + E): কী জোড়া হল, কী বাদ গেল, সব দাগিয়ে রাখে। পরে **Accept** বা **Reject** (Changes group)।
- **No Markup**: সব বদল মেনে নিলে কেমন দেখাবে তা দেখায়। বদলগুলো কিন্তু রয়েই যায়।
- **নতুন comment**: Ctrl + Alt + M।
- **Compare**: দুই version-এর তফাত দেখায়।
- **Restrict Editing** (Review): অন্যরা কতটা বদলাতে পারবে তা বেঁধে দেয়।
- খোলার password: **File > Info > Protect Document > Encrypt with Password**।`)),
        sec('Long reports', 'বড় report-এর কাজ',
          T(`- **Table of Contents** is made from **heading styles**. After adding headings press **Update Table**.
- **Footnote**: note at the bottom of the same page. **Endnote** (Ctrl + Alt + D): normally at the end of the document.
- **Insert Caption**: "Figure 1" under a picture. **Table of Figures** is in the **Captions** group.
- **Cross-reference**: "see Table 3" whose number can be updated. **F9** updates selected fields.
- **Bookmark**: marks a place so that a hyperlink can jump to it.
- **Quick Parts**: saves text you use often, such as an office address.
- **SmartArt**: ready diagrams such as an organisation chart.`,
          `- **Table of Contents** তৈরি হয় **heading style** থেকে। নতুন heading যোগ হলে **Update Table** দাও।
- **Footnote**: একই page-এর নিচে টীকা। **Endnote** (Ctrl + Alt + D): সাধারণত document-এর শেষে।
- **Insert Caption**: ছবির নিচে "Figure 1"। **Table of Figures** থাকে **Captions** group-এ।
- **Cross-reference**: "see Table 3" লেখার সংখ্যাটি update করা যায়। **F9** চাপলে select করা field update হয়।
- **Bookmark**: একটি জায়গায় চিহ্ন, hyperlink সেখানে লাফ দিতে পারে।
- **Quick Parts**: বারবার লাগে এমন লেখা জমিয়ে রাখে, যেমন অফিসের ঠিকানা।
- **SmartArt**: তৈরি নকশা, যেমন অফিসের পদের chart।`)),
        sec('Views', 'View: কোনটা কখন',
          table(['View', ['Use', 'কাজ']], [
            ['**Print Layout**', ['as it will look on paper; the usual view', 'কাগজে যেমন ছাপবে; সাধারণত এটিই থাকে']],
            ['**Read Mode**', ['comfortable reading, few tools', 'আরামে পড়া, tool কম']],
            ['**Web Layout**', ['as a web page', 'web page-এর মতো']],
            ['**Outline**', ['headings; move whole sections', 'heading ধরে গোটা অংশ সরানো']],
            ['**Draft**', ['mainly text, for quick typing', 'মূলত শুধু লেখা, তাড়াতাড়ি টাইপ']],
          ]),
          T('Zoom goes up to **500%**. Ctrl + mouse wheel also zooms. **Split** (View, Window group) shows two parts of one document.',
            'Zoom সর্বোচ্চ **500%**। Ctrl ধরে mouse-এর চাকা ঘোরালেও zoom হয়। **Split** (View, Window group) এক document-এর দুই অংশ একসঙ্গে দেখায়।')),
        sec('Less common keys', 'কম চেনা কিন্তু আসতে পারে এমন key',
          keys([
            ['Ctrl + Shift + D', 'Double underline', 'নিচে দুটি দাগ'],
            ['Ctrl + Shift + W', 'Underline words, not spaces', 'শুধু শব্দের নিচে দাগ, ফাঁকে নয়'],
            ['Ctrl + Shift + A / K', 'All caps / Small caps', 'All caps / Small caps'],
            ['Ctrl + Shift + Plus', 'Superscript, as in x²', 'Superscript, যেমন x²'],
            ['Ctrl + =', 'Subscript, as in H₂O', 'Subscript, যেমন H₂O'],
            ['Ctrl + Spacebar', 'Remove character formatting', 'অক্ষরের সাজ মোছা'],
            ['Ctrl + Q', 'Remove paragraph formatting', 'Paragraph-এর সাজ মোছা'],
            ['Ctrl + Shift + N', 'Normal style', 'Normal style'],
            ['Ctrl + Alt + 1', 'Heading 1', 'Heading 1'],
            ['Ctrl + Shift + 8', 'Show or hide ¶ marks', '¶ চিহ্ন দেখানো বা লুকোনো'],
            ['Ctrl + Shift + Spacebar', 'Space that does not break the line', 'যে space-এ লাইন ভাঙে না'],
            ['Ctrl + Delete', 'Delete the next word', 'পরের শব্দ মোছা'],
            ['Ctrl + K', 'Hyperlink', 'Hyperlink'],
            ['F4', 'Repeat the last action', 'শেষ কাজ আবার করা'],
            ['F8', 'Extend selection', 'Select বাড়াতে থাকা'],
            ['Alt + P', 'Open the Layout tab', 'Layout tab খোলা'],
          ])),
      ],
      examples: [
        E(T('In a mail merge, 3 of 500 people should not get the letter. What do you use?', 'Mail merge-এ ৫০০ জনের মধ্যে ৩ জনকে চিঠি পাঠাবে না। কী ব্যবহার করবে?'), [
          T('The letter is not the problem; the list is.', 'চিঠিতে বদল নয়, বদল নামের তালিকায়।'),
          T('Open the list and untick the three names.', 'তালিকা খুলে তিনটি নামের টিক তুলে দাও।'),
        ], T('**Edit Recipient List**', 'উত্তর: **Edit Recipient List**')),
        E(T('New headings do not appear in the table of contents. Why, and what to do?', 'নতুন heading সূচিপত্রে আসছে না। কেন, কী করবে?'), [
          T('The table is not redrawn by itself each time you type.', 'লেখার সঙ্গে সঙ্গে সূচিপত্র নিজে বদলায় না।'),
          T('Check that the lines have a heading style.', 'দেখো লাইনগুলোতে heading style দেওয়া আছে কি না।'),
          T('Then update it.', 'তারপর update করো।'),
        ], T('**Use heading styles, then Update Table**', 'উত্তর: **Heading style দিয়ে Update Table**')),
        E(T('You chose No Markup and the marks are gone. Are the changes accepted?', 'No Markup দিলে দাগগুলো চলে গেল। বদলগুলো কি মেনে নেওয়া হয়ে গেল?'), [
          T('No Markup changes only what you see.', 'No Markup শুধু দেখার ধরন বদলায়।'),
          T('Accept or Reject is needed to finish the changes.', 'বদল পাকা করতে Accept বা Reject লাগে।'),
        ], T('**No, they are only hidden.**', 'উত্তর: **না, শুধু লুকোনো আছে।**')),
        E(T('A heading sits alone at the bottom of a page. Which paragraph option cures it?', 'একটি heading একা page-এর নিচে পড়ে আছে। Paragraph-এর কোন option লাগবে?'), [
          T('The heading must stay on the same page as the next paragraph.', 'Heading আর তার পরের paragraph একই page-এ থাকা চাই।'),
          T('Pressing Enter again and again will break when the text changes.', 'বারবার Enter চাপলে লেখা বদলালেই আবার গোলমাল হবে।'),
        ], T('**Keep with next**', 'উত্তর: **Keep with next**')),
      ],
    },
  ],
  strategy: {
    heading: T('How to answer', 'কীভাবে উত্তর করবে'),
    sections: [
      sec('1. What kind of question?', '১. কী ধরনের প্রশ্ন?', T('Key, tab, or use of a feature. Decide this first.', 'Key, tab, না feature-এর কাজ? আগে এটা ঠিক করো।')),
      sec('2. For a tab, think of the job', '২. Tab হলে কাজটা ভাবো', T('Look of text: Home. New thing: Insert. Paper: Layout. Checking: Review. Only seeing: View.', 'লেখার চেহারা: Home। নতুন জিনিস: Insert। কাগজ: Layout। পরীক্ষা: Review। শুধু দেখা: View।')),
      sec('3. For a key, try the first letter', '৩. Key হলে প্রথম অক্ষর দেখো', T('Then check the ones that do not match: E, H, K, D, T, Q.', 'তারপর যেগুলো মেলে না সেগুলো মনে করো: E, H, K, D, T, Q।')),
      sec('4. Look for NOT', '৪. NOT আছে কি না দেখো', T('"Which is NOT..." wants the odd one. Three options will be true.', '"Which is NOT..." থাকলে বেমানানটি চাইছে। তিনটি option ঠিক কথা হবে।')),
    ],
  },
  practice: E(
    T('Make a heading bold, put it in the centre, then save the file under a new name. Which three keys?', 'একটি heading মোটা করবে, মাঝখানে আনবে, তারপর file নতুন নামে রাখবে। কোন তিনটি key?'),
    [
      T('Bold: Ctrl + B.', 'মোটা মানে Bold: Ctrl + B।'),
      T('Centre: Ctrl + E, not Ctrl + C (that is copy).', 'মাঝখানে: Ctrl + E। Ctrl + C নয়, সেটি copy।'),
      T('A new name means Save As: F12.', 'নতুন নাম মানে Save As: F12।'),
    ],
    T('**Ctrl + B, Ctrl + E, F12**', 'উত্তর: **Ctrl + B, Ctrl + E, F12**'),
  ),
  rules: [
    rule('Tab = job', 'Tab মানে কাজের ধরন', 'Home look, Insert new, Layout paper, Review check, View see.', 'Home চেহারা, Insert নতুন জিনিস, Layout কাগজ, Review পরীক্ষা, View দেখা।'),
    rule('L, E, R, J', 'L, E, R, J: লেখা কোথায় বসবে', 'Left, centre, right, justify.', 'বাঁয়ে, মাঝে, ডানে, দুই ধার সমান।'),
    rule('1, 5, 2', '1, 5, 2 দিয়ে line spacing', 'Ctrl + 1 single, Ctrl + 5 one and a half, Ctrl + 2 double.', 'Ctrl + 1 এক, Ctrl + 5 দেড়, Ctrl + 2 দুই।'),
    rule('Page break or section break', 'Page break না section break', 'New page only: page break. New settings: section break.', 'শুধু নতুন page: page break। আলাদা setting: section break।'),
    rule('Mail Merge order', 'Mail Merge-এর ক্রম', 'Letter, list, fields, preview, finish.', 'চিঠি, তালিকা, field, preview, finish।'),
    rule('Extensions', 'Extension চেনো', '.docx document, .docm with macros, .dotx template.', '.docx সাধারণ, .docm macro সহ, .dotx template।'),
  ],
  tips: [
    T('Ctrl + H is Replace. Help is F1.', 'Ctrl + H মানে Replace। Help হল F1।'),
    T('Watermark and Page Borders are on the Design tab.', 'Watermark আর Page Borders থাকে Design tab-এ।'),
    T('Ctrl + D opens the Font box; Ctrl + Shift + D gives a double underline.', 'Ctrl + D দিলে Font box; Ctrl + Shift + D দিলে নিচে দুটি দাগ।'),
    T('Shift + Enter stays in the same paragraph; Enter starts a new one.', 'Shift + Enter একই paragraph-এ থাকে; Enter নতুন paragraph শুরু করে।'),
    T('Read these keys on a real keyboard once a day. Your fingers will remember them in the exam.', 'রোজ একবার আসল keyboard-এ key-গুলো চেপে দেখো। পরীক্ষায় আঙুলই মনে করিয়ে দেবে।'),
  ],
};
