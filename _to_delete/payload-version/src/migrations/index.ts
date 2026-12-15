import * as migration_20261209_170955_initial from './20261209_170955_initial';
import * as migration_20261209_183859_content_sections from './20261209_183859_content_sections';

export const migrations = [
  {
    up: migration_20261209_170955_initial.up,
    down: migration_20261209_170955_initial.down,
    name: '20261209_170955_initial',
  },
  {
    up: migration_20261209_183859_content_sections.up,
    down: migration_20261209_183859_content_sections.down,
    name: '20261209_183859_content_sections'
  },
];
