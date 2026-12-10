import { describe, expect, it } from 'vitest';
import { BALANCE } from '../src/data/balance';
import { createRunState } from '../src/state/RunState';
import { Battle, makeEnemyUnit, makeHeroUnit } from '../src/systems/combat/Battle';
import { RunController } from '../src/systems/RunController';
import { Rng } from '../src/systems/Rng';

const ctlAt = (area: number) => {
  const ctl = new RunController(createRunState('a', 7, undefined, 'Kai', 0));
  ctl.start([]);
  ctl.run.areaIndex = area;
  return ctl;
};

describe('La marea sale (0.13.0)', () => {
  it('vale solo negli scontri normali dei mari 3 e 4', () => {
    expect(ctlAt(0).battleMods('battle').risingTide).toBeUndefined();
    expect(ctlAt(1).battleMods('battle').risingTide).toBeUndefined();
    expect(ctlAt(2).battleMods('battle').risingTide).toBe(BALANCE.enemies.risingTide[2]);
    expect(ctlAt(3).battleMods('battle').risingTide).toBe(BALANCE.enemies.risingTide[3]);
    for (const n of ['elite', 'miniboss', 'boss'] as const) expect(ctlAt(3).battleMods(n).risingTide).toBeUndefined();
  });

  it('i nemici guadagnano ATT a ogni round dal secondo, la squadra no', () => {
    const ctl = ctlAt(3);
    const b = new Battle({
      hero: makeHeroUnit('Kai', { maxHp: 9999, atk: 1, def: 0, spd: 1 }, 9999),
      companions: [],
      enemies: [makeEnemyUnit('en_anchor', 'e0', ctl.enemyScale)],
      powers: [], potions: 0, mods: ctl.battleMods('battle'),
    }, new Rng(3));
    const ev = b.start();
    expect(b.tideBonus()).toBe(0);
    expect(ev.some((e) => e.t === 'tide')).toBe(false);
    const k = BALANCE.enemies.risingTide[3];
    const seen: number[] = [];
    for (let i = 0; i < 4; i++) for (const e of b.act({ type: 'guard' })) if (e.t === 'tide') seen.push(e.pct);
    expect(seen.slice(0, 3)).toEqual([1, 2, 3].map((n) => Math.round(k * n * 100)));
    expect(b.tideBonus(b.hero)).toBe(0);
    expect(b.tideBonus(b.enemies()[0])).toBeCloseTo(k * (b.round - 1));
  });
});
