import { Role } from '@/Role';
import View from './View/Model';

type Perspective = Partial<Record<Role, View>>;

export { type Perspective as default };
