import { scope as impersonation } from '@delegated-token/authjs-veracross-impersonation/provider/scope';
import { Provider } from '@delegated-token/veracross';
import { scope } from './scope.js';

const service = await Provider.service({
  scope: [...new Set([...scope, ...impersonation])].join(' ')
});
service.listen(process.env.PORT);
