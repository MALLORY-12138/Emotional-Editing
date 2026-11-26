import { describe, expect, it } from 'vitest';
import { startUiServer } from '../src/index.js';

describe('public UI server API', () => {
  it('exports the embeddable server entry point', () => {
    expect(startUiServer).toBeTypeOf('function');
  });
});
