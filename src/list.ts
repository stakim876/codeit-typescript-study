// ~/ts-lab/src/list.ts
interface Post {
  id: number;
  caption: string;
  likeCount: number;  
}

interface PostComment {
  id: number;
  username: string;
  text: string;  
}

const posts: Post[] = [
  { id: 3, caption: '새로 산 컵', likeCount: 52 },
  { id: 1, caption: '퇴근길에 본 노을', likeCount: 1240 },  
];
const comments: PostComment[] = [
  { id: 7, username: 'minji', text: '노을 색이 정말 예뻐요' },
  { id: 8, username: 'jaehoon', text: '어디예요?' },  
];
const tags = ['한강', '노을', '산책'];

// 목록의 맨 앞 - 비어 있으면 undefined
function first<T>(list: T[]): T | undefined {
  return list[0];  
}

console.log(first(posts)?.caption.trim());
console.log(first<PostComment>(comments)?.text);
console.log(first<string>(tags));

// 목록에서 번호로 하나를 찾는다 - 없으면 undefined
function byId<T extends { id: number }>(list: T[], id: number): T | undefined {
  return list.find((item) => item.id === id);  
}

console.log(byId(posts, 1)?.caption);
console.log(byId(comments, 8)?.text);

// 목록에 든 개수 - 무엇의 목록이든 개수만 센다
function countText(list: unknown[]): string {
  return `${list.length}개`;
}

console.log(countText(posts), countText(tags));