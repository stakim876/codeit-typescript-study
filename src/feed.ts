// ~/ts-lab/src/feed.ts
type Post = { id: number; caption: string; likeCount: number };
type withAuthor = { author: { username: string } };

// 피드에 보여 줄 게시물 - 게시물이면서 작성자도 있다.
type FeedPost = Post & withAuthor;

const item: FeedPost = {
  id: 3,
  caption: '새로 산 컵',
  likeCount: 52,
  author: { username: 'minji' },  
};

console.log(
  `@${item.author.username} . ${item.caption} . 좋아요 ${item.likeCount}개`,  
);

// function captionOf(post: Post | withAuthor) {
//   return post.caption;
// }

type Impossible = string & number;
const value: Impossible = 1;