export default ({ env }) => ({
    upload: {
      config: {
        provider: 'cloudinary',
        providerOptions: {
          cloud_name: env('CLOUDINARY_NAME'),
          api_key: env('CLOUDINARY_KEY'),
          api_secret: env('CLOUDINARY_SECRET'),
        },
        actionOptions: {
          upload: {},   // puedes añadir folder/resource_type si quieres
          delete: {},
        },
      },
    },
   
   
    // (opcional) UI del media library que ya tienes
    'cloudinary-media-library': {
      enabled: true,
      config: {
        cloudName: env('CLOUDINARY_NAME'),
        apiKey: env('CLOUDINARY_KEY'),
        apiSecret: env('CLOUDINARY_KEY'),
      },
    },
   });
   