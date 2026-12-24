'use strict';

/**
 * India Knowledge Hub ("ভারত জানো"): table of contents. Order here = order on the hub page.
 * `kinds`: entity kinds allowed in the section's folder. `book`: the study book (and chapters) the section builds on;
 * `practice`: the GK card topic (+ subtopic) whose questions practise it. Plan: docs/INDIA_KNOWLEDGE_HUB_ROADMAP.md §4.
 */

const T = (bn, en) => ({ bn, en });

const GROUPS = [
  { id: 'bengal', title: T('আমাদের রাজ্য', 'Our state') },
  { id: 'land', title: T('ভূগোল ও প্রকৃতি', 'Land and nature') },
  { id: 'nation', title: T('দেশ, প্রতিরক্ষা ও বিজ্ঞান', 'Nation, defence and science') },
  { id: 'heritage', title: T('ইতিহাস, সংবিধান ও সাফল্য', 'History, constitution and achievements') },
];

const SECTIONS = [
  {
    id: 'west_bengal', group: 'bengal', emoji: '🐯',
    title: T('পশ্চিমবঙ্গ', 'West Bengal'),
    blurb: T('ভূপ্রকৃতি, নদী, জেলা, শিল্প, জনজাতি, রাজ্য প্রকল্প ও বাংলার প্রথম', 'Physiography, rivers, districts, industry, tribes, state schemes and Bengal firsts'),
    kinds: ['topic'],
    book: { book: 'geography', chapters: ['GEO-11'] },
    practice: { topic: 'west_bengal_gk' },
  },
  {
    id: 'at_a_glance', group: 'land', emoji: '🌏',
    title: T('এক নজরে ভারত', 'India at a Glance'),
    blurb: T('অবস্থান, আয়তন, প্রতিবেশী দেশ, জাতীয় প্রতীক ও মূল তথ্য', 'Location, size, neighbours, national symbols and key facts'),
    kinds: ['overview', 'topic'],
    book: { book: 'geography', chapters: ['GEO-01'] },
    practice: { topic: 'geography', subtopic: 'physical_india' },
  },
  {
    id: 'states', group: 'land', emoji: '🗺️',
    title: T('রাজ্য ও কেন্দ্রশাসিত অঞ্চল', 'States and Union Territories'),
    blurb: T('২৮টি রাজ্য ও ৮টি কেন্দ্রশাসিত অঞ্চল: রাজধানী, নদী, খনিজ, দর্শনীয় স্থান', '28 states and 8 UTs: capitals, rivers, minerals, places'),
    kinds: ['state', 'union_territory'],
    book: { book: 'geography', chapters: ['GEO-01'] },
    practice: { topic: 'geography', subtopic: 'states_capitals' },
  },
  {
    id: 'rivers', group: 'land', emoji: '🌊',
    title: T('নদী ও জলসম্পদ', 'Rivers and Water'),
    blurb: T('উৎস থেকে মোহনা, উপনদী, বাঁধ, হ্রদ ও জলপ্রপাত', 'Source to mouth, tributaries, dams, lakes and waterfalls'),
    kinds: ['river_system', 'river', 'lake', 'dam', 'waterfall', 'topic'],
    book: { book: 'geography', chapters: ['GEO-03', 'GEO-06'] },
    practice: { topic: 'geography', subtopic: 'rivers' },
  },
  {
    id: 'mountains', group: 'land', emoji: '⛰️',
    title: T('পর্বত, পাহাড় ও মালভূমি', 'Mountains, Hills and Plateaus'),
    blurb: T('হিমালয়ের স্তর, শৃঙ্গ, গিরিপথ, অন্যান্য পর্বতশ্রেণি ও মালভূমি', 'Himalayan ranges, peaks, passes, other ranges and plateaus'),
    kinds: ['range', 'hills', 'peak', 'pass', 'plateau', 'glacier', 'topic'],
    book: { book: 'geography', chapters: ['GEO-02'] },
    practice: { topic: 'geography', subtopic: 'mountains_plateaus' },
  },
  {
    id: 'minerals', group: 'land', emoji: '💎',
    title: T('খনিজ ও শক্তিসম্পদ', 'Minerals and Energy'),
    blurb: T('কোন খনিজ কোথায় পাওয়া যায়, খনি অঞ্চল ও শিল্পে ব্যবহার', 'Where each mineral is found, mining belts and uses'),
    kinds: ['mineral', 'energy', 'topic'],
    book: { book: 'geography', chapters: ['GEO-08'] },
    practice: { topic: 'geography', subtopic: 'minerals_resources' },
  },
  {
    id: 'agriculture', group: 'land', emoji: '🌾',
    title: T('কৃষি, মৃত্তিকা ও জলবায়ু', 'Agriculture, Soil and Climate'),
    blurb: T('খরিফ-রবি-জায়িদ ফসল, মাটির প্রকার, মৌসুমি বায়ু ও বৃষ্টিপাত', 'Kharif, rabi and zaid crops, soils, monsoon and rainfall'),
    kinds: ['crop', 'soil', 'climate', 'topic'],
    book: { book: 'geography', chapters: ['GEO-04', 'GEO-05', 'GEO-07'] },
    practice: { topic: 'geography', subtopic: 'agriculture' },
  },
  {
    id: 'wildlife', group: 'land', emoji: '🐅',
    title: T('জাতীয় উদ্যান ও জীববৈচিত্র্য', 'Parks, Wildlife and Biodiversity'),
    blurb: T('জাতীয় উদ্যান, অভয়ারণ্য, ব্যাঘ্র প্রকল্প, বায়োস্ফিয়ার ও রামসার এলাকা', 'National parks, sanctuaries, tiger reserves, biospheres and Ramsar sites'),
    kinds: ['national_park', 'sanctuary', 'biosphere', 'tiger_reserve', 'ramsar', 'species', 'topic'],
    book: { book: 'geography', chapters: ['GEO-05'] },
    practice: { topic: 'geography', subtopic: 'parks_sanctuaries' },
  },
  {
    id: 'defence', group: 'nation', emoji: '🛡️',
    title: T('প্রতিরক্ষা ও নিরাপত্তা বাহিনী', 'Defence and Security Forces'),
    blurb: T('স্থল, নৌ ও বিমান বাহিনী, উপকূলরক্ষী, কেন্দ্রীয় সশস্ত্র পুলিশ বাহিনী ও পদমর্যাদা', 'Army, Navy, Air Force, Coast Guard, CAPFs and ranks'),
    kinds: ['force', 'agency', 'topic'],
    book: null,
    practice: { topic: 'indian_gk' },
  },
  {
    id: 'space', group: 'nation', emoji: '🚀',
    title: T('মহাকাশ গবেষণা', 'Space Programme'),
    blurb: T('ইসরো, মহাকাশ কেন্দ্র, উৎক্ষেপণ যান ও চন্দ্রযান-মঙ্গলযানের মতো অভিযান', 'ISRO, centres, launch vehicles and missions'),
    kinds: ['organisation', 'centre', 'mission', 'vehicle', 'topic'],
    book: null,
    practice: { topic: 'general_science' },
  },
  {
    id: 'science', group: 'nation', emoji: '🔬',
    title: T('বিজ্ঞান ও প্রযুক্তি', 'Science and Technology'),
    blurb: T('গবেষণা প্রতিষ্ঠান, ভারতীয় বিজ্ঞানী ও বড় সাফল্য', 'Research institutions, Indian scientists and achievements'),
    kinds: ['institution', 'scientist', 'topic'],
    book: { book: 'science', chapters: [] },
    practice: { topic: 'general_science' },
  },
  {
    id: 'economy', group: 'nation', emoji: '📈',
    title: T('অর্থনীতি ও পরিকাঠামো', 'Economy and Infrastructure'),
    blurb: T('জাতীয় আয়, ব্যাংক ও বাজেট, সড়ক, রেল, বন্দর ও শিল্প করিডর', 'National income, banking, budget, roads, rail, ports and corridors'),
    kinds: ['topic', 'institution', 'infrastructure'],
    book: { book: 'economy', chapters: [] },
    practice: { topic: 'economy' },
  },
  {
    id: 'history', group: 'heritage', emoji: '🏛️',
    title: T('ইতিহাস ও সংস্কৃতি', 'History and Culture'),
    blurb: T('প্রাচীন থেকে আধুনিক যুগের সময়রেখা, শিল্প, নৃত্য ও ঐতিহ্য', 'Timelines from ancient to modern India, arts and heritage'),
    kinds: ['period', 'topic'],
    book: { book: 'history', chapters: [] },
    practice: { topic: 'indian_history' },
  },
  {
    id: 'constitution', group: 'heritage', emoji: '⚖️',
    title: T('সংবিধান ও শাসনব্যবস্থা', 'Constitution and Polity'),
    blurb: T('সংবিধানের গঠন, অধিকার ও কর্তব্য, সংসদ, বিচারব্যবস্থা ও সাংবিধানিক সংস্থা', 'Making of the Constitution, rights, Parliament, judiciary and bodies'),
    kinds: ['topic', 'body'],
    book: { book: 'polity', chapters: [] },
    practice: { topic: 'polity' },
  },
  {
    id: 'achievements', group: 'heritage', emoji: '🏆',
    title: T('পুরস্কার ও সাফল্য', 'Awards and Achievements'),
    blurb: T('ভারতরত্ন, পদ্ম পুরস্কার, খেলাধুলা ও জাতীয় সাফল্য (তারিখসহ)', 'Bharat Ratna, Padma awards, sports and national achievements (dated)'),
    kinds: ['award', 'topic'],
    book: null,
    practice: { topic: 'static_gk' },
  },
  {
    id: 'records', group: 'heritage', emoji: '🥇',
    title: T('প্রথম ও রেকর্ড', 'Firsts and Records'),
    blurb: T('প্রথম ভারতীয়, বৃহত্তম-ক্ষুদ্রতম-দীর্ঘতম (তথ্যের বছরসহ)', 'Indian firsts; largest, smallest, longest (with reference year)'),
    kinds: ['topic'],
    book: null,
    practice: { topic: 'indian_gk', subtopic: 'important_firsts' },
  },
];

/** "Start here" on the hub home: the pages every student should read first (shown only when published). */
const START_HERE = [
  { section: 'at_a_glance', id: 'location' },
  { section: 'west_bengal', id: 'physiography' },
  { section: 'rivers', id: 'ganga_system' },
  { section: 'mountains', id: 'himalayas' },
  { section: 'constitution', id: 'fundamental_rights' },
  { section: 'history', id: 'national_movement' },
];

module.exports = { GROUPS, SECTIONS, START_HERE };
