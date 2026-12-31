'use strict';

const { T, E, keys, rule, sec, table } = require('../kit');

module.exports = {
  subject: 'computer',
  topic: 'ms_powerpoint',
  title: T('MS PowerPoint', 'এমএস পাওয়ারপয়েন্ট (MS PowerPoint)'),
  emoji: '📽️',
  intro: T(
    'PowerPoint makes pages called slides, which you show to many people on a big screen. The exam asks keys, views, file types and pairs that look alike, such as transition and animation.',
    'বড় পর্দায় অনেককে দেখানোর পাতা বানায় PowerPoint। প্রতিটি পাতা একটি slide। পরীক্ষায় আসে key, view, file-এর ধরন, আর কাছাকাছি জিনিসের তফাত, যেমন transition আর animation।',
  ),
  levels: [
    {
      level: 'basic',
      sections: [
        sec('Presentation and slide', 'Presentation আর slide',
          T(`- A PowerPoint file is a **presentation**. Each page in it is a **slide**.
- To start: open PowerPoint and choose **Blank Presentation** or a theme.
- The dotted boxes on a slide are **placeholders**: places for a title, text or a picture.
- The arrangement of placeholders is the **layout**. The first slide has **Title Slide**; the next new slide gets **Title and Content**.
- **Comparison** layout has two content areas, each with its own small heading. **Blank** has no placeholders.
- Change a layout: Home > Layout, or right-click the thumbnail > Layout. **Reset** puts the placeholders back in their places.`,
          `- PowerPoint-এর file-কে বলে **presentation**। তার প্রতিটি পাতা একটি **slide**।
- শুরু: PowerPoint খুলে **Blank Presentation** বা কোনো theme বাছো।
- Slide-এর উপর ফুটকি দাগের ঘরগুলো **placeholder**: title, লেখা বা ছবি বসার জায়গা।
- Placeholder কীভাবে সাজানো, তাকে বলে **layout**। প্রথম slide-এ থাকে **Title Slide**; তার পরের নতুন slide-এ **Title and Content**।
- **Comparison** layout-এ পাশাপাশি দুটি অংশ, প্রতিটির নিজের ছোট heading। **Blank**-এ কোনো placeholder নেই।
- Layout বদলাতে: Home > Layout, বা thumbnail-এ right-click > Layout। **Reset** দিলে placeholder আবার নিজের জায়গায় ফেরে।`)),
        sec('What is on which tab', 'কোন tab-এ কী থাকে',
          table(['Tab', ['Main things', 'প্রধান জিনিস']], [
            ['**Home**', 'New Slide, Layout, Reset, Section, Font, Paragraph, Convert to SmartArt, Find, Replace'],
            ['**Insert**', 'Table, Pictures, Photo Album, Shapes, SmartArt, Chart, Zoom, Link, Action, Header & Footer, Object, Audio, Video, Screen Recording'],
            ['**Design**', 'Themes, Variants, Slide Size, Format Background'],
            ['**Transitions**', ['effect between slides, Sound, Duration, Apply To All, Advance Slide', 'দুই slide-এর মাঝের effect, Sound, Duration, Apply To All, Advance Slide']],
            ['**Animations**', ['effect on objects, Animation Pane, Trigger, Animation Painter', 'object-এর effect, Animation Pane, Trigger, Animation Painter']],
            ['**Slide Show**', 'From Beginning, From Current Slide, Custom Slide Show, Set Up Slide Show, Hide Slide, Rehearse Timings'],
            ['**Review**', 'Spelling, Comments'],
            ['**View**', 'Normal, Slide Sorter, Notes Page, Reading View, Slide Master, Handout Master, Ruler, Gridlines, Guides, Grayscale, Arrange All'],
          ])),
        sec('Keys while making slides', 'Slide বানানোর সময়ের key',
          keys([
            ['Ctrl + N / O / S', 'New / open / save presentation', 'নতুন presentation / খোলা / save'],
            ['Ctrl + M', 'New **slide**', 'নতুন **slide**'],
            ['Ctrl + Shift + D', 'Duplicate the selected slide', 'Select করা slide-এর আর একটি copy'],
            ['Delete', 'Remove the selected slide', 'Select করা slide বাদ'],
            ['Ctrl + K', 'Hyperlink', 'Hyperlink'],
            ['Ctrl + T', 'Font box', 'Font box'],
            ['Ctrl + L / E / R / J', 'Left / centre / right / justify', 'বাঁয়ে / মাঝে / ডানে / দুই ধার সমান'],
            ['Ctrl + H', 'Replace', 'Replace'],
            ['Ctrl + Enter', 'Next placeholder', 'পরের placeholder'],
            ['Tab', 'Move a bullet one level down', 'Bullet এক ধাপ ভিতরে'],
            ['Ctrl + Q', 'Close PowerPoint', 'PowerPoint বন্ধ'],
          ]),
          T('**Ctrl + N** = new file. **Ctrl + M** = new slide. This pair is a favourite trap.', '**Ctrl + N** = নতুন file। **Ctrl + M** = নতুন slide। এই জোড়াতেই ভুল বেশি হয়।')),
        sec('Start and stop the show', 'Show শুরু আর শেষ',
          keys([
            ['F5', 'From the **first** slide', '**প্রথম** slide থেকে'],
            ['Shift + F5', 'From **this** slide', '**এই** slide থেকে'],
            ['Alt + F5', 'In Presenter View', 'Presenter View-তে'],
            ['Enter, Space, N', 'Next', 'পরেরটি'],
            ['Backspace, P', 'Previous', 'আগেরটি'],
            ['Esc', 'End the show', 'Show শেষ'],
          ])),
      ],
      examples: [
        E(T('You are on slide 9 and want the show to start from slide 1. Which key?', 'তুমি 9 নম্বর slide-এ আছ, show শুরু হবে 1 নম্বর থেকে। কোন key?'), [
          T('F5 always starts at the first slide.', 'F5 সবসময় প্রথম slide থেকে শুরু করে।'),
          T('Shift + F5 would start at slide 9.', 'Shift + F5 দিলে 9 নম্বর থেকে শুরু হত।'),
        ], T('**F5**', 'উত্তর: **F5**')),
        E(T('What does Ctrl + M do in PowerPoint?', 'PowerPoint-এ Ctrl + M চাপলে কী হয়?'), [
          T('N is used for a new presentation.', 'N লাগে নতুন presentation-এর জন্য।'),
          T('So the new slide has its own key: M.', 'তাই নতুন slide-এর আলাদা key: M।'),
        ], T('**It adds a new slide.**', 'উত্তর: **নতুন slide যোগ হয়।**')),
        E(T('You moved the title box by mistake. How do you put it back in place?', 'ভুল করে title-এর ঘর সরে গেছে। আগের জায়গায় কীভাবে আনবে?'), [
          T('Its place comes from the layout.', 'তার জায়গা ঠিক করে layout।'),
          T('Home tab has a button that returns to the layout.', 'Home tab-এ layout-এ ফেরার button আছে।'),
        ], T('**Reset**', 'উত্তর: **Reset**')),
        E(T('Which tab has Slide Size?', 'Slide Size কোন tab-এ?'), [
          T('In Word, Size is on Layout. PowerPoint has no Layout tab.', 'Word-এ Size থাকে Layout-এ। PowerPoint-এ Layout নামে tab নেই।'),
          T('The size is part of the look of all slides.', 'মাপ হল সব slide-এর সাজের অংশ।'),
        ], T('**Design**', 'উত্তর: **Design**')),
      ],
    },
    {
      level: 'intermediate',
      sections: [
        sec('Views', 'View: কোনটা কখন',
          table(['View', ['Use', 'কাজ']], [
            ['**Normal**', ['the main place to make slides: thumbnails at the left, slide, notes', 'slide বানানোর প্রধান জায়গা: বাঁদিকে thumbnail, মাঝে slide, নিচে notes']],
            ['**Outline View**', ['mainly the text of all slides', 'মূলত সব slide-এর লেখা']],
            ['**Slide Sorter**', ['all slides small in a grid; easy to rearrange. Double-click opens one in Normal view.', 'সব slide ছোট করে একসঙ্গে; সাজানো সহজ। দুবার click করলে সেটি Normal view-তে খোলে।']],
            ['**Notes Page**', ['one slide with its speaker notes below', 'একটি slide, নিচে speaker notes']],
            ['**Reading View**', ['the show inside a window', 'window-র ভিতরে show']],
            ['**Presenter View**', ['speaker sees notes and the next slide; the audience sees only the slide', 'বক্তা notes আর পরের slide দেখে; দর্শক শুধু slide দেখে']],
          ]),
          T('**Web Layout** and **Print Layout** are views of **Word**, not of PowerPoint.', '**Web Layout** আর **Print Layout** হল **Word**-এর view, PowerPoint-এর নয়।')),
        sec('Transition and animation', 'Transition আর animation-এর তফাত',
          table(['', 'Transition', 'Animation'], [
            [['**Works on**', '**কীসের উপর**'], ['the change from one slide to the next', 'এক slide থেকে পরের slide-এ যাওয়া'], ['an object inside a slide', 'slide-এর ভিতরের একটি object']],
            [['**Tab**', '**Tab**'], 'Transitions', 'Animations'],
            [['**How many**', '**কটি**'], ['one for a slide', 'একটি slide-এ একটি'], ['many on one slide', 'এক slide-এ অনেক']],
          ]),
          T(`**Four kinds of animation**

- **Entrance**: the object comes in (Fly In, Fade)
- **Emphasis**: it is already there and draws the eye (Spin, Grow/Shrink)
- **Exit**: it goes away
- **Motion Paths**: it moves along a line; **Custom Path** is drawn by you

**When it starts**

- **On Click**: when you click
- **With Previous**: together with the one before
- **After Previous**: when the one before has finished

**Duration** longer = slower. **Delay** = wait before it begins.`,
          `**Animation চার রকম**

- **Entrance**: object ভিতরে আসে (Fly In, Fade)
- **Emphasis**: আগে থেকেই আছে, নজর টানে (Spin, Grow/Shrink)
- **Exit**: চলে যায়
- **Motion Paths**: একটি পথ ধরে চলে; **Custom Path** তুমি নিজে আঁকো

**কখন শুরু হবে**

- **On Click**: click করলে
- **With Previous**: আগেরটির সঙ্গে একসঙ্গে
- **After Previous**: আগেরটি শেষ হলে

**Duration** বেশি = ধীরে চলে। **Delay** = শুরুর আগে অপেক্ষা।`)),
        sec('Working with transitions and animations', 'Transition আর animation-এর কাজ',
          T(`- **Apply To All**: the same transition on every slide. **None**: remove it.
- **Advance Slide > After**: the slide moves on by itself after the time you set.
- **Morph**: moves matching objects smoothly from one slide to the next.
- **Animation Pane**: shows the order of animations and lets you change it. The small numbers on the slide show the same order.
- **Add Animation**: a second effect on the same object. Choosing from the gallery would replace the first.
- **Animation Painter**: copies animation from one object to another.
- **Effect Options**: direction, or bullets one by one (**By Paragraph**).
- **Trigger**: the animation starts when a chosen object is clicked.
- **Preview**: watch without starting the show.`,
          `- **Apply To All**: সব slide-এ একই transition। **None**: transition সরানো।
- **Advance Slide > After**: ঠিক করা সময়ের পরে slide নিজেই এগোয়।
- **Morph**: এক slide-এর জিনিস পরের slide-এ মসৃণভাবে সরে যায়।
- **Animation Pane**: animation-এর ক্রম দেখায়, বদলানোও যায়। Slide-এর উপর ছোট সংখ্যাগুলোও সেই ক্রম।
- **Add Animation**: একই object-এ দ্বিতীয় effect। Gallery থেকে বাছলে আগেরটি বদলে যেত।
- **Animation Painter**: এক object-এর animation অন্যটিতে copy।
- **Effect Options**: কোন দিক থেকে আসবে, বা bullet একটি একটি করে (**By Paragraph**)।
- **Trigger**: ঠিক করা একটি object-এ click করলে animation শুরু।
- **Preview**: show না চালিয়েই দেখা।`)),
        sec('Theme, layout, master', 'Theme, layout আর master',
          table([['Thing', 'জিনিস'], ['What it decides', 'কী ঠিক করে']], [
            ['**Theme**', ['colours, fonts and effects of the whole file', 'গোটা file-এর রং, font আর effect']],
            ['**Variants**', ['other colour styles of the same theme', 'একই theme-এর অন্য রং']],
            ['**Layout**', ['where title and content sit on one slide', 'একটি slide-এ title আর content কোথায় বসবে']],
            ['**Slide Master**', ['the look of all slides. Put a logo here once and it is on every slide.', 'সব slide-এর চেহারা। এখানে একবার logo দিলে সব slide-এ আসে।']],
            ['**Handout Master**', ['only the printed handout', 'শুধু ছাপা handout']],
            ['**Notes Master**', ['only the notes pages', 'শুধু notes page']],
          ]),
          T(`In Slide Master view the **big top thumbnail** is the master; the smaller ones below are its layouts. A change in the master goes to the layouts, but a change in one layout does **not** go back to the master. **Close Master View** takes you out.

Two different themes in one file need **two slide masters**.`,
          `Slide Master view-তে **উপরের বড় thumbnail**টি master; নিচের ছোটগুলো তার layout। Master-এ বদলালে layout-এও বদলায়, কিন্তু একটি layout-এ বদলালে master বদলায় **না**। বেরোতে **Close Master View**।

এক file-এ দুটি আলাদা theme চাইলে **দুটি slide master** লাগে।`)),
        sec('Keys during the show', 'Show চলার সময়ের key',
          keys([
            ['Number + Enter', 'Go to that slide', 'সেই নম্বরের slide'],
            ['Home / End', 'First / last slide', 'প্রথম / শেষ slide'],
            ['B or full stop', 'Black screen', 'কালো পর্দা'],
            ['W or comma', 'White screen', 'সাদা পর্দা'],
            ['Ctrl + P', 'Pen', 'Pen'],
            ['Ctrl + L', 'Laser pointer', 'Laser pointer'],
            ['Ctrl + E', 'Eraser', 'Eraser'],
            ['Ctrl + A', 'Arrow pointer', 'Arrow pointer'],
            ['E', 'Erase all drawings on the slide', 'Slide-এর সব আঁকা মোছা'],
            ['Ctrl + M', 'Hide or show the drawings', 'আঁকা লুকোনো বা দেখানো'],
            ['H', 'Go to the next hidden slide', 'পরের লুকোনো slide দেখানো'],
            ['Ctrl + S', 'All Slides box', 'সব slide-এর তালিকা'],
            ['F1', 'List of these keys', 'এই key-গুলোর তালিকা'],
          ]),
          T(`Some keys have **two** jobs:

- **Ctrl + P**: print while editing, pen during the show
- **Ctrl + M**: new slide while editing, hide ink during the show
- **Ctrl + S**: save while editing, All Slides during the show`,
          `কিছু key-র কাজ **দুটি**:

- **Ctrl + P**: edit করার সময় print, show-তে pen
- **Ctrl + M**: edit করার সময় নতুন slide, show-তে আঁকা লুকোনো
- **Ctrl + S**: edit করার সময় save, show-তে সব slide-এর তালিকা`)),
        sec('File types', 'File-এর ধরন',
          table(['Extension', ['What it is', 'কী']], [
            ['**.pptx**', ['normal presentation; opens for editing', 'সাধারণ presentation; edit করার জন্য খোলে']],
            ['**.ppsx**', ['opens straight as a slide show', 'সোজা slide show হয়ে খোলে']],
            ['**.potx**', ['template: the same design for new files', 'template: নতুন file একই সাজে শুরু']],
            ['**.pptm**', ['with macros', 'macro সহ']],
            ['**.ppt**', ['PowerPoint 97-2003', 'PowerPoint 97-2003']],
            ['**.pdf**', ['looks the same everywhere, not easily changed', 'সব জায়গায় একই দেখায়, সহজে বদলানো যায় না']],
            ['**.mp4**', ['the show as a video', 'show-টি video হিসেবে']],
            ['**.rtf**', ['only the text outline', 'শুধু লেখার outline']],
          ])),
      ],
      examples: [
        E(T('The words of slide 4 must appear one bullet at a time. Transition or animation?', '4 নম্বর slide-এর লেখা একটি একটি bullet করে আসবে। Transition না animation?'), [
          T('It happens inside one slide.', 'ব্যাপারটা একটি slide-এর ভিতরে।'),
          T('Inside a slide means animation; choose By Paragraph in Effect Options.', 'Slide-এর ভিতরে মানে animation; Effect Options-এ By Paragraph।'),
        ], T('**Animation (By Paragraph)**', 'উত্তর: **Animation (By Paragraph)**')),
        E(T('You want your office logo on all 40 slides. What is the best way?', '৪০টি slide-এই অফিসের logo চাই। সবচেয়ে ভালো উপায়?'), [
          T('Pasting 40 times is slow, and a new slide would miss it.', '৪০ বার paste করলে সময় যাবে, নতুন slide-এ আবার থাকবে না।'),
          T('Put it where all slides take their look from.', 'যেখান থেকে সব slide চেহারা নেয়, সেখানে বসাও।'),
        ], T('**Slide Master**', 'উত্তর: **Slide Master**')),
        E(T('Picture 2 must come by itself as soon as picture 1 has finished. Which Start option?', 'প্রথম ছবি শেষ হলেই দ্বিতীয় ছবি নিজে আসবে। Start-এ কী দেবে?'), [
          T('"By itself" rules out On Click.', '"নিজে আসবে" মানে On Click নয়।'),
          T('"Has finished" means after, not together.', '"শেষ হলে" মানে পরে, একসঙ্গে নয়।'),
        ], T('**After Previous**', 'উত্তর: **After Previous**')),
        E(T('You double-click a file and the slide show starts at once. What is its extension?', 'File-এ দুবার click করতেই slide show শুরু হয়ে গেল। Extension কী?'), [
          T('.pptx opens for editing.', '.pptx খোলে edit করার জন্য।'),
          T('In .ppsx the "s" reminds you of show.', '.ppsx-এর "s" দেখে show মনে রাখো।'),
        ], T('**.ppsx**', 'উত্তর: **.ppsx**')),
        E(T('During the show you press W. What happens?', 'Show চলার সময় W চাপলে কী হয়?'), [
          T('B is for black.', 'B মানে black, কালো।'),
          T('W is for white.', 'W মানে white, সাদা।'),
        ], T('**The screen turns white.**', 'উত্তর: **পর্দা সাদা হয়।**')),
      ],
    },
    {
      level: 'advanced',
      sections: [
        sec('Setting up a show', 'Show সাজানো',
          T(`- **Hide Slide**: the slide stays in the file but is skipped in the show.
- **Custom Slide Show**: show only chosen slides, without a second file.
- **From 3 To 8** in Set Up Slide Show: play only that range.
- **Rehearse Timings**: records how long you spend on each slide while you practise.
- **Manually**: in Set Up Slide Show, saved timings are not used.
- **Browsed at a kiosk**: full screen, repeats until Esc; for a stand with no speaker.
- **Browsed by an individual**: in a window.
- **Show without animation**: animations stay in the file but do not play.
- **Sections**: divide a long presentation into named groups.`,
          `- **Hide Slide**: slide file-এ থাকে, show-তে বাদ যায়।
- **Custom Slide Show**: আলাদা file না বানিয়ে বাছা কয়েকটি slide দেখানো।
- Set Up Slide Show-এ **From 3 To 8**: শুধু সেই slide-গুলো চলে।
- **Rehearse Timings**: অভ্যাস করার সময় কোন slide-এ কতক্ষণ লাগল তা জমিয়ে রাখে।
- **Manually**: Set Up Slide Show-এ এটি দিলে জমানো সময় কাজে লাগে না।
- **Browsed at a kiosk**: গোটা পর্দায়, Esc না চাপা পর্যন্ত ঘুরে ঘুরে চলে; যেখানে বক্তা নেই।
- **Browsed by an individual**: একটি window-তে।
- **Show without animation**: animation file-এ থাকে, কিন্তু চলে না।
- **Section**: বড় presentation-কে নাম দেওয়া ভাগে ভাগ করা।`)),
        sec('Shapes and pictures', 'Shape আর ছবি',
          T(`- **Shift** while drawing: perfect circle or square. **Ctrl + drag**: makes a copy.
- **Ctrl + G** group, **Ctrl + Shift + G** ungroup.
- **Bring to Front / Send to Back**: top or bottom of all. **Bring Forward / Send Backward**: one layer only.
- **Align Middle**: middles on one horizontal line. **Distribute Horizontally**: equal gaps side by side.
- **Crop** cuts the edges. **Remove Background** removes what is behind. **Set Transparent Color** makes one colour clear. **Reset Picture** undoes the formatting.
- **Alt Text**: a description for people who use a screen reader.
- **Eyedropper**: takes a colour from anything on the slide.
- **Selection Pane** (Alt + F10): list of all objects; the eye hides one.`,
          `- আঁকার সময় **Shift** ধরলে নিখুঁত বৃত্ত বা বর্গ। **Ctrl ধরে টানলে** copy হয়।
- **Ctrl + G** group, **Ctrl + Shift + G** group ভাঙা।
- **Bring to Front / Send to Back**: সবার উপরে বা সবার নিচে। **Bring Forward / Send Backward**: শুধু এক স্তর।
- **Align Middle**: সবার মাঝখান এক আড়াআড়ি রেখায়। **Distribute Horizontally**: পাশাপাশি সমান ফাঁক।
- **Crop** ধার কাটে। **Remove Background** পিছনের অংশ সরায়। **Set Transparent Color** একটি রং স্বচ্ছ করে। **Reset Picture** সাজ বাদ দিয়ে আগের ছবি ফেরায়।
- **Alt Text**: যারা screen reader ব্যবহার করে তাদের জন্য ছবির বর্ণনা।
- **Eyedropper**: slide-এর যে কোনো জায়গা থেকে রং তোলে।
- **Selection Pane** (Alt + F10): সব object-এর তালিকা; চোখের চিহ্নে click করলে লুকোয়।`),
          table(['Merge Shapes', ['What is left', 'কী থাকে']], [
            ['**Union**', ['one shape covering both', 'দুটি মিলে একটি']],
            ['**Combine**', ['both, with a hole where they overlap', 'দুটিই, শুধু যেখানে মিলেছে সেখানে ফাঁকা']],
            ['**Fragment**', ['every piece separate', 'প্রতিটি টুকরো আলাদা']],
            ['**Intersect**', ['only the overlapping part', 'শুধু যেখানে মিলেছে সেই অংশ']],
            ['**Subtract**', ['the first selected shape minus the second', 'প্রথমে বাছা shape থেকে দ্বিতীয়টি বাদ']],
          ])),
        sec('Links and other files', 'Link আর অন্য file',
          T(`- **OLE** = **Object Linking and Embedding**.
- **Linked** object: changes when the original Excel file changes.
- **Embedded** object: a copy inside the presentation; the file becomes bigger.
- Hyperlink > **Place in This Document**: jump to another slide.
- **Action Buttons**: at the end of the Shapes list. An action starts by **Mouse Click** or **Mouse Over**.
- **Slides from Outline** (under New Slide): makes slides from a Word file with heading styles.
- **Use Destination Theme**: a pasted slide takes the look of this presentation. **Keep Source Formatting**: it keeps its own look.
- **Photo Album**: one presentation from many photos.
- Audio > **Play Across Slides**: music goes on after the slide changes. **Trim Video**: cuts the start or end.`,
          `- **OLE** = **Object Linking and Embedding**।
- **Linked** object: আসল Excel file বদলালে এটিও বদলায়।
- **Embedded** object: presentation-এর ভিতরে একটি copy; file বড় হয়ে যায়।
- Hyperlink > **Place in This Document**: একই file-এর অন্য slide-এ লাফ।
- **Action Button**: Shapes তালিকার শেষে। কাজ শুরু হয় **Mouse Click** বা **Mouse Over**-এ।
- **Slides from Outline** (New Slide-এর নিচে): heading style দেওয়া Word file থেকে slide বানায়।
- **Use Destination Theme**: paste করা slide এই presentation-এর সাজ নেয়। **Keep Source Formatting**: নিজের সাজ রাখে।
- **Photo Album**: অনেক ছবি থেকে একবারে একটি presentation।
- Audio > **Play Across Slides**: slide বদলালেও গান চলতে থাকে। **Trim Video**: শুরু বা শেষ কেটে বাদ।`)),
        sec('Printing and sharing', 'ছাপা আর পাঠানো',
          T(`- **Handouts**: up to **9** slides on a page. The **3 Slides** layout has lines for writing notes.
- **Notes Pages**: slide with speaker notes. **Outline**: only titles and text.
- **Grayscale** (View): see how it will look on a black and white printer.
- Header & Footer: **Don't show on title slide**; date **Update automatically**.
- **Compress Media**: makes a file with videos smaller.
- **Embed fonts in the file**: a special font will show on another computer.
- **Inspect Document**: finds hidden notes and personal details before you send the file.
- Password: **File > Info > Protect Presentation**.`,
          `- **Handouts**: এক page-এ সর্বোচ্চ **9**টি slide। **3 Slides** দিলে পাশে নোট লেখার দাগ থাকে।
- **Notes Pages**: speaker notes সহ slide। **Outline**: শুধু title আর লেখা।
- **Grayscale** (View): সাদা-কালো printer-এ কেমন ছাপবে দেখা।
- Header & Footer: **Don't show on title slide**; তারিখে **Update automatically**।
- **Compress Media**: video থাকা file ছোট করে।
- **Embed fonts in the file**: অন্য কম্পিউটারেও বিশেষ font ঠিক দেখায়।
- **Inspect Document**: পাঠানোর আগে লুকোনো notes আর ব্যক্তিগত তথ্য খুঁজে দেয়।
- Password: **File > Info > Protect Presentation**।`)),
        sec('Less common keys', 'কম চেনা key',
          keys([
            ['Ctrl + Up / Down Arrow', 'Move the selected slide up / down', 'Select করা slide উপরে / নিচে'],
            ['Ctrl + Shift + Up / Down Arrow', 'Move it to the beginning / end', 'একদম শুরুতে / শেষে'],
            ['Shift + F9 / Alt + F9', 'Gridlines / Guides', 'Gridline / Guide'],
            ['Alt + Right Arrow', 'Turn a shape 15° clockwise', 'Shape ঘড়ির কাঁটার দিকে 15° ঘোরানো'],
            ['Ctrl + Shift + C / V', 'Copy / paste the formatting', 'সাজ copy / paste'],
            ['Ctrl + Spacebar', 'Remove character formatting', 'অক্ষরের সাজ মোছা'],
            ['Ctrl + Shift + >', 'Bigger font', 'Font বড়'],
            ['Shift + F3', 'Change case', 'ছোট-বড় হাতের বদল'],
            ['Ctrl + Tab', 'Tab space inside a table cell', 'Table-এর cell-এর ভিতরে tab-এর ফাঁক'],
            ['Ctrl + Shift + Tab', 'Switch thumbnails and outline', 'Thumbnail আর outline বদলাবদলি'],
            ['Alt + K', 'Open the Transitions tab', 'Transitions tab খোলা'],
            ['Ctrl + F1', 'Hide or show the ribbon', 'Ribbon লুকোনো বা দেখানো'],
          ])),
      ],
      examples: [
        E(T('The sales chart on your slide must change when the Excel file changes. Link or embed?', 'Excel file বদলালে slide-এর chart-ও বদলাবে। Link না embed?'), [
          T('Embedding keeps a separate copy, so it will not follow.', 'Embed করলে আলাদা copy থাকে, তাই আসলটির সঙ্গে বদলাবে না।'),
          T('A link keeps the connection with the file.', 'Link করলে file-এর সঙ্গে যোগ থাকে।'),
        ], T('**Linked object**', 'উত্তর: **Linked object**')),
        E(T('Two circles overlap and you want only the common part. Which Merge Shapes option?', 'দুটি বৃত্ত একে অন্যের উপর পড়েছে, শুধু মাঝের অংশ চাই। Merge Shapes-এর কোনটি?'), [
          T('Union joins both, Combine leaves a hole there.', 'Union দুটিই জোড়ে, Combine সেখানে ফাঁকা রাখে।'),
          T('The common part is the intersection.', 'দুটির সাধারণ অংশই intersection।'),
        ], T('**Intersect**', 'উত্তর: **Intersect**')),
        E(T('A presentation must run all day at a fair without a speaker. Which show type?', 'মেলার stall-এ সারাদিন নিজে নিজে presentation চলবে, বক্তা নেই। কোন show type?'), [
          T('It has to repeat by itself.', 'নিজে থেকে বারবার চলা চাই।'),
          T('A kiosk is a stand with no operator. Give each slide a time as well.', 'Kiosk মানে লোক ছাড়া চলা জায়গা। প্রতিটি slide-এ সময়ও দিতে হবে।'),
        ], T('**Browsed at a kiosk**', 'উত্তর: **Browsed at a kiosk**')),
        E(T('You select a square first and then a circle covering its corner. What does Subtract leave?', 'আগে একটি square, তারপর তার কোণ ঢাকা একটি circle select করলে। Subtract দিলে কী থাকবে?'), [
          T('The first selected shape is kept.', 'প্রথমে বাছা shape-টি থাকে।'),
          T('The part under the second is cut away.', 'দ্বিতীয়টির নিচের অংশ কেটে যায়।'),
        ], T('**The square with that corner cut out**', 'উত্তর: **কোণ কাটা square**')),
      ],
    },
  ],
  strategy: {
    heading: T('How to answer', 'কীভাবে উত্তর করবে'),
    sections: [
      sec('1. Editing or show?', '১. Edit না show?', T('First see which time the question speaks of. The same key can do two jobs.', 'প্রশ্নটি কোন সময়ের কথা বলছে আগে দেখো। একই key-র দুটি কাজ থাকতে পারে।')),
      sec('2. Slide or object?', '২. Slide না object?', T('Between slides: transition. Inside a slide: animation.', 'দুই slide-এর মাঝে: transition। Slide-এর ভিতরে: animation।')),
      sec('3. One slide or all?', '৩. একটি slide না সব?', T('One slide: layout. All slides: slide master or theme.', 'একটি slide: layout। সব slide: slide master বা theme।')),
      sec('4. Do not mix with Word', '৪. Word-এর সঙ্গে গুলিয়ে ফেলো না', T('Mail Merge, Print Layout, Web Layout and Track Changes belong to Word.', 'Mail Merge, Print Layout, Web Layout, Track Changes হল Word-এর জিনিস।')),
    ],
  },
  practice: E(
    T('You are on slide 6. Add a new slide after it, then start the show from that new slide. Which keys, and what is its number?', 'তুমি 6 নম্বর slide-এ আছ। তার পরে একটি নতুন slide যোগ করবে, তারপর সেই নতুন slide থেকেই show শুরু করবে। কোন কোন key, আর slide-টির নম্বর কত?'),
    [
      T('New slide: Ctrl + M. It comes after slide 6, so it is number 7.', 'নতুন slide: Ctrl + M। সেটি 6-এর পরে বসে, তাই নম্বর 7।'),
      T('F5 would start from slide 1.', 'F5 দিলে 1 নম্বর থেকে শুরু হত।'),
      T('From this slide: Shift + F5.', 'এই slide থেকে: Shift + F5।'),
    ],
    T('**Ctrl + M, then Shift + F5; slide 7**', 'উত্তর: **Ctrl + M, তারপর Shift + F5; 7 নম্বর slide**'),
  ),
  rules: [
    rule('N new file, M new slide', 'N নতুন file, M নতুন slide', 'Ctrl + N and Ctrl + M.', 'Ctrl + N আর Ctrl + M।'),
    rule('F5 and Shift + F5', 'F5 আর Shift + F5', 'F5 from the first slide, Shift + F5 from this slide.', 'F5 প্রথম slide থেকে, Shift + F5 এই slide থেকে।'),
    rule('Transition and animation', 'Transition আর animation', 'Between slides and inside a slide.', 'একটি দুই slide-এর মাঝে, অন্যটি slide-এর ভিতরে।'),
    rule('Master for all', 'সবার জন্য master', 'A change in the slide master reaches every slide that uses it.', 'Slide master-এ বদলালে সেই master-এর সব slide বদলায়।'),
    rule('.pptx, .ppsx, .potx', '.pptx, .ppsx, .potx: কোনটা কী', 'Edit, show, template.', 'Edit করা, show, template।'),
    rule('B black, W white', 'B কালো, W সাদা', 'Only during the show.', 'শুধু show চলার সময়।'),
  ],
  tips: [
    T('.pbt is not a PowerPoint extension. Learn the real ones and the odd one stands out.', '.pbt PowerPoint-এর extension নয়। আসলগুলো জানলে বেমানানটি নিজেই চোখে পড়ে।'),
    T('Theme is colours, fonts and effects. It is not the place of the boxes; that is layout.', 'Theme মানে রং, font আর effect। ঘর কোথায় বসবে সেটা theme নয়, layout।'),
    T('A hidden slide is not deleted.', 'Hide করা slide মোছা হয় না।'),
    T('E clears the ink during the show; Ctrl + M only hides it.', 'Show-তে E চাপলে আঁকা মুছে যায়; Ctrl + M শুধু লুকোয়।'),
    T('Make a small show of 5 slides yourself and press each key once.', 'নিজে 5টি slide বানিয়ে show চালাও, প্রতিটি key একবার চেপে দেখো।'),
  ],
};
