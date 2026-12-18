// ~/ts-lab/src/post.ts
interface Post {
  id: number;
  caption: string;
  likeCount: number;
  tags: string[];
}

const tags: string[] = ['한강', '노을'];
tags.push('산책');

const post: Post = {
    id: 1,
    caption: '퇴근길에 본 노을',
    likeCount: 1240,
    tags,
  };

  console.log(
    `${post.id}번 게시물 . 좋아요 ${post.likeCount}개 . #${post.tags.join(' #')}`,
  );

  // 브라우저에 저장해 둔 글자를 다시 읽어 온 값 - 무엇이 들어 있는지 tsc 는 모른다.
  const saved = '{"id":2,"caption":"주말 산책","likeCount":"7"}';
  const data: unknown = JSON.parse(saved);

  // console.log(data.likeCount);

  // const loose = JSON.parse(saved);
  // console.log(loose.likeCount + 1);
  // console.log(loose.author.username);

  // 다른 곳에서 먼저 만들어 둔 객체 - 타입에 없는 likes 가 더 들어 있다.
  const draft = { 
    id: 2, 
    caption: '주말 산책', 
    likeCount: 7, 
    tags: ['산책'], 
    likes: 3 
  };
  const second: Post = draft;

  console.log(`${second.id}번 게시물 . 좋아요 ${second.likeCount}개`);
  console.log(draft.likes);

  // 저장해 둔 값에서 좋아요 수를 꺼낸다 - 모양이 다르면 0
  function likeCountOf(value: unknown) {
    if (typeof value !== 'object' || value === null) {
      return 0;
    }
    if (!('likeCount' in value)) {
      return 0;
    }
    if (typeof value.likeCount !== 'number') {
      return 0;
    }
    return value.likeCount;
  }

  console.log(likeCountOf(data) +1);
  console.log(likeCountOf(data));
  console.log(likeCountOf({ id: 3, likeCount: 52 }));
  console.log(likeCountOf('좋아요 7개'));

  const first = tags[0];
  if (first !== undefined) {
    console.log(`첫 태그 #${first} . ${first.length}글자`);
  }

  const loaded = data as Post;
  console.log(loaded.likeCount +1);

  // 저장해 둔 게시물 둘 - 둘째는 글과 태그가 빠진 채 저장됐다
  const savedCup: unknown = JSON.parse(
    '{"id":4,"caption":" 새로 산 컵 ","likeCount":52,"tags":["컵"]}',
    );
    const savedWalk: unknown = JSON.parse('{"id":5,"likeCount":7}');

    // 저장해 둔 값이 게시물인지 확인한다
    function isPost(value: unknown): value is Post {
      return (
        typeof value === 'object' &&
        value !== null &&
        'id' in value &&
        typeof value.id === 'number' &&
        'likeCount' in value &&
        typeof value.likeCount === 'number' &&
        'caption' in value &&
        typeof value.caption === 'string' &&
        'tags' in value &&
        Array.isArray(value.tags) &&
        value.tags.every((tag) => typeof tag === 'string')
      );
    } 

    // 저장해 둔 게시물 한 줄 - 게시물이 아니면 안내 문구
    function savedLine(value: unknown): string {
      if (!isPost(value)) return '저장한 게시물이 없어요';
      return `${value.id}번 게시물 . ${value.caption.trim()} . 좋아요 ${value.likeCount}개`;  
    }

    console.log(savedLine(savedCup));
    console.log(savedLine(savedWalk));
  

    // 저장해 둔 게시물 목록 - 둘째는 좋아요 수가 문자열로 저장됐다
    const savedList: unknown = JSON.parse(
      '[{"id":4,"caption":"새로 산 컵","likeCount":52,"tags":["컵"]},{"id":6,"caption":"비 오는 날","likeCount":"3","tags":[]}]',
    );

    // 목록에서 타입 가드를 통과한 것만 고른다 - 무엇을 고를지는 guard 가 정한다
    function listOf<T>(value: unknown, guard: (item: unknown) => item is T) : T[] {
      if (!Array.isArray(value)) return [];
      const items: unknown[] = value;
      return items.filter(guard);
    }

    const savedPosts = listOf(savedList, isPost);
    console.log(savedPosts.map((post) => `${post.caption} . 좋아요 ${post.likeCount + 1}개`).join('\n'));

    // 무엇이든 T 라고 믿는 가드 - 확인하는 것이 없다
    function isOf<T>(value: unknown): value is T {
      return typeof value === 'object' && value !== null;
    }

    const loose = listOf(savedList, isOf<Post>);
    console.log(loose.map((post) => `${post.caption} . 좋아요 ${post.likeCount + 1}개`).join('\n'));
