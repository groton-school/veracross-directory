import { Provider } from '@delegated-token/veracross';
import { scope } from './scope.js';

const service = await Provider.service({
  scope: scope.join(' ')
});
service.listen(process.env.PORT);
