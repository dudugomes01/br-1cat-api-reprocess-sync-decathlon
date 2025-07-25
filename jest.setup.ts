(() => {
  if (!process.env.ENV_AMBIENTE)
    require('dotenv').config({
      path: '.env.test',
    });
  jest.useFakeTimers()
})();
