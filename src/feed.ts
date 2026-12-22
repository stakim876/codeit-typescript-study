// ~/ts-lab/src/feed.ts
interface Post {
  id: number;
  caption: string;
  likeCount: number;
}
interface WithAuthor {
  author: { username: string };
}

// 피드에 보여 줄 게시물 - 게시물이면서 작성자도 있다.
interface FeedPost extends Post, WithAuthor {}

const item: FeedPost = {
  id: 3,
  caption: '새로 산 컵',
  likeCount: 52,
  author: { username: 'minji' },  
};

console.log(
  `@${item.author.username} . ${item.caption} . 좋아요 ${item.likeCount}개`,  
);

// function captionOf(post: Post | WithAuthor) {
//   return post.caption;
// }

type Impossible = string & number;
// const value: Impossible = 1;

// 피드에 보여 줄 글 - 게시물이면 글을, 작성자만 있는 값이면 누구의 게시물인지를
function captionOf(post: Post | WithAuthor) {
  if ('caption' in post) {
    return post.caption;
  }
  return `@${post.author.username}의 게시물`;
}

console.log(captionOf(item));
console.log(captionOf({ author: { username: 'hana' } }));

// p4-07: number 인 likeCount 를 빼야 '숨김'으로 다시 선언할 수 있다
// 좋아요 수를 숨긴 게시물 - 숫자 대신 '숨김'
interface HiddenPost extends Omit<Post, 'likeCount'> {
  likeCount: '숨김';
}

const secret: HiddenPost = {
  id: 6,
  caption: '나만 아는 노을 맛집',
  likeCount: '숨김',
};
