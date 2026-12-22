import { UserRole } from '../user-role.enum';

export interface IAuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  role: UserRole;
}
