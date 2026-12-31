'use strict';

const { T, E, keys, rule, sec, table } = require('../kit');

module.exports = {
  subject: 'computer',
  topic: 'computer_basics',
  title: T('Computer Basics', 'কম্পিউটারের প্রাথমিক ধারণা'),
  emoji: '🖥️',
  intro: T(
    'A computer takes something in, works on it, and gives something out. This chapter covers its parts, memory, Windows, the internet, safety and binary numbers.',
    'কম্পিউটার কিছু নেয়, তার উপর কাজ করে, তারপর ফল দেয়। এই অধ্যায়ে আছে তার অংশ, memory, Windows, internet, নিরাপত্তা আর binary সংখ্যা।',
  ),
  levels: [
    {
      level: 'basic',
      sections: [
        sec('Input, process, output', 'Input, process, output: তিন ধাপের কাজ',
          T('Think of a tea stall: milk and tea go in, boiling is the work, a cup of tea comes out. A computer works in the same order.', 'চায়ের দোকান ভাবো: দুধ-চা পাতা ঢোকে, ফোটানো হয়, এক কাপ চা বেরোয়। কম্পিউটারও এই ক্রমে কাজ করে।'),
          table([['Type', 'ধরন'], ['Devices', 'যন্ত্র']], [
            ['**Input**', ['keyboard, mouse, scanner, microphone, barcode reader, OMR, MICR, fingerprint reader', 'keyboard, mouse, scanner, microphone, barcode reader, OMR, MICR, আঙুলের ছাপের যন্ত্র']],
            ['**Output**', ['monitor, printer, speaker, projector, plotter', 'monitor, printer, speaker, projector, plotter']],
            [['**Both**', '**দুটোই**'], ['touch screen', 'touch screen']],
          ]),
          T(`- **MICR**: reads the special numbers at the bottom of bank cheques.
- **OMR**: reads filled circles on answer sheets.
- **OCR**: turns a scanned page into text you can edit.
- **Plotter**: draws large maps and engineering drawings.
- **Dot matrix** printer strikes a ribbon (impact printer). Inkjet and laser do not strike.`,
          `- **MICR**: ব্যাঙ্কের cheque-এর নিচের বিশেষ সংখ্যা পড়ে।
- **OMR**: উত্তরপত্রের ভরাট গোল পড়ে।
- **OCR**: scan করা পাতাকে edit করার মতো লেখায় বদলায়।
- **Plotter**: বড় মানচিত্র আর নকশা আঁকে।
- **Dot matrix** printer ফিতেয় ঘা দিয়ে ছাপে (impact printer)। Inkjet আর laser ঘা দেয় না।`)),
        sec('CPU', 'CPU: কম্পিউটারের মাথা',
          T(`CPU = **Central Processing Unit**. It has three parts:

- **ALU** (Arithmetic Logic Unit): sums and comparisons
- **CU** (Control Unit): tells the other parts what to do
- **Registers**: very small, very fast places inside the CPU

The input unit is **not** a part of the CPU. A CPU on one chip is a **microprocessor**. Its speed is measured in **Hertz** (GHz). CPU and RAM sit on the **motherboard**.`,
          `CPU = **Central Processing Unit**। এর তিনটি অংশ:

- **ALU** (Arithmetic Logic Unit): হিসাব আর তুলনা
- **CU** (Control Unit): অন্য অংশকে বলে কী করতে হবে
- **Register**: CPU-র ভিতরে খুব ছোট, খুব দ্রুত রাখার জায়গা

Input unit CPU-র অংশ **নয়**। একটিমাত্র chip-এ তৈরি CPU হল **microprocessor**। গতি মাপে **Hertz**-এ (GHz)। CPU আর RAM বসে **motherboard**-এ।`)),
        sec('Memory and storage', 'Memory আর storage',
          table(['', 'RAM', 'ROM'], [
            [['**When power goes**', '**বিদ্যুৎ গেলে**'], ['everything is lost (volatile)', 'সব মুছে যায় (volatile)'], ['stays (non-volatile)', 'থেকে যায় (non-volatile)']],
            [['**Holds**', '**কী থাকে**'], ['the work you are doing now', 'এখন যে কাজ করছ'], ['start-up instructions', 'চালু হওয়ার নির্দেশ']],
          ]),
          T(`**Storage** keeps files for a long time: hard disk, **SSD** (no moving parts), pen drive, DVD (read by laser), magnetic tape (cheap backup).

From fastest to slowest: **register → cache → RAM → SSD → hard disk → tape**.`,
          `**Storage** file অনেকদিন রাখে: hard disk, **SSD** (ভিতরে কিছু ঘোরে না), pen drive, DVD (laser দিয়ে পড়ে), magnetic tape (সস্তায় backup)।

দ্রুত থেকে ধীর: **register → cache → RAM → SSD → hard disk → tape**।`),
          table([['Unit', 'একক'], ['Equals', 'সমান']], [
            ['1 nibble', '4 bit'], ['1 byte', '8 bit'], ['1 KB', '1024 byte'], ['1 MB', '1024 KB'], ['1 GB', '1024 MB'], ['1 TB', '1024 GB'], ['1 PB', '1024 TB'],
          ])),
        sec('Software', 'Software দুই রকম',
          table([['System software', 'System software'], ['Application software', 'Application software']], [
            [['runs the computer', 'কম্পিউটার চালায়'], ['does your work', 'তোমার কাজ করে']],
            [['Windows, Linux, device driver, compiler', 'Windows, Linux, device driver, compiler'], ['MS Word, Excel, browser, CRM, ERP', 'MS Word, Excel, browser, CRM, ERP']],
          ]),
          T(`- **Linux** is open source. **Kernel** is the central part of an operating system.
- **Device driver** lets the system talk to a printer or other device.
- **Utility software**: antivirus, disk cleanup.
- Starting a computer is **booting**. **Restart** is a warm boot; switching on is a cold boot.`,
          `- **Linux** open source। **Kernel** হল operating system-এর মূল অংশ।
- **Device driver** দিয়ে system কথা বলে printer বা অন্য যন্ত্রের সঙ্গে।
- **Utility software**: antivirus, disk cleanup।
- কম্পিউটার চালু হওয়াকে বলে **booting**। **Restart** হল warm boot; বন্ধ অবস্থা থেকে চালু করা cold boot।`)),
        sec('Full forms', 'পুরো নাম',
          table([['Short', 'ছোট নাম'], ['Full form', 'পুরো নাম']], [
            ['CPU', 'Central Processing Unit'], ['RAM', 'Random Access Memory'], ['ROM', 'Read Only Memory'], ['USB', 'Universal Serial Bus'],
            ['BIOS', 'Basic Input Output System'], ['UPS', 'Uninterruptible Power Supply'], ['PDF', 'Portable Document Format'], ['GUI', 'Graphical User Interface'],
            ['URL', 'Uniform Resource Locator'], ['HTTP', 'HyperText Transfer Protocol'], ['WWW', 'World Wide Web'], ['ISP', 'Internet Service Provider'],
          ])),
      ],
      examples: [
        E(T('Which is not a part of the CPU: Registers, Control Unit, ALU, Input Unit?', 'কোনটি CPU-র অংশ নয়: Registers, Control Unit, ALU, Input Unit?'), [
          T('CPU = ALU + CU + registers.', 'CPU মানে ALU + CU + register।'),
          T('The input unit only sends data in from outside.', 'Input unit শুধু বাইরে থেকে তথ্য পাঠায়।'),
        ], T('**Input Unit**', 'উত্তর: **Input Unit**')),
        E(T('How many bits are in 6 bytes?', '6 byte-এ কত bit?'), [
          T('1 byte = 8 bits.', '1 byte = 8 bit, মনে রাখো।'),
          T('6 × 8 = 48.', 'গুণ করো: 6 × 8 = 48।'),
        ], T('**48 bits**', 'উত্তর: **48 bit**')),
        E(T('How many GB is 5120 MB?', '5120 MB মানে কত GB?'), [
          T('Going to a bigger unit: divide by 1024.', 'বড় এককে যাচ্ছ, তাই 1024 দিয়ে ভাগ।'),
          T('5120 ÷ 1024 = 5.', 'ভাগফল: 5120 ÷ 1024 = 5।'),
        ], T('**5 GB**', 'উত্তর: **5 GB**')),
        E(T('Which is not application software: MS Word, ERP, CRM, Compiler?', 'কোনটি application software নয়: MS Word, ERP, CRM, Compiler?'), [
          T('Word, ERP and CRM do office work.', 'Word, ERP, CRM অফিসের কাজ করে।'),
          T('A compiler turns programs into machine language: a system job.', 'Compiler program-কে machine language করে: এটি system-এর কাজ।'),
        ], T('**Compiler**', 'উত্তর: **Compiler**')),
      ],
    },
    {
      level: 'intermediate',
      sections: [
        sec('Windows keys', 'Windows-এর key',
          keys([
            ['Windows + E', 'File Explorer', 'File Explorer'],
            ['Windows + D', 'Show the desktop', 'Desktop দেখানো'],
            ['Windows + L', 'Lock the computer', 'কম্পিউটার lock'],
            ['Windows + R', 'Run box', 'Run box'],
            ['Windows + I', 'Settings', 'Settings'],
            ['Windows + V', 'Clipboard history', 'আগে copy করা জিনিসের তালিকা'],
            ['Windows + P', 'Projector choices', 'Projector-এর option'],
            ['Windows + Tab', 'Task View', 'Task View'],
            ['Windows + Up Arrow', 'Maximise the window', 'Window বড় করা'],
            ['Windows + Shift + S', 'Screenshot of a part', 'পর্দার এক অংশের ছবি'],
            ['Alt + Print Screen', 'Copy only the active window', 'শুধু active window-র ছবি copy'],
            ['Alt + Tab', 'Go to another open window', 'অন্য খোলা window-তে যাওয়া'],
            ['Alt + F4', 'Close the active window', 'Active window বন্ধ'],
            ['Ctrl + Shift + Esc', 'Task Manager', 'Task Manager'],
          ])),
        sec('Files and folders', 'File আর folder',
          T(`- **F2** renames. **Ctrl + Shift + N** makes a new folder.
- **Ctrl + X, Ctrl + V** moves a file; **Ctrl + C, Ctrl + V** copies it.
- **Delete** sends a file to the Recycle Bin, and you can restore it. **Shift + Delete** does not send it there.
- A name cannot have these: \`\\ / : * ? " < > |\`
- Report.txt and report.txt are the same name in one Windows folder.
- **Notepad** is for plain text.
- Extensions: **.docx** Word, **.xlsx** Excel, **.pptx** PowerPoint, **.jpg** and **.png** pictures, **.zip** compressed, **.exe** program.`,
          `- **F2** চাপলে নাম বদলায়। **Ctrl + Shift + N** নতুন folder।
- **Ctrl + X, Ctrl + V** file সরায়; **Ctrl + C, Ctrl + V** copy করে।
- **Delete** দিলে file যায় Recycle Bin-এ, ফেরানো যায়। **Shift + Delete** দিলে সেখানে যায় না।
- নামে এগুলো চলে না: \`\\ / : * ? " < > |\`
- Windows-এর এক folder-এ Report.txt আর report.txt একই নাম।
- **Notepad** সাদামাটা লেখার জন্য।
- Extension: **.docx** Word, **.xlsx** Excel, **.pptx** PowerPoint, **.jpg** আর **.png** ছবি, **.zip** চেপে ছোট করা, **.exe** program।`)),
        sec('Keyboard words', 'Keyboard-এর কথা',
          T(`- **Function keys**: F1 to F12.
- **Toggle keys** (on or off): Caps Lock, Num Lock, Scroll Lock.
- **Modifier keys** (used with another key): Ctrl, Alt, Shift.
- **Backspace** removes the letter on the left; **Delete** the one on the right.`,
          `- **Function key**: F1 থেকে F12।
- **Toggle key** (চালু বা বন্ধ): Caps Lock, Num Lock, Scroll Lock।
- **Modifier key** (অন্য key-র সঙ্গে চাপে): Ctrl, Alt, Shift।
- **Backspace** বাঁদিকের অক্ষর মোছে; **Delete** ডানদিকের।`)),
        sec('Internet and e-mail', 'Internet আর e-mail',
          table(['', ['What it does', 'কাজ']], [
            ['**Browser**', ['opens web pages: Chrome, Firefox, Edge', 'web page খোলে: Chrome, Firefox, Edge']],
            ['**HTML**', ['language that describes a web page', 'web page-এর গঠন লেখার ভাষা']],
            ['**HTTPS**', ['connection is encrypted', 'সংযোগ encrypted']],
            ['**DNS**', ['turns a site name into an IP address', 'site-এর নামকে IP address-এ বদলায়']],
            ['**FTP**', ['moves files', 'file পাঠানো-আনা']],
            ['**SMTP**', ['**sends** mail', 'mail **পাঠায়**']],
            ['**IMAP**', ['reads mail kept on the server', 'server-এ রাখা mail পড়ায়']],
            ['**Cookie**', ['small file by which a site remembers you', 'ছোট file, যা দিয়ে site তোমাকে মনে রাখে']],
          ]),
          T(`E-mail: **Cc** = carbon copy, everyone can see it. **Bcc** = blind carbon copy, others cannot see it. **Reply All** answers everybody.

In \`https://www.example.com/docs/page.html\` the **host name** is \`www.example.com\`. What comes after # is the **fragment**. Indian government sites usually end in **.gov.in**.

Browser: **Ctrl + T** new tab, **Ctrl + Shift + T** open the closed tab again. A private window does **not** hide you from your internet company.`,
          `E-mail: **Cc** = carbon copy, সবাই দেখতে পায়। **Bcc** = blind carbon copy, অন্যরা দেখতে পায় না। **Reply All** সবাইকে উত্তর পাঠায়।

\`https://www.example.com/docs/page.html\` ঠিকানায় **host name** হল \`www.example.com\`। # চিহ্নের পরের অংশ **fragment**। ভারতের সরকারি site সাধারণত শেষ হয় **.gov.in** দিয়ে।

Browser: **Ctrl + T** নতুন tab, **Ctrl + Shift + T** বন্ধ করা tab আবার খোলা। Private window তোমাকে internet company-র কাছ থেকে লুকোয় **না**।`)),
        sec('Safety', 'নিরাপত্তা: কোন বিপদের কী নাম',
          table([['Name', 'নাম'], ['What it does', 'কী করে']], [
            ['**Virus**', ['joins a file or program and spreads when it runs', 'file বা program-এর সঙ্গে জুড়ে থাকে, সেটি চললে ছড়ায়']],
            ['**Worm**', ['spreads by itself through a network', 'network দিয়ে নিজে নিজে ছড়ায়']],
            ['**Trojan horse**', ['looks useful, does harm secretly', 'দেখতে কাজের, লুকিয়ে ক্ষতি করে']],
            ['**Ransomware**', ['locks your files and asks for money', 'file আটকে টাকা চায়']],
            ['**Spyware**', ['secretly collects your information', 'চুপিচুপি তোমার তথ্য নেয়']],
            ['**Keylogger**', ['records the keys you press', 'কোন key চাপছ লিখে রাখে']],
            ['**Phishing**', ['fake message to steal a password', 'password চুরির ভুয়ো বার্তা']],
            ['**Spam**', ['unwanted bulk mail', 'গাদা গাদা অবাঞ্ছিত mail']],
            ['**Denial of service**', ['floods a site so that it cannot work', 'এত অনুরোধ পাঠায় যে site অচল']],
          ]),
          T(`**Protection**

- **Firewall**: watches network traffic and blocks by rules
- **IDS** only warns; **IPS** can also block
- **Encryption**: turns data into secret form
- **Two-factor authentication**: password + OTP
- **Application security**: finds and corrects security problems in applications
- **CAPTCHA**: checks that you are a human
- **Backup** on a separate disk: brings files back after a disaster
- Strong password: long, mixed, no name or date of birth`,
          `**বাঁচার উপায়**

- **Firewall**: network-এর যাওয়া-আসা দেখে, নিয়ম মেনে আটকায়
- **IDS** শুধু সাবধান করে; **IPS** আটকাতেও পারে
- **Encryption**: তথ্যকে গোপন চেহারায় বদলায়
- **Two-factor authentication**: password + OTP
- **Application security**: application-এর নিরাপত্তার ত্রুটি খুঁজে ঠিক করে
- **CAPTCHA**: তুমি মানুষ কি না পরীক্ষা করে
- আলাদা disk-এ **backup**: বিপদের পরে file ফিরিয়ে আনে
- শক্ত password: লম্বা, মেশানো, নাম বা জন্মতারিখ নয়`)),
      ],
      examples: [
        E(T('A mail "from the bank" asks for your password through a link. What is this called?', '"ব্যাঙ্ক থেকে" আসা mail-এ link দিয়ে password চাইছে। একে কী বলে?'), [
          T('It pretends to be someone you trust.', 'বিশ্বাসের কারও ছদ্মবেশ ধরেছে।'),
          T('It is fishing for your password. A bank never asks for it.', 'Password ধরার ছিপ ফেলেছে। ব্যাঙ্ক কখনো password চায় না।'),
        ], T('**Phishing**', 'উত্তর: **Phishing**')),
        E(T('You are leaving the desk for tea. Which keys protect the computer?', 'চা খেতে উঠছ। কম্পিউটার বাঁচাতে কোন key?'), [
          T('Shut Down would close your work.', 'Shut Down দিলে কাজ বন্ধ হয়ে যাবে।'),
          T('L is for Lock.', 'L মানে Lock।'),
        ], T('**Windows + L**', 'উত্তর: **Windows + L**')),
        E(T('Worm or virus: which spreads without joining another program?', 'Worm না virus: কোনটি অন্য program-এ না জুড়েই ছড়ায়?'), [
          T('A virus needs a host file.', 'Virus-এর একটি file লাগে।'),
          T('A worm travels alone through the network.', 'Worm network দিয়ে একাই চলে।'),
        ], T('**Worm**', 'উত্তর: **Worm**')),
        E(T('You send one mail to 50 applicants. No one should see the others\' addresses. Which field?', '৫০ জন আবেদনকারীকে এক mail পাঠাবে। কেউ যেন অন্যের ঠিকানা না দেখে। কোন ঘরে লিখবে?'), [
          T('To and Cc are seen by all.', 'To আর Cc সবাই দেখে।'),
          T('B in Bcc is for blind.', 'Bcc-র B মানে blind, আড়ালে।'),
        ], T('**Bcc**', 'উত্তর: **Bcc**')),
      ],
    },
    {
      level: 'advanced',
      sections: [
        sec('Number systems', 'সংখ্যা পদ্ধতি',
          table([['System', 'পদ্ধতি'], ['Base', 'ভিত্তি (base)'], ['Digits', 'অঙ্ক']], [
            ['**Binary**', '2', '0, 1'],
            ['**Octal**', '8', '0-7'],
            ['**Decimal**', '10', '0-9'],
            ['**Hexadecimal**', '16', '0-9, A = 10, B = 11, C = 12, D = 13, E = 14, F = 15'],
          ]),
          T(`**To decimal:** write place values from the right and add.
Binary places: 16, 8, 4, 2, 1.
10110 = 16 + 0 + 4 + 2 + 0 = **22**
Octal 25 = 2 × 8 + 5 = **21**
Hexadecimal 3A = 3 × 16 + 10 = **58**

**From decimal:** divide by the base again and again; read the remainders from **bottom to top**.
13 ÷ 2 = 6 rem 1, 6 ÷ 2 = 3 rem 0, 3 ÷ 2 = 1 rem 1, 1 ÷ 2 = 0 rem 1 → **1101**`,
          `**Decimal করতে:** ডানদিক থেকে স্থানীয় মান বসিয়ে যোগ করো।
Binary-র ঘর: 16, 8, 4, 2, 1।
10110 = 16 + 0 + 4 + 2 + 0 = **22**
Octal 25 = 2 × 8 + 5 = **21**
Hexadecimal 3A = 3 × 16 + 10 = **58**

**Decimal থেকে:** base দিয়ে বারবার ভাগ করো; ভাগশেষ পড়ো **নিচ থেকে উপরে**।
13 ÷ 2 = 6 বাকি 1, 6 ÷ 2 = 3 বাকি 0, 3 ÷ 2 = 1 বাকি 1, 1 ÷ 2 = 0 বাকি 1 → **1101**`)),
        sec('Shortcuts between binary, octal and hex', 'Binary থেকে octal আর hex সহজে',
          T(`- Binary to **octal**: groups of **3** from the right. 110101 → 110 | 101 → **65**
- Binary to **hex**: groups of **4** from the right. 11101011 → 1110 | 1011 → **EB**
- Hex to binary: 4 bits for each digit. 9C → 1001 1100

**Adding:** 1 + 1 = 10 (write 0, carry 1).
0111 + 0101 = **1100** (7 + 5 = 12)

**Subtracting:** 1100 − 0101 = **0111** (12 − 5 = 7)

**1's complement:** change every 0 to 1 and 1 to 0. 10010 → **01101**
**2's complement:** 1's complement + 1. 0110 → 1001 → **1010**`,
          `- Binary থেকে **octal**: ডানদিক থেকে **3**টি করে ভাগ। 110101 → 110 | 101 → **65**
- Binary থেকে **hex**: ডানদিক থেকে **4**টি করে ভাগ। 11101011 → 1110 | 1011 → **EB**
- Hex থেকে binary: প্রতি অঙ্কে 4 bit। 9C → 1001 1100

**যোগ:** 1 + 1 = 10 (0 লেখো, হাতে 1)।
0111 + 0101 = **1100** (7 + 5 = 12)

**বিয়োগ:** 1100 − 0101 = **0111** (12 − 5 = 7)

**1's complement:** সব 0-কে 1, সব 1-কে 0 করো। 10010 → **01101**
**2's complement:** 1's complement-এর সঙ্গে 1 যোগ। 0110 → 1001 → **1010**`)),
        sec('Registers and kinds of memory', 'Register আর memory-র ধরন',
          table([['Name', 'নাম'], ['Holds or does', 'কী রাখে বা করে']], [
            ['**Program Counter**', ['address of the **next** instruction', '**পরের** নির্দেশের ঠিকানা']],
            ['**Instruction Register**', ['the instruction being decoded **now**', '**এখন** যে নির্দেশ বোঝা হচ্ছে']],
            ['**Accumulator**', ['result from the ALU', 'ALU-র ফল']],
            ['**Memory Address Register**', ['address of the memory place to use', 'memory-র যে জায়গা লাগবে তার ঠিকানা']],
            ['**Cache**', ['often used data, close to the CPU', 'বারবার লাগা তথ্য, CPU-র কাছে']],
            ['**DRAM**', ['must be refreshed again and again', 'বারবার refresh করতে হয়']],
            ['**SRAM**', ['no refresh, faster; used in cache', 'refresh লাগে না, বেশি দ্রুত; cache-এ লাগে']],
            ['**Mask ROM**', ['written in the factory', 'কারখানাতেই লেখা']],
            ['**EPROM**', ['erased by ultraviolet light', 'ultraviolet আলোয় মোছে']],
            ['**EEPROM**', ['erased by electricity', 'বিদ্যুৎ দিয়ে মোছে']],
            ['**Virtual memory**', ['part of the drive used as RAM', 'drive-এর এক অংশ RAM-এর মতো ব্যবহার']],
          ]),
          T('With 10 address lines a processor reaches 2¹⁰ = 1024 places. 16 lines give 2¹⁶ = 65,536 bytes = **64 KB**.', '10টি address line থাকলে 2¹⁰ = 1024টি জায়গা। 16টি থাকলে 2¹⁶ = 65,536 byte = **64 KB**।')),
        sec('Networks', 'Network-এর কথা',
          table([['Name', 'নাম'], ['Meaning', 'মানে']], [
            ['**LAN**', ['one office or building', 'একটি অফিস বা বাড়ির মধ্যে']],
            ['**WAN**', ['cities and countries; the Internet is the largest', 'শহর-দেশ জুড়ে; সবচেয়ে বড় হল Internet']],
            ['**Router**', ['joins different networks and chooses the path', 'আলাদা network জোড়ে, পথ বাছে']],
            ['**Switch**', ['inside a LAN, sends data to the right computer by MAC address', 'LAN-এর ভিতরে MAC address দেখে ঠিক কম্পিউটারে পাঠায়']],
            ['**Modem**', ['changes the signal for a telephone or cable line', 'telephone বা cable line-এর জন্য signal বদলায়']],
            ['**Star**', ['all joined to one central device', 'সবাই মাঝের একটি যন্ত্রে জোড়া']],
            ['**Bus**', ['all on one main cable', 'সবাই একটি প্রধান cable-এ']],
            ['**IPv4 address**', '32 bit'],
            ['**IPv6 address**', '128 bit'],
            ['**MAC address**', '48 bit'],
          ])),
        sec('Languages and history', 'ভাষা আর ইতিহাস',
          T(`- **Machine language**: 0 and 1; the CPU understands it directly.
- **Assembler**: assembly language to machine language.
- **Compiler**: translates the whole program first. **Interpreter**: one statement at a time.
- **Unicode** has codes for almost every script, Bengali too.

**Generations:** first vacuum tube, second transistor, third integrated circuit (IC), fourth microprocessor.

- **Charles Babbage** designed the Analytical Engine.
- The transistor was invented at **Bell Laboratories** in 1947.
- **PARAM** supercomputers are made by **C-DAC**.`,
          `- **Machine language**: শুধু 0 আর 1; CPU সরাসরি বোঝে।
- **Assembler**: assembly language থেকে machine language।
- **Compiler**: আগে গোটা program অনুবাদ করে। **Interpreter**: একটি একটি করে নির্দেশ।
- **Unicode**-এ প্রায় সব লিপির code আছে, বাংলারও।

**প্রজন্ম:** প্রথম vacuum tube, দ্বিতীয় transistor, তৃতীয় integrated circuit (IC), চতুর্থ microprocessor।

- **Charles Babbage** Analytical Engine-এর নকশা করেন।
- Transistor আবিষ্কার হয় **Bell Laboratories**-এ, 1947 সালে।
- **PARAM** supercomputer বানায় **C-DAC**।`)),
        sec('Starting up and care', 'চালু হওয়া আর যত্ন',
          T(`- **POST**: the check of hardware at switch-on.
- **Firmware**: software kept in a chip of a device, such as a printer.
- **Safe Mode**: starts with only basic drivers, to find a problem.
- **Defragment and Optimise Drives**: joins scattered pieces of files on a hard disk.
- **HDMI**: picture and sound in one cable. **Pixel**: the smallest dot of a picture.`,
          `- **POST**: চালু করলেই যন্ত্রাংশের পরীক্ষা।
- **Firmware**: যন্ত্রের chip-এ রাখা software, যেমন printer-এ।
- **Safe Mode**: শুধু দরকারি driver নিয়ে চালু হয়, সমস্যা খুঁজতে।
- **Defragment and Optimise Drives**: hard disk-এ ছড়ানো file-এর টুকরো জোড়ে।
- **HDMI**: এক cable-এ ছবি আর শব্দ। **Pixel**: ছবির সবচেয়ে ছোট বিন্দু।`)),
      ],
      examples: [
        E(T('Change the binary number 11010 to decimal.', 'Binary 11010-কে decimal করো।'), [
          T('Places: 16, 8, 4, 2, 1.', 'ঘর: 16, 8, 4, 2, 1।'),
          T('1s are under 16, 8 and 2.', '1 আছে 16, 8 আর 2-এর নিচে।'),
          T('16 + 8 + 2 = 26.', 'যোগ করো: 16 + 8 + 2 = 26।'),
        ], T('**26**', 'উত্তর: **26**')),
        E(T('Change decimal 19 to binary.', 'Decimal 19-কে binary করো।'), [
          T('19 = 16 + 2 + 1.', '19 ভাঙো: 16 + 2 + 1।'),
          T('Put 1 under 16, 2, 1 and 0 under 8, 4.', '16, 2, 1-এর নিচে 1, আর 8, 4-এর নিচে 0।'),
        ], T('**10011**', 'উত্তর: **10011**')),
        E(T('What is hexadecimal 4B in decimal?', 'Hexadecimal 4B মানে decimal-এ কত?'), [
          T('B = 11.', 'B মানে 11।'),
          T('4 × 16 + 11 = 64 + 11 = 75.', 'হিসাব: 4 × 16 + 11 = 64 + 11 = 75।'),
        ], T('**75**', 'উত্তর: **75**')),
        E(T('Which is not a valid octal number: 75, 107, 182, 66?', 'কোনটি octal সংখ্যা হতে পারে না: 75, 107, 182, 66?'), [
          T('Octal uses only 0 to 7.', 'Octal-এ শুধু 0 থেকে 7।'),
          T('182 has an 8.', '182-তে একটি 8 আছে।'),
        ], T('**182**', 'উত্তর: **182**')),
        E(T('A register holds the address of the next instruction. Is it the Program Counter or the Instruction Register?', 'একটি register-এ পরের নির্দেশের ঠিকানা থাকে। Program Counter না Instruction Register?'), [
          T('Address of what comes next: Program Counter.', 'এর পরে কী, তার ঠিকানা: Program Counter।'),
          T('The Instruction Register holds the instruction itself.', 'Instruction Register-এ থাকে নির্দেশটি নিজে।'),
        ], T('**Program Counter**', 'উত্তর: **Program Counter**')),
      ],
    },
  ],
  strategy: {
    heading: T('How to answer', 'কীভাবে উত্তর করবে'),
    sections: [
      sec('1. Put it in a group', '১. আগে দলে ফেলো', T('Hardware, software, memory, network or safety? Options from another group go out first.', 'Hardware, software, memory, network, না নিরাপত্তা? অন্য দলের option আগে বাদ দাও।')),
      sec('2. NOT questions', '২. NOT থাকা প্রশ্ন', T('Three options share something. Find that and pick the other.', 'তিনটি option-এ একটা মিল থাকবে। সেটি খুঁজে বাকিটি বাছো।')),
      sec('3. Numbers on paper', '৩. সংখ্যার হিসাব কাগজে', T('Write 16, 8, 4, 2, 1 first. Then change back to check.', 'আগে 16, 8, 4, 2, 1 লেখো। শেষে উল্টো করে মিলিয়ে নাও।')),
    ],
  },
  practice: E(
    T('A pen drive has 3 GB free. How many MB is that? If you switch off the computer, will the files in the pen drive go away?', 'একটি pen drive-এ 3 GB জায়গা ফাঁকা। কত MB? কম্পিউটার বন্ধ করলে pen drive-এর file কি মুছে যাবে?'),
    [
      T('1 GB = 1024 MB, so 3 × 1024 = 3072 MB.', '1 GB = 1024 MB, তাই 3 × 1024 = 3072 MB।'),
      T('Only RAM is emptied when the power goes.', 'বিদ্যুৎ গেলে শুধু RAM খালি হয়।'),
      T('A pen drive is storage, so the files stay.', 'Pen drive হল storage, তাই file থেকে যায়।'),
    ],
    T('**3072 MB; no, the files stay**', 'উত্তর: **3072 MB; না, file থেকে যায়**'),
  ),
  rules: [
    rule('CPU = ALU + CU + registers', 'CPU = ALU + CU + register, এই তিনটি', 'Input and output units are outside it.', 'Input আর output unit এর বাইরে।'),
    rule('RAM forgets, ROM remembers', 'RAM ভোলে, ROM মনে রাখে', 'When the power goes off.', 'বিদ্যুৎ চলে গেলে।'),
    rule('8 and 1024', '8 আর 1024 মনে রাখো', '8 bits = 1 byte; after that each step is 1024.', '8 bit = 1 byte; তার পরে প্রতি ধাপ 1024।'),
    rule('SMTP sends, IMAP reads', 'SMTP পাঠায়, IMAP পড়ায়', 'S for send.', 'S মানে send, পাঠানো।'),
    rule('Compiler and interpreter', 'Compiler আর interpreter', 'Whole program at once; one statement at a time.', 'একটি গোটা program একবারে; অন্যটি একটি একটি করে।'),
    rule('3 for octal, 4 for hex', 'Octal-এ 3, hex-এ 4', 'Group binary digits from the right.', 'Binary অঙ্ক ডানদিক থেকে ভাগ করো।'),
  ],
  tips: [
    T('A compiler is system software, not application software.', 'Compiler হল system software, application software নয়।'),
    T('A touch screen is both input and output.', 'Touch screen input আর output দুটোই।'),
    T('Shift + Delete skips the Recycle Bin. Think before you press.', 'Shift + Delete দিলে Recycle Bin-এ যায় না। চাপার আগে ভাবো।'),
    T('Octal never has 8 or 9.', 'Octal-এ 8 বা 9 কখনো থাকে না।'),
    T('Program Counter points to the next instruction, not the present one.', 'Program Counter দেখায় পরের নির্দেশ, এখনকারটি নয়।'),
  ],
};
