import defaultTagOrder from '../src/defaultTagOrder.js';
import sortTags from '../src/rules/sortTags.js';
import {
  expect,
} from 'chai';

describe('defaultTagOrder', () => {
  it('is the default order given in the docs of `sort-tags`', () => {
    const {
      meta: {
        schema: [
          {
            properties: {
              tagSequence: {
                description,
              },
            },
          },
        ],
      },
    } = /** @type {{meta: {schema: [{properties: {tagSequence: {description: string}}}]}}} */ (
      /** @type {unknown} */ (sortTags)
    );
    const documented = [
      ...description.matchAll(/^ {2}'([^']+)',$/gmv),
    ].map(([
      , tag,
    ]) => {
      return tag;
    });

    expect(documented).to.deep.equal(defaultTagOrder[0].tags);
  });
});
