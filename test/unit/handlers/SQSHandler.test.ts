// Place this mock before any imports

import { SQSEvent, SQSRecord, Context } from 'aws-lambda';
import { mockDeep, DeepMockProxy } from 'jest-mock-extended';
import { faker } from '@faker-js/faker';
import { handler } from '../../../src/handlers/mySQS.handler';


describe('SQS Handler', () => {
  let mockContext: Context;
  let mockSQSEvent: SQSEvent;

  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
    jest.spyOn(console, 'log').mockImplementation(() => { }); // necessário

    // Create mock context
    mockContext = {
      awsRequestId: faker.string.uuid(),
      callbackWaitsForEmptyEventLoop: true,
      functionName: 'test-function',
      functionVersion: '1',
      invokedFunctionArn: 'arn:aws:lambda:us-east-1:123456789012:function:test-function',
      memoryLimitInMB: '128',
      logGroupName: '/aws/lambda/test-function',
      logStreamName: '2021/01/01/[$LATEST]123456789012',
      getRemainingTimeInMillis: () => 1000,
      done: () => {},
      fail: () => {},
      succeed: () => {},
    };

    // Create mock SQS event
    const mockRecord: SQSRecord = {
      messageId: faker.string.uuid(),
      receiptHandle: faker.string.alphanumeric(20),
      body: JSON.stringify({
        userId: faker.string.uuid(),
        action: 'UPDATE_USER',
        data: {
          name: faker.person.fullName(),
          email: faker.internet.email()
        }
      }),
      attributes: {
        ApproximateReceiveCount: '1',
        SentTimestamp: faker.date.past().getTime().toString(),
        SenderId: faker.string.alphanumeric(20),
        ApproximateFirstReceiveTimestamp: faker.date.recent().getTime().toString(),
      },
      messageAttributes: {},
      md5OfBody: faker.string.hexadecimal({ length: 32 }),
      eventSource: 'aws:sqs',
      eventSourceARN: `arn:aws:sqs:us-east-1:123456789012:test-queue`,
      awsRegion: 'us-east-1',
    };

    mockSQSEvent = {
      Records: [mockRecord]
    };
  });

  it('should process SQS records successfully', async () => {
    // Call the handler
    await handler(mockSQSEvent, mockContext);

    // Assertions
    expect(console.log).toHaveBeenCalledWith(
      'Processing SQS event:',
      JSON.stringify(mockSQSEvent)
    );
    expect(console.log).toHaveBeenCalledWith(
      `Processing message ID: ${mockSQSEvent.Records[0].messageId}`
    );
    expect(console.log).toHaveBeenCalledWith('Successfully processed all records');
  });
});
