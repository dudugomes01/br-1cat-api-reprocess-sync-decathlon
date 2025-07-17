import { SQSEvent, SQSRecord, Context } from 'aws-lambda';
import { SQSMessagePayload } from '@src/types';

/**
 * Processes a single SQS record
 * @param record The SQS record to process
 * @returns Promise that resolves when processing is complete
 */
async function processRecord(record: SQSRecord): Promise<void> {
  const messageId = record.messageId;
  const body = JSON.parse(record.body);
  console.log(`Processing message ID: ${messageId}`);
}

/**
 * Lambda handler for SQS events
 * Processes each record in the event batch
 */
export const handler = async (
  event: SQSEvent,
  context: Context
): Promise<void> => {
  try {
    console.log('Processing SQS event:', JSON.stringify(event));

    // Process all records in parallel
    await Promise.all(
      event.Records.map(record => processRecord(record))
    );

    console.log('Successfully processed all records');

  } catch (error) {
    console.error('Error in SQS handler:', error);
    throw error; // Ensure Lambda fails if any record processing fails
  }
};
