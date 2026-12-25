import { MetadataApiClient } from 'twenty-client-sdk/metadata';
import { APPLICATION_UNIVERSAL_IDENTIFIER, PREVIEW_ID } from 'src/constants/universal-identifiers';
import { describe, expect, it } from 'vitest';

describe('App installation', () => {
  it('should find the installed app in the applications list', async () => {
    const client = new MetadataApiClient();

    const result = await client.query({
      findManyApplications: {
        id: true,
        name: true,
        universalIdentifier: true,
      },
    });

    const app = result.findManyApplications.find(
      (a: { universalIdentifier: string }) =>
        a.universalIdentifier === APPLICATION_UNIVERSAL_IDENTIFIER,
    );

    expect(app).toBeDefined();
  });
});



it('prevents unconfirmed lookups with the isolated test credential', async () => {
  const client = new MetadataApiClient();
  const result = await client.query({
    findManyLogicFunctions: { id: true, universalIdentifier: true },
  });
  const fn = result.findManyLogicFunctions.find((item) => item.universalIdentifier === PREVIEW_ID);
  if (!fn) throw new Error('Preview function not installed');
  const execution = client.mutation({
    executeOneLogicFunction: {
      __args: { input: { id: fn.id, payload: { domain: 'twenty.com', confirmed: false } } },
      data: true, error: true,
    },
  });
  if (process.env.TEST_WORKSPACE_SESSION === 'true') {
    const result = await execution;
    expect(result.executeOneLogicFunction.data).toEqual({
      colors: [], message: 'Confirm a public domain without a URL path.',
    });
  } else {
    await expect(execution).rejects.toThrow(/token bound to a user workspace/i);
  }
});
