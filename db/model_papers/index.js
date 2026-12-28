'use strict';

/**
 * Every exam with fixed model papers. `papers` is the frozen file written by
 * scripts/buildModelPapers.js. The first exam is the default of GET /model-papers.
 */
module.exports = [
  { def: require('./wbpsc_clerkship'), papers: require('./wbpsc_clerkship.papers.json').papers },
  { def: require('./wbsetcl_oe'), papers: require('./wbsetcl_oe.papers.json').papers },
  { def: require('./asrb_prelims'), papers: require('./asrb_prelims.papers.json').papers },
];
