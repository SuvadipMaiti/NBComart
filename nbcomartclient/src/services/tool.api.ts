import api from './api';

// ================= IMAGE COMPRESSOR =================

export const imageCompressorApi = async (
  data: FormData,
) => {
  const response = await api.post(
    '/tool/image-compressor',
    data,
    {
      headers: {
        'Content-Type':
          'multipart/form-data',
      },
      responseType: 'blob',
    },
  );

  return response;
};