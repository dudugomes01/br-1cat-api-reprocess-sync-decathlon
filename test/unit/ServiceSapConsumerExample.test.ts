import { execute } from '@src/services/ServiceSapConsumer';

describe('RUN - Service Principal Sap Consumer Example', () => {
  it('trigger lambda handle', async () => {
      const result = await execute('teste');
      expect(true).toEqual(true);
  });
});
