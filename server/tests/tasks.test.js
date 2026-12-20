jest.mock('../models/Task', () => {
  const Task = jest.fn(function Task(data) {
    Object.assign(this, data);
    this.save = jest.fn().mockResolvedValue(this);
  });

  Task.find = jest.fn();
  Task.findByIdAndUpdate = jest.fn();
  Task.findByIdAndDelete = jest.fn();

  return Task;
});

const Task = require('../models/Task');
const router = require('../routes/tasks');

const getRouteHandler = (path, method) =>
  router.stack.find(
    (layer) => layer.route && layer.route.path === path && layer.route.methods[method]
  ).route.stack[0].handle;

const createResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('task routes', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('GET / returns tasks in newest-first order', async () => {
    const tasks = [{ title: 'Test task' }];
    Task.find.mockReturnValue({ sort: jest.fn().mockResolvedValue(tasks) });
    const req = {};
    const res = createResponse();

    await getRouteHandler('/', 'get')(req, res);

    expect(Task.find).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith(tasks);
  });

  test('POST / creates a task', async () => {
    const req = { body: { title: 'Test task', description: 'Test description' } };
    const res = createResponse();

    await getRouteHandler('/', 'post')(req, res);

    expect(Task).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(201);
  });

  test('PUT /:id updates a task', async () => {
    const updated = { _id: 'task-1', completed: true };
    Task.findByIdAndUpdate.mockResolvedValue(updated);
    const req = { params: { id: 'task-1' }, body: { completed: true } };
    const res = createResponse();

    await getRouteHandler('/:id', 'put')(req, res);

    expect(Task.findByIdAndUpdate).toHaveBeenCalledWith(
      'task-1',
      { completed: true },
      { new: true, runValidators: true }
    );
    expect(res.json).toHaveBeenCalledWith(updated);
  });

  test('DELETE /:id removes a task', async () => {
    Task.findByIdAndDelete.mockResolvedValue({ _id: 'task-1' });
    const req = { params: { id: 'task-1' } };
    const res = createResponse();

    await getRouteHandler('/:id', 'delete')(req, res);

    expect(Task.findByIdAndDelete).toHaveBeenCalledWith('task-1');
    expect(res.json).toHaveBeenCalledWith({ message: 'Task removed' });
  });
});
