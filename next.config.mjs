import { withPayload } from '@payloadcms/next/withPayload';

export default withPayload({
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
});
