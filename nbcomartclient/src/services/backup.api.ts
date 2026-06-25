import api from './api';



// ================= GET DB BACKUP =================
export const getDBApi = async () => {
  const response = await api.get('/backup', {
    responseType: 'blob',
  });

  return response.data;
};

