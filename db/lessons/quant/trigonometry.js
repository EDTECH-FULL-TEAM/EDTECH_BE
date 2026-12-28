'use strict';

// Chapter lesson: Trigonometry. Format: see ../validate.js.
const r = String.raw;
const t = (en, bn) => ({ en, bn });
const ex = (q, g, f, m, w, steps, a) => ({
  question: t(q[0], q[1]), given: t(g[0], g[1]), find: t(f[0], f[1]), method: t(m[0], m[1]), why: t(w[0], w[1]),
  steps: steps.map((s) => t(s[0], s[1])), answer: t(a[0], a[1]),
});
const plain = (q, steps, a) => ({ question: t(q[0], q[1]), steps: steps.map((s) => t(s[0], s[1])), answer: t(a[0], a[1]) });
const sec = (hEn, hBn, en, bn) => ({ heading: t(hEn, hBn), body: t(en, bn) });

module.exports = {
  subject: 'quant',
  topic: 'trigonometry',
  title: t('Trigonometry', 'ত্রিকোণমিতি'),
  emoji: '📐',
  intro: t(
    'Trigonometry links the angles of a triangle with the lengths of its sides. With it you can find the height of a tree or a tower without climbing it.',
    'ত্রিকোণমিতি ত্রিভুজের কোণ আর বাহুর দৈর্ঘ্যের সম্পর্ক শেখায়। এটা দিয়ে গাছ বা টাওয়ারে না উঠেই তার উচ্চতা বের করা যায়।',
  ),
  levels: [
    // ─────────────────────────── BASIC ───────────────────────────
    {
      level: 'basic',
      sections: [
        sec('The right-angled triangle', 'সমকোণী ত্রিভুজ',
          r`A **right-angled triangle** has one angle of $90^\circ$ (a square corner). Pick one of the other two angles and call it $\theta$ (read "theta"; it is just a name for an angle).

- **Hypotenuse**: the longest side, facing the $90^\circ$ corner.
- **Perpendicular** (opposite side): the side facing $\theta$.
- **Base** (adjacent side): the side touching $\theta$ that is not the hypotenuse.

~~~
        /|
   hyp / |  perpendicular
      /  |
     /θ__|
      base
~~~

**Pythagoras rule:** $\text{hyp}^2 = \text{perp}^2 + \text{base}^2$. So with sides $3$ and $4$, the hypotenuse is $5$ because $9 + 16 = 25$.`,
          r`**সমকোণী ত্রিভুজে** একটা কোণ $90^\circ$ (খাতার কোণার মতো)। বাকি দুটো কোণের একটা বেছে নাও, তার নাম দাও $\theta$ (পড়ো "থিটা"; এটা শুধু কোণের একটা নাম)।

- **অতিভুজ** (hypotenuse): সবচেয়ে লম্বা বাহু, $90^\circ$ কোণের উল্টোদিকে থাকে।
- **লম্ব** (perpendicular): $\theta$ কোণের উল্টোদিকের বাহু।
- **ভূমি** (base): $\theta$ কোণের গায়ে লাগা বাহু, যেটা অতিভুজ নয়।

~~~
        /|
 অতিভুজ / |  লম্ব
      /  |
     /θ__|
      ভূমি
~~~

**পিথাগোরাসের নিয়ম:** অতিভুজ² = লম্ব² + ভূমি²। যেমন দুই বাহু $3$ আর $4$ হলে অতিভুজ $5$, কারণ $9 + 16 = 25$।`),
        sec('The six ratios', 'ছয়টি অনুপাত',
          r`A **ratio** is one side divided by another.

| Ratio | Means | Its upside-down partner |
|---|---|---|
| $\sin\theta$ | perpendicular / hypotenuse | $\csc\theta = \text{hyp}/\text{perp}$ |
| $\cos\theta$ | base / hypotenuse | $\sec\theta = \text{hyp}/\text{base}$ |
| $\tan\theta$ | perpendicular / base | $\cot\theta = \text{base}/\text{perp}$ |

($\csc$ is also written cosec.) Memory line: **S**ome **P**eople **H**ave, **C**urly **B**rown **H**air, **T**urned **P**ermanently **B**lack: Sin = P/H, Cos = B/H, Tan = P/B.

Also $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$ and $\cot\theta = \dfrac{\cos\theta}{\sin\theta}$.`,
          r`**অনুপাত** মানে একটা বাহুকে আরেকটা বাহু দিয়ে ভাগ।

| অনুপাত | মানে | উল্টো জোড়া |
|---|---|---|
| $\sin\theta$ | লম্ব / অতিভুজ | $\csc\theta$ = অতিভুজ / লম্ব |
| $\cos\theta$ | ভূমি / অতিভুজ | $\sec\theta$ = অতিভুজ / ভূমি |
| $\tan\theta$ | লম্ব / ভূমি | $\cot\theta$ = ভূমি / লম্ব |

($\csc$-কে cosec-ও লেখা হয়।) মনে রাখার ছড়া: **সাগরে লবণ অনেক** (sin = লম্ব/অতিভুজ), **কবরে ভূত অনেক** (cos = ভূমি/অতিভুজ), **ট্যারা লম্বা ভূত** (tan = লম্ব/ভূমি)।

আরও মনে রাখো: $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$ এবং $\cot\theta = \dfrac{\cos\theta}{\sin\theta}$।`),
        sec('The standard angle table', 'বিশেষ কোণের ছক',
          r`Five angles come again and again.

| $\theta$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ |
|---|---|---|---|---|---|
| $\sin$ | $0$ | $\frac{1}{2}$ | $\frac{1}{\sqrt2}$ | $\frac{\sqrt3}{2}$ | $1$ |
| $\cos$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{1}{\sqrt2}$ | $\frac{1}{2}$ | $0$ |
| $\tan$ | $0$ | $\frac{1}{\sqrt3}$ | $1$ | $\sqrt3$ | not defined |

**Trick for sin:** write $0,1,2,3,4$, divide each by $4$, take the square root. That gives the sin row. The cos row is the same row read backwards. $\tan = \sin \div \cos$.`,
          r`পাঁচটা কোণ বারবার আসে।

| $\theta$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ |
|---|---|---|---|---|---|
| $\sin$ | $0$ | $\frac{1}{2}$ | $\frac{1}{\sqrt2}$ | $\frac{\sqrt3}{2}$ | $1$ |
| $\cos$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{1}{\sqrt2}$ | $\frac{1}{2}$ | $0$ |
| $\tan$ | $0$ | $\frac{1}{\sqrt3}$ | $1$ | $\sqrt3$ | সংজ্ঞাহীন |

**sin মনে রাখার কৌশল:** $0,1,2,3,4$ লেখো, প্রত্যেকটাকে $4$ দিয়ে ভাগ করো, তারপর বর্গমূল নাও। পেয়ে গেলে sin-এর সারি। cos-এর সারি হল এটাই উল্টো দিক থেকে পড়া। আর $\tan = \sin \div \cos$।`),
        sec('Degree and radian', 'ডিগ্রি ও রেডিয়ান',
          r`Angles have two units, like length has metre and feet. **Degree**: a full turn is $360^\circ$. **Radian**: a full turn is $2\pi$ radians.

So $180^\circ = \pi$ radians. Here $\pi \approx \frac{22}{7}$.

- Degree to radian: multiply by $\dfrac{\pi}{180}$.
- Radian to degree: multiply by $\dfrac{180}{\pi}$.`,
          r`দৈর্ঘ্যের যেমন মিটার আর ফুট আছে, কোণেরও দুটো একক আছে। **ডিগ্রি**: এক পুরো পাক $360^\circ$। **রেডিয়ান**: এক পুরো পাক $2\pi$ রেডিয়ান।

তাই $180^\circ = \pi$ রেডিয়ান। এখানে $\pi \approx \frac{22}{7}$।

- ডিগ্রি থেকে রেডিয়ান: $\dfrac{\pi}{180}$ দিয়ে গুণ করো।
- রেডিয়ান থেকে ডিগ্রি: $\dfrac{180}{\pi}$ দিয়ে গুণ করো।`),
      ],
      examples: [
        ex(['In a right triangle the perpendicular is $3$, the base is $4$ and the hypotenuse is $5$. Find $\\sin\\theta$, $\\cos\\theta$, $\\tan\\theta$.', 'একটা সমকোণী ত্রিভুজে লম্ব $3$, ভূমি $4$, অতিভুজ $5$। $\\sin\\theta$, $\\cos\\theta$, $\\tan\\theta$ কত?'],
          ['Perpendicular 3, base 4, hypotenuse 5.', 'লম্ব 3, ভূমি 4, অতিভুজ 5।'], ['sin, cos and tan.', 'sin, cos আর tan।'],
          ['Put the sides into the definitions.', 'সংজ্ঞায় বাহুর মান বসাও।'], ['Each ratio is just one side divided by another.', 'প্রতিটা অনুপাত শুধু একটা বাহু ভাগ আরেকটা বাহু।'],
          [[r`$\sin\theta = \frac{3}{5}$ (perp/hyp).`, r`$\sin\theta = \frac{3}{5}$ (লম্ব/অতিভুজ)।`], [r`$\cos\theta = \frac{4}{5}$ and $\tan\theta = \frac{3}{4}$.`, r`$\cos\theta = \frac{4}{5}$ এবং $\tan\theta = \frac{3}{4}$।`]],
          [r`$\frac35, \frac45, \frac34$`, r`যথাক্রমে $\frac35, \frac45, \frac34$`]),
        ex(['The perpendicular is $5$ and the base is $12$. Find $\\csc\\theta$.', 'লম্ব $5$ আর ভূমি $12$। $\\csc\\theta$ কত?'],
          ['Perpendicular 5, base 12.', 'লম্ব 5, ভূমি 12।'], ['cosec θ.', 'cosec θ-র মান।'],
          ['Find the hypotenuse first, then flip sin.', 'আগে অতিভুজ বের করো, তারপর sin উল্টে দাও।'], ['cosec needs the hypotenuse, which is missing.', 'cosec-এ অতিভুজ লাগে, যেটা দেওয়া নেই।'],
          [[r`Hyp $= \sqrt{5^2 + 12^2} = \sqrt{169} = 13$.`, r`অতিভুজ $= \sqrt{5^2 + 12^2} = \sqrt{169} = 13$।`], [r`$\csc\theta = \frac{13}{5}$.`, r`তাই $\csc\theta = \frac{13}{5}$ (অতিভুজ/লম্ব)।`]],
          [r`$\frac{13}{5}$`, r`উত্তর $\frac{13}{5}$`]),
        ex(['If $\\sin\\theta = \\frac35$, find $\\tan\\theta$.', '$\\sin\\theta = \\frac35$ হলে $\\tan\\theta$ কত?'],
          ['sin θ = 3/5.', 'দেওয়া আছে sin θ = 3/5।'], ['tan θ.', 'tan θ-র মান।'],
          ['Draw a triangle with perpendicular 3 and hypotenuse 5.', 'লম্ব 3 আর অতিভুজ 5 ধরে একটা ত্রিভুজ ভাবো।'], ['Once all three sides are known, every ratio is known.', 'তিনটে বাহু জানা থাকলে সব অনুপাত জানা যায়।'],
          [[r`Base $= \sqrt{25 - 9} = 4$.`, r`ভূমি $= \sqrt{25 - 9} = 4$।`], [r`$\tan\theta = \frac{3}{4}$.`, r`$\tan\theta = \frac{3}{4}$ (লম্ব/ভূমি)।`]],
          [r`$\frac34$`, r`উত্তর $\frac34$`]),
        ex(['Find $\\sin 30^\\circ + \\cos 60^\\circ$.', '$\\sin 30^\\circ + \\cos 60^\\circ$-এর মান কত?'],
          ['Two standard angles.', 'দুটো বিশেষ কোণ।'], ['Their sum.', 'যোগফল।'],
          ['Read the values from the table and add.', 'ছক থেকে মান নিয়ে যোগ করো।'], ['Standard angles have fixed values.', 'বিশেষ কোণের মান সবসময় একই।'],
          [[r`$\sin 30^\circ = \frac12$ and $\cos 60^\circ = \frac12$.`, r`$\sin 30^\circ = \frac12$ এবং $\cos 60^\circ = \frac12$।`], [r`Sum $= \frac12 + \frac12 = 1$.`, r`যোগফল $= \frac12 + \frac12 = 1$।`]],
          ['1', 'উত্তর 1']),
        ex(['Find $2\\tan 45^\\circ + \\cos 0^\\circ - \\sin 90^\\circ$.', '$2\\tan 45^\\circ + \\cos 0^\\circ - \\sin 90^\\circ$ কত?'],
          ['Angles 45°, 0° and 90°.', 'কোণ 45°, 0° আর 90°।'], ['Value of the expression.', 'রাশিটির মান।'],
          ['Replace each ratio by its number.', 'প্রতিটা অনুপাতের জায়গায় তার মান বসাও।'], ['After replacing, only simple arithmetic is left.', 'মান বসালে শুধু সহজ যোগ-বিয়োগ বাকি থাকে।'],
          [[r`$\tan 45^\circ = 1$, $\cos 0^\circ = 1$, $\sin 90^\circ = 1$.`, r`$\tan 45^\circ = 1$, $\cos 0^\circ = 1$, $\sin 90^\circ = 1$ বসাও।`], [r`$2 \times 1 + 1 - 1 = 2$.`, r`হিসাব: $2 \times 1 + 1 - 1 = 2$।`]],
          ['2', 'উত্তর 2']),
        ex(['Change $60^\\circ$ into radians.', '$60^\\circ$-কে রেডিয়ানে বদলাও।'],
          ['An angle of 60 degrees.', '60 ডিগ্রির একটা কোণ।'], ['Its radian value.', 'রেডিয়ানে তার মান।'],
          ['Multiply by π/180.', 'π/180 দিয়ে গুণ করো।'], ['180 degrees equals π radians.', '180 ডিগ্রি মানে π রেডিয়ান।'],
          [[r`$60 \times \frac{\pi}{180}$.`, r`লেখো $60 \times \frac{\pi}{180}$।`], [r`$= \frac{\pi}{3}$.`, r`কাটাকাটি করে পাই $\frac{\pi}{3}$।`]],
          [r`$\frac{\pi}{3}$ radians`, r`$\frac{\pi}{3}$ রেডিয়ান`]),
        ex(['Change $\\frac{3\\pi}{4}$ radians into degrees.', '$\\frac{3\\pi}{4}$ রেডিয়ানকে ডিগ্রিতে বদলাও।'],
          ['Angle 3π/4 radians.', 'কোণ 3π/4 রেডিয়ান।'], ['Degrees.', 'ডিগ্রিতে মান।'],
          ['Put 180° in place of π.', 'π-এর জায়গায় 180° বসাও।'], ['π radians and 180 degrees are the same turn.', 'π রেডিয়ান আর 180 ডিগ্রি একই ঘোরা।'],
          [[r`$\frac{3 \times 180^\circ}{4}$.`, r`লেখো $\frac{3 \times 180^\circ}{4}$।`], [r`$= 3 \times 45^\circ = 135^\circ$.`, r`হিসাব: $3 \times 45^\circ = 135^\circ$।`]],
          [r`$135^\circ$`, r`উত্তর $135^\circ$`]),
        ex(['If $\\cos\\theta = \\frac{5}{13}$, find $\\sin\\theta$ ($\\theta$ is acute).', '$\\cos\\theta = \\frac{5}{13}$ হলে $\\sin\\theta$ কত? ($\\theta$ সূক্ষ্মকোণ)'],
          ['cos θ = 5/13, θ below 90°.', 'cos θ = 5/13, θ 90°-এর কম।'], ['sin θ.', 'sin θ-র মান।'],
          ['Use base 5, hypotenuse 13.', 'ভূমি 5, অতিভুজ 13 ধরো।'], ['Pythagoras gives the missing side.', 'পিথাগোরাস দিয়ে বাকি বাহু পাওয়া যায়।'],
          [[r`Perp $= \sqrt{169 - 25} = 12$.`, r`লম্ব $= \sqrt{169 - 25} = 12$।`], [r`$\sin\theta = \frac{12}{13}$.`, r`$\sin\theta = \frac{12}{13}$ (লম্ব/অতিভুজ)।`]],
          [r`$\frac{12}{13}$`, r`উত্তর $\frac{12}{13}$`]),
        ex(['Find $\\dfrac{\\sin 35^\\circ}{\\cos 55^\\circ}$.', '$\\dfrac{\\sin 35^\\circ}{\\cos 55^\\circ}$-এর মান কত?'],
          ['Angles 35° and 55°.', 'কোণ 35° আর 55°।'], ['Value of the fraction.', 'ভগ্নাংশটির মান।'],
          ['Notice 35 + 55 = 90.', 'লক্ষ করো 35 + 55 = 90।'], ['For angles adding to 90°, sin of one equals cos of the other.', 'দুই কোণের যোগ 90° হলে একটার sin আরেকটার cos-এর সমান।'],
          [[r`$\cos 55^\circ = \cos(90^\circ - 35^\circ) = \sin 35^\circ$.`, r`আমরা পাই $\cos 55^\circ = \cos(90^\circ - 35^\circ) = \sin 35^\circ$।`], [r`$\frac{\sin 35^\circ}{\sin 35^\circ} = 1$.`, r`তাই $\frac{\sin 35^\circ}{\sin 35^\circ} = 1$।`]],
          ['1', 'উত্তর 1']),
        ex(['You stand $20$ m from the foot of a tower and see its top at $45^\\circ$ above the ground. How tall is the tower?', 'টাওয়ারের গোড়া থেকে $20$ মিটার দূরে দাঁড়িয়ে তার মাথা দেখলে $45^\\circ$ উপরে। টাওয়ার কত উঁচু?'],
          ['Distance 20 m, angle of elevation 45°.', 'দূরত্ব 20 মিটার, উন্নতি কোণ 45°।'], ['Height of the tower.', 'টাওয়ারের উচ্চতা।'],
          ['Use tan = height / distance.', 'tan = উচ্চতা / দূরত্ব লেখো।'], ['We know the base and want the perpendicular, so tan fits.', 'ভূমি জানি, লম্ব চাই, তাই tan লাগবে।'],
          [[r`$\tan 45^\circ = \frac{h}{20}$.`, r`সমীকরণ: $\tan 45^\circ = \frac{h}{20}$।`], [r`$1 = \frac{h}{20}$, so $h = 20$.`, r`অর্থাৎ $1 = \frac{h}{20}$, তাই $h = 20$।`]],
          ['20 m', '20 মিটার'])
      ],
    },
    // ─────────────────────── INTERMEDIATE ───────────────────────
    {
      level: 'intermediate',
      sections: [
        sec('The three square identities', 'তিনটি বর্গের অভেদ',
          r`An **identity** is an equation true for every allowed angle. $\sin^2\theta$ means $(\sin\theta)^2$.

1. $\sin^2\theta + \cos^2\theta = 1$
2. $1 + \tan^2\theta = \sec^2\theta$
3. $1 + \cot^2\theta = \csc^2\theta$

Why is the first true? Divide $\text{perp}^2 + \text{base}^2 = \text{hyp}^2$ by $\text{hyp}^2$. Dividing it by $\text{base}^2$ gives the second, and by $\text{perp}^2$ the third.`,
          r`**অভেদ** মানে এমন সমীকরণ যা অনুমোদিত সব কোণের জন্য সত্যি। $\sin^2\theta$ মানে $(\sin\theta)^2$।

1. $\sin^2\theta + \cos^2\theta = 1$
2. $1 + \tan^2\theta = \sec^2\theta$
3. $1 + \cot^2\theta = \csc^2\theta$

প্রথমটা কেন সত্যি? লম্ব² + ভূমি² = অতিভুজ²-কে অতিভুজ² দিয়ে ভাগ করো। ভূমি² দিয়ে ভাগ করলে দ্বিতীয়টা, আর লম্ব² দিয়ে ভাগ করলে তৃতীয়টা পাবে।`),
        sec('Complementary angles', 'পূরক কোণ',
          r`Two angles are **complementary** if they add up to $90^\circ$. In a right triangle the two sharp angles are complementary, so the "opposite" of one is the "base" of the other. That is why:

- $\sin(90^\circ - \theta) = \cos\theta$
- $\tan(90^\circ - \theta) = \cot\theta$
- $\sec(90^\circ - \theta) = \csc\theta$

The "co" in cosine, cotangent and cosecant stands for "complement".`,
          r`দুটো কোণের যোগফল $90^\circ$ হলে তারা **পূরক কোণ**। সমকোণী ত্রিভুজের দুটো সূক্ষ্মকোণ পূরক, তাই একটার "লম্ব" আরেকটার "ভূমি"। সেজন্যই:

- $\sin(90^\circ - \theta) = \cos\theta$
- $\tan(90^\circ - \theta) = \cot\theta$
- $\sec(90^\circ - \theta) = \csc\theta$

cosine, cotangent, cosecant-এর "co" এসেছে complement (পূরক) থেকে।`),
        sec('Angle of elevation and depression', 'উন্নতি কোণ ও অবনতি কোণ',
          r`- **Angle of elevation**: you look **up** from the level (horizontal) line.
- **Angle of depression**: you look **down** from the level line.

The angle of depression from a tower top to a car equals the angle of elevation from the car to the tower top. Always draw a right triangle: height is the perpendicular, ground distance is the base.`,
          r`- **উন্নতি কোণ**: সোজা অনুভূমিক রেখা থেকে **উপরে** তাকানোর কোণ।
- **অবনতি কোণ**: অনুভূমিক রেখা থেকে **নিচে** তাকানোর কোণ।

টাওয়ারের মাথা থেকে একটা গাড়ির অবনতি কোণ আর গাড়ি থেকে টাওয়ারের মাথার উন্নতি কোণ সমান। সবসময় একটা সমকোণী ত্রিভুজ আঁকো: উচ্চতা হল লম্ব, মাটির দূরত্ব হল ভূমি।`),
      ],
      examples: [
        plain(['Simplify $(1 - \\cos^2\\theta)\\csc^2\\theta$.', '$(1 - \\cos^2\\theta)\\csc^2\\theta$ সরল করো।'],
          [[r`$1 - \cos^2\theta = \sin^2\theta$.`, r`প্রথম অভেদ থেকে $1 - \cos^2\theta = \sin^2\theta$।`], [r`$\sin^2\theta \times \frac{1}{\sin^2\theta} = 1$.`, r`আর $\sin^2\theta \times \frac{1}{\sin^2\theta} = 1$।`]], ['1', 'উত্তর 1']),
        plain(['If $2\\sin\\theta = \\sqrt3$ and $\\theta$ is acute, find $\\theta$.', '$2\\sin\\theta = \\sqrt3$ এবং $\\theta$ সূক্ষ্মকোণ হলে $\\theta$ কত?'],
          [[r`$\sin\theta = \frac{\sqrt3}{2}$.`, r`আগে লিখি $\sin\theta = \frac{\sqrt3}{2}$।`], [r`From the table, $\theta = 60^\circ$.`, r`ছক থেকে $\theta = 60^\circ$।`]], [r`$60^\circ$`, r`উত্তর $60^\circ$`]),
        plain(['From a point $30$ m from a tower, the angle of elevation of its top is $60^\\circ$. Find the height.', 'টাওয়ার থেকে $30$ মিটার দূরের বিন্দুতে তার মাথার উন্নতি কোণ $60^\\circ$। উচ্চতা কত?'],
          [[r`$\tan 60^\circ = \frac{h}{30}$.`, r`সমীকরণ: $\tan 60^\circ = \frac{h}{30}$।`], [r`$h = 30\sqrt3 \approx 51.96$ m.`, r`তাই $h = 30\sqrt3 \approx 51.96$ মিটার।`]], [r`$30\sqrt3$ m`, r`$30\sqrt3$ মিটার`]),
      ],
    },
    // ───────────────────────── ADVANCED ─────────────────────────
    {
      level: 'advanced',
      sections: [
        sec('The pair trick', 'জোড়া রাশির কৌশল',
          r`From identity 2: $\sec^2\theta - \tan^2\theta = 1$, so
$$(\sec\theta - \tan\theta)(\sec\theta + \tan\theta) = 1$$
The two brackets are **reciprocals**: if one is $3$, the other is $\frac13$. The same is true for $\csc\theta - \cot\theta$ and $\csc\theta + \cot\theta$.`,
          r`দ্বিতীয় অভেদ থেকে $\sec^2\theta - \tan^2\theta = 1$, তাই
$$(\sec\theta - \tan\theta)(\sec\theta + \tan\theta) = 1$$
দুটো বন্ধনী একে অপরের **অন্যোন্যক** (উল্টো): একটা $3$ হলে অন্যটা $\frac13$। $\csc\theta - \cot\theta$ আর $\csc\theta + \cot\theta$-এর বেলায়ও একই।`),
        sec('Two angles of the same tower', 'একই টাওয়ারের দুটো কোণ',
          r`If the angle changes when you walk towards a tower, make **two** right triangles with the **same height** $h$. Write each ground distance using $h$, then subtract.

A useful pair: at $30^\circ$ the distance is $h\sqrt3$; at $60^\circ$ it is $\frac{h}{\sqrt3}$. If the two points are on **opposite sides** of the tower, **add** the distances instead.`,
          r`টাওয়ারের দিকে হাঁটলে যদি কোণ বদলায়, তবে **একই উচ্চতা** $h$ নিয়ে **দুটো** সমকোণী ত্রিভুজ করো। দুই দূরত্বই $h$ দিয়ে লেখো, তারপর বিয়োগ করো।

কাজের একটা জোড়া: $30^\circ$ হলে দূরত্ব $h\sqrt3$, আর $60^\circ$ হলে $\frac{h}{\sqrt3}$। দুই বিন্দু টাওয়ারের **দুই পাশে** থাকলে দূরত্ব দুটো **যোগ** করতে হয়।`),
      ],
      examples: [
        plain(['If $\\sec\\theta + \\tan\\theta = 3$, find $\\sec\\theta$.', '$\\sec\\theta + \\tan\\theta = 3$ হলে $\\sec\\theta$ কত?'],
          [[r`Then $\sec\theta - \tan\theta = \frac13$.`, r`তাহলে $\sec\theta - \tan\theta = \frac13$।`], [r`Adding: $2\sec\theta = 3 + \frac13 = \frac{10}{3}$, so $\sec\theta = \frac53$.`, r`যোগ করে $2\sec\theta = 3 + \frac13 = \frac{10}{3}$, তাই $\sec\theta = \frac53$।`]], [r`$\frac53$`, r`উত্তর $\frac53$`]),
        plain(['The elevation of a tower top is $30^\\circ$. After walking $40$ m towards the tower it becomes $60^\\circ$. Find the height.', 'টাওয়ারের মাথার উন্নতি কোণ $30^\\circ$। টাওয়ারের দিকে $40$ মিটার এগোলে কোণ হয় $60^\\circ$। উচ্চতা কত?'],
          [[r`Far distance $= h\sqrt3$, near distance $= \frac{h}{\sqrt3}$.`, r`দূরের দূরত্ব $= h\sqrt3$, কাছের দূরত্ব $= \frac{h}{\sqrt3}$।`], [r`$h\sqrt3 - \frac{h}{\sqrt3} = 40$, so $\frac{2h}{\sqrt3} = 40$.`, r`বিয়োগ: $h\sqrt3 - \frac{h}{\sqrt3} = 40$, অর্থাৎ $\frac{2h}{\sqrt3} = 40$।`], [r`$h = 20\sqrt3 \approx 34.64$ m.`, r`তাই $h = 20\sqrt3 \approx 34.64$ মিটার।`]], [r`$20\sqrt3$ m`, r`$20\sqrt3$ মিটার`]),
        plain(['A $10$ m ladder leans on a wall and makes $60^\\circ$ with the ground. How high up the wall does it reach?', '$10$ মিটার মই দেওয়ালে হেলান দেওয়া, মাটির সঙ্গে $60^\\circ$ কোণ করেছে। দেওয়ালের কত উঁচুতে পৌঁছেছে?'],
          [[r`The ladder is the hypotenuse; height is opposite $60^\circ$.`, r`মই হল অতিভুজ; উচ্চতা $60^\circ$ কোণের উল্টোদিকে।`], [r`$h = 10\sin 60^\circ = 10 \times \frac{\sqrt3}{2} = 5\sqrt3$ m.`, r`তাই $h = 10\sin 60^\circ = 10 \times \frac{\sqrt3}{2} = 5\sqrt3$ মিটার।`]], [r`$5\sqrt3$ m`, r`$5\sqrt3$ মিটার`]),
      ],
    },
  ],
  strategy: {
    heading: t('How to solve a trigonometry question', 'ত্রিকোণমিতির অঙ্ক কীভাবে করবে'),
    sections: [
      sec('1. See what kind it is', '1. অঙ্কটা কোন ধরনের দেখো', 'Numbers with angles, a given ratio, something to simplify, or a height story?', 'বিশেষ কোণের মান, একটা অনুপাত দেওয়া, সরল করা, নাকি উচ্চতার গল্প?'),
      sec('2. Draw the triangle', '2. ত্রিভুজ আঁকো', 'Mark hypotenuse, perpendicular and base. Write the known lengths and angle on it.', 'অতিভুজ, লম্ব আর ভূমি চিহ্নিত করো। জানা দৈর্ঘ্য আর কোণ লিখে দাও।'),
      sec('3. Pick the tool', '3. হাতিয়ার বেছে নাও', 'Choose the ratio that joins what you know with what you want. To simplify, use an identity or change everything to sin and cos.', 'যে অনুপাতে জানা আর অজানা দুটোই আছে সেটা নাও। সরল করতে অভেদ লাগাও বা সবকিছু sin আর cos-এ বদলাও।'),
      sec('4. Put the values and solve', '4. মান বসিয়ে হিসাব করো', 'Use the angle table. Keep √3 as it is until the last step.', 'কোণের ছকের মান বসাও। শেষ ধাপ পর্যন্ত √3 যেমন আছে রাখো।'),
      sec('5. Check the answer', '5. উত্তর যাচাই করো', 'sin and cos of an acute angle are never more than 1. A bigger angle of elevation means you are closer to the tower.', 'সূক্ষ্মকোণের sin আর cos কখনো 1-এর বেশি হয় না। উন্নতি কোণ বড় মানে তুমি টাওয়ারের বেশি কাছে।'),
    ],
  },
  practice: {
    question: t(r`If $\tan\theta = 1$ and $\theta$ is acute, find $\sin^2\theta$.`, r`$\tan\theta = 1$ এবং $\theta$ সূক্ষ্মকোণ হলে $\sin^2\theta$ কত?`),
    steps: [
      t(r`$\tan\theta = 1$ means $\theta = 45^\circ$.`, r`$\tan\theta = 1$ মানে $\theta = 45^\circ$।`),
      t(r`$\sin^2 45^\circ = \left(\frac{1}{\sqrt2}\right)^2 = \frac12$.`, r`তাই $\sin^2 45^\circ = \left(\frac{1}{\sqrt2}\right)^2 = \frac12$।`),
    ],
    answer: t(r`$\frac12$`, r`উত্তর $\frac12$`),
  },
  rules: [
    { label: t('Three main ratios', 'তিনটি মূল অনুপাত'), latex: r`\sin\theta=\dfrac{P}{H},\; \cos\theta=\dfrac{B}{H},\; \tan\theta=\dfrac{P}{B}`, explain: t('P is perpendicular, B is base, H is hypotenuse. cosec, sec and cot are their reciprocals.', 'P লম্ব, B ভূমি, H অতিভুজ। cosec, sec, cot হল এদের উল্টো।') },
    { label: t('Square identities', 'বর্গের অভেদ'), latex: r`\sin^2\theta+\cos^2\theta=1,\; \sec^2\theta-\tan^2\theta=1,\; \csc^2\theta-\cot^2\theta=1`, explain: t('True for every angle at which the ratios exist.', 'যেসব কোণে অনুপাতগুলো আছে, সব ক্ষেত্রেই সত্যি।') },
    { label: t('Complementary angles', 'পূরক কোণ'), latex: r`\sin(90^\circ-\theta)=\cos\theta,\; \tan(90^\circ-\theta)=\cot\theta,\; \sec(90^\circ-\theta)=\csc\theta`, explain: t('Each ratio turns into its "co" partner.', 'প্রতিটা অনুপাত তার "co" জোড়ায় বদলে যায়।') },
    { label: t('Degree and radian', 'ডিগ্রি ও রেডিয়ান'), latex: r`180^\circ = \pi \text{ rad}`, explain: t('Multiply degrees by π/180 to get radians.', 'ডিগ্রিকে π/180 দিয়ে গুণ করলে রেডিয়ান পাও।') },
  ],
  tips: [
    t(r`$\sin^2\theta$ means $(\sin\theta)^2$, not $\sin(\theta^2)$.`, r`$\sin^2\theta$ মানে $(\sin\theta)^2$, $\sin(\theta^2)$ নয়।`),
    t(r`$\sin 30^\circ + \sin 30^\circ$ is not $\sin 60^\circ$. Find each value first.`, r`$\sin 30^\circ + \sin 30^\circ$ কিন্তু $\sin 60^\circ$ নয়। আগে আলাদা আলাদা মান বের করো।`),
    t('Perpendicular and base swap when you move to the other angle.', 'অন্য কোণ ধরলে লম্ব আর ভূমি জায়গা বদল করে।'),
    t('If eye height is given, add it to the height you calculate.', 'চোখের উচ্চতা দেওয়া থাকলে হিসাব করা উচ্চতার সঙ্গে সেটা যোগ করো।'),
  ],
};
