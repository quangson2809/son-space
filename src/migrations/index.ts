import * as migration_20261124_063301_initial_cms from './20261124_063301_initial_cms';
import * as migration_20261124_173558_v1_content from './20261124_173558_v1_content';
import * as migration_20261126_044140_contact_inbox from './20261126_044140_contact_inbox';
import * as migration_20261126_061532_content_spaces from './20261126_061532_content_spaces';
import * as migration_20261126_145425_media_uploads from './20261126_145425_media_uploads';

export const migrations = [
  {
    up: migration_20261124_063301_initial_cms.up,
    down: migration_20261124_063301_initial_cms.down,
    name: '20261124_063301_initial_cms',
  },
  {
    up: migration_20261124_173558_v1_content.up,
    down: migration_20261124_173558_v1_content.down,
    name: '20261124_173558_v1_content',
  },
  {
    up: migration_20261126_044140_contact_inbox.up,
    down: migration_20261126_044140_contact_inbox.down,
    name: '20261126_044140_contact_inbox',
  },
  {
    up: migration_20261126_061532_content_spaces.up,
    down: migration_20261126_061532_content_spaces.down,
    name: '20261126_061532_content_spaces',
  },
  {
    up: migration_20261126_145425_media_uploads.up,
    down: migration_20261126_145425_media_uploads.down,
    name: '20261126_145425_media_uploads'
  },
];
