import getCached from '../src/utils/getCached.js';
import {
  expect,
} from 'chai';

describe('getCached', () => {
  it('finds each value once, and does not grow without limit', () => {
    const cache = new Map();
    let calls = 0;
    /**
     * @param {number} number
     * @returns {string|null}
     */
    const get = (number) => {
      return getCached(cache, String(number), () => {
        calls++;

        return number ? `value ${number}` : null;
      });
    };

    expect(get(0)).to.equal(null);
    expect(get(0)).to.equal(null);
    expect(get(1)).to.equal('value 1');
    expect(get(1)).to.equal('value 1');
    expect(calls).to.equal(2);

    for (let number = 2; number < 20_000; number++) {
      get(number);
    }

    expect(calls).to.equal(20_000);
    expect(cache.size).to.be.at.most(5_000);
  });
});
