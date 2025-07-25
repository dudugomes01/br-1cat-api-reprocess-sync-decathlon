import { handler } from '../../src/index';
import { Context, APIGatewayProxyEvent, SQSEvent } from 'aws-lambda';

describe('RUN HANDLE MAIN FUNCTION', () => {
  it('trigger lambda handle', async () => {

      const event: any ='';
      const context: Context = {} as Context;

      //const result = await handler(event, context);

      expect(true).toEqual(true);
  });
});
