beforeAll(async () => {
  jest.useFakeTimers();
  try {
    // await connection.runMigrations();
    // TestGlobal.superTest = supertest(app);
  } catch (err) {
    console.log(err);
  }
});
