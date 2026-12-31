// All bundled packs. Order = display order in the app.
import ai from './ai.mjs';
import war from './war.mjs';
import climate from './climate.mjs';
import money from './money.mjs';
import borders from './borders.mjs';
import culture from './culture.mjs';
import body from './body.mjs';
import truth from './truth.mjs';
import justice from './justice.mjs';
import democracy from './democracy.mjs';
import genz from './genz.mjs';
import desi from './desi.mjs';
import core from './core.mjs';
import { normalizePack } from '../engine/core.mjs';

export const RAW_PACKS = [ai, war, climate, money, borders, culture, body, truth, justice, democracy, genz, desi, core];
export const PACKS = RAW_PACKS.map(normalizePack);
export const DOMAIN_PACKS = PACKS.filter((p) => !RAW_PACKS.find((r) => r.id === p.id).core);
export const CORE_PACK = PACKS.find((p) => p.id === 'core');
