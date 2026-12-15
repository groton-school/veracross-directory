import { Provider } from '@delegated-token/veracross';
import { scope } from './scope.js';

const service = await Provider.service({
  scope
});
service.listen(process.env.PORT);
