// 站点视频素材映射
// 视频均来自 Mixkit 免费素材库，遵循 Mixkit License（免费可商用，无需署名），
// 使用官方 CDN 直链引用，不在站点内下载、存储或二次分发视频文件，确保合法合规。

export interface SiteVideo {
  /** 区块标题 */
  heading: string;
  /** 视频内容说明（与站点主题的关联） */
  caption: string;
  /** 视频直链（mp4） */
  src: string;
  /** 封面缩略图 */
  poster: string;
  /** 来源标注 */
  source: string;
}

const CDN = 'https://assets.mixkit.co/videos';

function mp4(id: number, res: 720 | 1080 = 1080): string {
  return `${CDN}/${id}/${id}-${res}.mp4`;
}

function poster(id: number): string {
  return `${CDN}/${id}/${id}-thumb-360-0.jpg`;
}

function video(id: number, heading: string, caption: string, res: 720 | 1080 = 1080): SiteVideo {
  return {
    heading,
    caption,
    src: mp4(id, res),
    poster: poster(id),
    source: 'Mixkit（免费可商用许可）',
  };
}

/** 各内容分区列表页的代表视频 */
export const categoryVideos: Record<'attractions' | 'culture' | 'food' | 'news', SiteVideo> = {
  attractions: video(4132, '景点 · 山水掠影', '山岳与云雾，呼应三明丹霞与山岳景观。'),
  culture: video(9267, '文化 · 客家擂茶', '擂茶待客，呼应三明客家民俗。', 720),
  food: video(45172, '美食 · 烹饪掠影', '面食烹饪，呼应沙县小吃与三明美食。', 720),
  news: video(2213, '资讯 · 生态三明', '森林与流水，呼应三明生态旅游。'),
};

/** 各详情页视频映射（key 为 `${分类}/${slug}`） */
export const detailVideos: Record<string, SiteVideo> = {
  // 景点
  'attractions/taining-dajinhu': video(5009, '相关视频 · 大金湖', '湖光山色，呼应大金湖水上丹霞。'),
  'attractions/jiangyou-yuhuadong': video(47722, '相关视频 · 玉华洞', '溶洞光影，呼应玉华洞喀斯特奇观。', 720),
  'attractions/geshikao': video(50847, '相关视频 · 格氏栲', '林间静谧，呼应格氏栲原始森林。'),
  'attractions/mingxi-ziyunshan': video(4396, '相关视频 · 紫云山', '山间云雾，呼应紫云山云海。'),
  // 文化
  'culture/kejia-wenhua': video(4075, '相关视频 · 客家文化', '田园乡土，呼应客家祖地与乡野。'),
  'culture/jiangyou-kejia-minsu': video(9267, '相关视频 · 客家民俗', '擂茶待客，呼应将乐客家民俗。', 720),
  'culture/taining-danxia-wenhua': video(11072, '相关视频 · 丹霞文化', '古寺禅意，呼应泰宁崖寺建筑。', 720),
  // 美食
  'food/shaxian-xiaochi': video(45172, '相关视频 · 沙县小吃', '面食烹饪，呼应沙县小吃。', 720),
  'food/yongan-guotiao': video(49015, '相关视频 · 永安粿条', '米面爽滑，呼应永安粿条。', 720),
  'food/mingxi-roupugan': video(46663, '相关视频 · 明溪肉脯干', '肉香四溢，呼应明溪肉脯干。', 720),
  // 资讯
  'news/eco-tourism-trends': video(2213, '相关视频 · 生态旅游', '森林与流水，呼应三明生态旅游。'),
  'news/shaxian-brand-upgrade': video(45038, '相关视频 · 品牌升级', '标准化的美食制作，呼应沙县小吃品牌升级。', 720),
  'news/taining-tourists-growth': video(1197, '相关视频 · 大金湖人气', '湖畔风光，呼应大金湖旅游热度。'),
};

/** 城市介绍页视频 */
export const cityVideo: SiteVideo = video(41537, '城市印象 · 生态山城', '山区道路穿行于林海，呼应三明生态山城。');

/** 首页“城市印象”视频 */
export const homeVideo: SiteVideo = video(5009, '城市印象 · 三明山水', '碧水青山，呼应三明的生态底色。');
