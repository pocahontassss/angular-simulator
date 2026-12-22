import { IAuthUser } from './IAuthUser';

export interface IAuth extends IAuthUser {
  accessToken: string;
  refreshToken: string;
}
