export type UserType = {
  _id: string;
  role: 'admin' | 'seller' | 'user';
  name: string;
  username: string;
  avatar?: string;
  phone?: string;
  deliveryAddress?: string;
  deliveryLocation?: string;
  isOnline?: boolean;
};


export type AuthStateType = {
  user: UserType | null;
  loading: boolean;
}


