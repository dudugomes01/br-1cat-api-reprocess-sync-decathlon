const mockUpdate = jest.fn();
const mockModel = jest.fn(() => ({
  update: mockUpdate,
}));

module.exports = {
  model: mockModel,
  Schema: jest.fn(),
  aws: {
    ddb: { set: jest.fn() },
  },
};
