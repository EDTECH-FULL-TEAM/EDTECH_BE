'use strict';

const { z } = require('zod');
const { language } = require('./common');

const paperParams = z.object({ code: z.string().regex(/^[A-Z]+-MP-\d{1,2}$/) }).strict();
const startBody = z.object({ language: language.default('en') }).strict();

module.exports = { paperParams, startBody };
