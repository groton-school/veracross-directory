import gcloud from '@battis/partly-gcloudy';
import { Env } from '@qui-cli/env';

export const name = 'deploy directory';

export async function run() {
  // TOOO enable auto-billing
  // TODO enable secret manager and publish credentials
  // TODO create service account with secret manager accessor and secret manager version manager permissions
  // TODO write service account email to SERVICE_ACCOUNT
  // TODO generate access-verifier pairs
  // TODO write PUBLIC_URL to env
  await gcloud.batch.run.deployService({
    defaultName: 'Veracross Directory',
    serviceName: (await Env.get({ key: 'SERVICE_NAME' })) || 'directory',
    serviceAccount: await Env.get({ key: 'SERVICE_ACCOUNT' }),
    env: true,
    args: {
      ...gcloud.batch.run.DEFAULT_ARGS,
      'set-env-vars': [
        ['GOOGLE_CLOUD_PROJECT', gcloud.projects.active.getIdentifier()],
        ...(await Promise.all(
          [
            'PUBLIC_URL',
            'ADMIN_URL',
            'FRAME_ANCESTORS',
            'FACSTAFF_ACCESS',
            'FACSTAFF_VERIFIER',
            'STUDENT_ACCESS',
            'STUDENT_VERIFIER',
            'PARENT_ACCESS',
            'PARENT_VERIFIER'
          ].map(async (key) => [key, await Env.get({ key })])
        ))
      ]
        .map(([name, value]) => `${name}=${value}`)
        .join(','),
      'allow-unauthenticated': true
    },
    retainRevisions: 2
  });
}
