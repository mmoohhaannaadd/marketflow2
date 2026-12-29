const states = require('../../src/models/taskStates');

test('normal flow', () => {
  expect(states.TODO.start()).toBe('IN_PROGRESS');
  expect(states.IN_PROGRESS.submit()).toBe('IN_REVIEW');
  expect(states.IN_REVIEW.approve()).toBe('DONE');
  expect(states.IN_REVIEW.reject()).toBe('IN_PROGRESS');
});

test('not allowed actions throw 409', () => {
  expect(() => states.TODO.approve()).toThrow('Cannot approve');
  expect(() => states.DONE.start()).toThrow('Cannot start');
});
