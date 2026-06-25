export type ErrorResponseType = {
  success?: boolean;
  message?: string;
}

export type BackupStateType = {
  loading: boolean;
  error: string | null;
}