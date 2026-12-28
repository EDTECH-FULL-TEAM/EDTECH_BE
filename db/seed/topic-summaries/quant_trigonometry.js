'use strict';

// Revision sheet: Trigonometry. Format: see ./validate.js header.
const r = String.raw;
const t = (en, bn) => ({ en, bn });
const f = (key, en, bn, latex, explanation) => ({ key, label: t(en, bn), latex, explanation });
const c = (tEn, tBn, bEn, bBn) => ({ title: t(tEn, tBn), body: t(bEn, bBn) });

module.exports = [
  {
    subject: 'quant',
    topic: 'trigonometry',
    title: { en: 'Trigonometry', bn: 'ত্রিকোণমিতি', hi: 'त्रिकोणमिति' },
    overview: t(
      r`Trigonometry joins the **angles** of a right-angled triangle with its **sides**. Questions ask for values at standard angles, one ratio from another, simplifying with identities, or heights and distances. First learn the three ratios sin, cos and tan and the angle table; then use an identity, or draw the triangle and pick the ratio that joins the known side with the unknown one.`,
      r`ত্রিকোণমিতি সমকোণী ত্রিভুজের **কোণ** আর **বাহু**র সম্পর্ক। প্রশ্নে আসে বিশেষ কোণের মান, এক অনুপাত থেকে আরেকটা, অভেদ দিয়ে সরল করা, অথবা উচ্চতা ও দূরত্ব। আগে sin, cos, tan আর কোণের ছকটা শেখো; তারপর অভেদ লাগাও, অথবা ত্রিভুজ এঁকে সেই অনুপাতটা নাও যাতে জানা আর অজানা বাহু দুটোই আছে।`,
    ),
    formulas: [
      f('six_ratios', 'The six ratios', 'ছয়টি অনুপাত', r`\sin\theta=\dfrac{P}{H},\ \cos\theta=\dfrac{B}{H},\ \tan\theta=\dfrac{P}{B},\ \csc\theta=\dfrac{H}{P},\ \sec\theta=\dfrac{H}{B},\ \cot\theta=\dfrac{B}{P}`,
        t('P = perpendicular, B = base, H = hypotenuse.', 'P = লম্ব, B = ভূমি, H = অতিভুজ।')),
      f('standard_angles', 'Standard angle values (0°, 30°, 45°, 60°, 90°)', 'বিশেষ কোণের মান (0°, 30°, 45°, 60°, 90°)', r`\sin: 0,\ \dfrac{1}{2},\ \dfrac{1}{\sqrt2},\ \dfrac{\sqrt3}{2},\ 1`,
        t(r`cos is the same list backwards. tan is $0, \frac{1}{\sqrt3}, 1, \sqrt3$, and not defined at $90^\circ$.`, r`cos হল এই তালিকাই উল্টো দিক থেকে। tan হল $0, \frac{1}{\sqrt3}, 1, \sqrt3$, আর $90^\circ$-এ সংজ্ঞাহীন।`)),
      f('degree_radian', 'Degree and radian', 'ডিগ্রি ও রেডিয়ান', r`180^\circ=\pi \text{ radian}`,
        t(r`Degree to radian: multiply by $\frac{\pi}{180}$.`, r`ডিগ্রি থেকে রেডিয়ান: $\frac{\pi}{180}$ দিয়ে গুণ।`)),
      f('square_identities', 'Square identities', 'বর্গের অভেদ', r`\sin^2\theta+\cos^2\theta=1,\ 1+\tan^2\theta=\sec^2\theta,\ 1+\cot^2\theta=\csc^2\theta`),
      f('complementary', 'Complementary angles', 'পূরক কোণ', r`\sin(90^\circ-\theta)=\cos\theta,\ \tan(90^\circ-\theta)=\cot\theta,\ \sec(90^\circ-\theta)=\csc\theta`),
      f('height_distance', 'Height and distance', 'উচ্চতা ও দূরত্ব', r`\text{height}=\text{distance}\times\tan\theta`,
        t('θ is the angle of elevation measured from the ground.', 'θ হল মাটি থেকে মাপা উন্নতি কোণ।')),
    ],
    derivation_rules: [
      c('Ratio from ratio', 'এক অনুপাত থেকে অন্যটা', 'Take two sides from the given fraction, find the third by Pythagoras, then write any ratio.', 'দেওয়া ভগ্নাংশ থেকে দুটো বাহু নাও, পিথাগোরাসে তৃতীয়টা বের করো, তারপর যে অনুপাত চাই লেখো।'),
      c('Simplifying', 'সরল করা', 'Look for a square identity; if none shows, change everything into sin and cos.', 'আগে বর্গের অভেদ খোঁজো; না পেলে সব sin আর cos-এ বদলাও।'),
      c('Height problems', 'উচ্চতার অঙ্ক', 'Draw the figure, mark the angle from the level line, write tan for each right triangle and solve.', 'ছবি আঁকো, অনুভূমিক রেখা থেকে কোণ চিহ্নিত করো, প্রতিটা সমকোণী ত্রিভুজে tan লিখে সমাধান করো।'),
    ],
    speed_tricks: [
      c('Common triples', 'চেনা বাহুর দল', '3-4-5, 5-12-13, 8-15-17 and 7-24-25 give the third side at once.', '3-4-5, 5-12-13, 8-15-17 আর 7-24-25 থেকে তৃতীয় বাহু সঙ্গে সঙ্গে পাওয়া যায়।'),
      c('Reciprocal pair', 'উল্টো জোড়া', r`If $\sec\theta-\tan\theta=k$, then $\sec\theta+\tan\theta=\frac1k$. Same for cosec and cot.`, r`$\sec\theta-\tan\theta=k$ হলে $\sec\theta+\tan\theta=\frac1k$। cosec আর cot-এও একই।`),
      c('Angles adding to 90°', 'যোগে 90° হলে', r`$\tan A\tan B=1$ and $\sin^2A+\sin^2B=1$ when $A+B=90^\circ$.`, r`$A+B=90^\circ$ হলে $\tan A\tan B=1$ এবং $\sin^2A+\sin^2B=1$।`),
      c('30° and 60° walk', '30° ও 60°-এর হাঁটা', r`Elevation changes from $30^\circ$ to $60^\circ$ after walking $d$ straight towards the tower: height $=\frac{\sqrt3}{2}d$.`, r`টাওয়ারের দিকে সোজা $d$ হাঁটলে কোণ $30^\circ$ থেকে $60^\circ$ হলে উচ্চতা $=\frac{\sqrt3}{2}d$।`),
    ],
    common_traps: [
      t(r`$\sin(A+B)$ is not $\sin A+\sin B$.`, r`$\sin(A+B)$ আর $\sin A+\sin B$ এক নয়।`),
      t('Perpendicular and base depend on which angle you choose.', 'কোন কোণ ধরছ তার উপর লম্ব আর ভূমি ঠিক হয়।'),
      t(r`$\tan 90^\circ$ and $\sec 90^\circ$ are not defined.`, r`$\tan 90^\circ$ আর $\sec 90^\circ$ সংজ্ঞাহীন।`),
      t('Add the observer’s eye height when it is given.', 'দর্শকের চোখের উচ্চতা দেওয়া থাকলে যোগ করতে ভুলো না।'),
    ],
  },
];
