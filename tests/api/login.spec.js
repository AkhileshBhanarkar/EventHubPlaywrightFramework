import { test } from '../../fixtures/fixture';
import { env } from '../../utils/env';

test.only('print env vars', async ({ loginViaAPI }) => {
    await loginViaAPI.login(env.username, env.password);

});