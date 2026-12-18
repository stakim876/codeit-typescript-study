// ~/ts-lab/src/ids.ts
// 사용자 번호와 게시물 번호 - 둘 다 숫자지만 섞이면 안 된다.
type UserId = number & { brand: 'UserId' };
type PostId = number & { brand: 'PostId' };

function followUser(userId: UserId) {
  return `${userId}번 사용자를 팔로우해요`;   
}

const userId = 7 as UserId;
const postId = 26 as PostId;

console.log(followUser(userId));
// console.log(followUser(26));