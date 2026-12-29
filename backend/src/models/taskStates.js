// Design pattern: State
// Every status is a class that knows which actions are allowed in it.
const AppError = require('../utils/AppError');

class TaskState {
  start() { return this.notAllowed('start'); }
  submit() { return this.notAllowed('submit'); }
  approve() { return this.notAllowed('approve'); }
  reject() { return this.notAllowed('reject'); }

  notAllowed(action) {
    throw new AppError(409, 'INVALID_STATE', `Cannot ${action} this task now`);
  }
}

// each allowed action returns the next status
class TodoState extends TaskState {
  start() { return 'IN_PROGRESS'; }
}
class InProgressState extends TaskState {
  submit() { return 'IN_REVIEW'; }
}
class InReviewState extends TaskState {
  approve() { return 'DONE'; }
  reject() { return 'IN_PROGRESS'; }
}
class DoneState extends TaskState {}

module.exports = {
  TODO: new TodoState(),
  IN_PROGRESS: new InProgressState(),
  IN_REVIEW: new InReviewState(),
  DONE: new DoneState(),
};
