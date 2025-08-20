import { Framework } from './framework';

describe('Framework', () => {
  it('should greet with welcome message', () => {
    const fw = new Framework();
    expect(fw.greet()).toBe('Welcome to Copilot Framework!');
  });
});
