// ~/ts-lab/src/post.ts
type Post = { id: number; caption: string; likeCount: number; tags: string[] };

const tags: string[] = ['한강', '노을'];
tags.push('산책');

const post: Post = 
  {
    id: 1,
    caption: '퇴근길에 본 노을',
    likeCount: 1240,
    tags,
  };

  const saved = '{"id":2,"caption":"주말 산책","likeCount":"7"}';
  const data: unknown = JSON.parse(saved);

  // console.log(data.likeCount);

  // const loose = JSON.parse(saved);
  // console.log(loose.likeCount + 1);
  // console.log(loose.author.username);

  // 다른 곳에서 먼저 만들어 둔 객체 - 타입에 없는 likes 가 더 들어 있다.
  const draft = { id: 2, caption: '주말 산책', likeCount: 7, tags: ['산책'], likes: 3 };
  const second: Post = draft;

  console.log(`${second.id}번 게시물 . 좋아요 ${second.likeCount}개`);
  console.log(draft.likes);