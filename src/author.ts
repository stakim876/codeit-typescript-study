// ~/ts-lab/src/author.ts
type Author = { username: string };

function mention(author: Author) {
  return `@${author.username}`;  
}

// 서버에서 받은 사용자 . 댓글 - 둘 다 Author 라고 적은 적이 없다.
const me = { id: 7, username: 'jaehoon', name: '김재훈', followerCount: 1240 };
const comment = { id: 31, username: 'minji', text: '노을 색이 정말 예뻐요' };

console.log(mention(me));
console.log(mention(comment));
const user = { username: 'seungwoo', name: '이승우' };
console.log(mention(user));

const guest = { name: '손님' };
// console.log(mention(guest));