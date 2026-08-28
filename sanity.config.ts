import { schemaTypes } from './src/sanity/schemas';

const sanityConfig = {
  name: 'default',
  title: 'Alozza Beauty Salon Content Management',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'alozza_beauty_db',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  basePath: '/admin/cms',
  schema: {
    types: schemaTypes,
  },
};

export default sanityConfig;
