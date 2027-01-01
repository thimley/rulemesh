import type { DNSMapping } from './direct';
import { DOMESTICS } from './domestic';

// Sukka's globally available CDN subsets use the same resolver as each parent.
export const DOMESTIC_CDN: Record<string, DNSMapping> = {
  ALIBABA: { ...DOMESTICS.ALIBABA, domains: ['npmmirror.com'] },
  TENCENT: { ...DOMESTICS.TENCENT, domains: ['+qlogo.cn', '+qpic.cn', '+gtimg.com', 'video.qq.com'] },
  BILIBILI: { ...DOMESTICS.BILIBILI, domains: ['hdslb.com', 'biliimg.com', '+bilivideo.com'] }
};
