import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = (await getCollection('writing')).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );

  return rss({
    title: 'Brown — 조합최적화 엔지니어',
    description:
      '물류·SCM 차량 배차, 프로세스 설계, MIP, 스케줄링 등 현실의 조합최적화 문제를 설계하고 구현하는 Brown의 기술 기록입니다.',
    site: context.site ?? 'https://drimdrim2002.github.io',
    customData: '<language>ko</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      link: `/writing/${post.id}/`,
      categories: post.data.tags,
    })),
  });
}
