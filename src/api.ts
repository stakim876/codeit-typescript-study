// ~/ts-lab/src/api.ts
interface Post {
  id: number;
  caption: string;
  likeCount: number;  
}

// ms 만큼 기다린다 - 서버에 다녀오는 시간 대신
function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));  
}

// 피드 게시물을 받아 온다 - 지금은 0.1초 기다렸다가 정해 둔 목록을 돌려준다
async function loadPosts(): Promise<Post[]> {
  await wait(100);
  return [ 
   { id: 3, caption: '새로 산 컵', likeCount: 52 },
   { id: 1, caption: '퇴근길에 본 노을', likeCount: 1240 }, 
  ];  
}

const loaded = await loadPosts();
console.log(loaded.map((post) => post.caption).join(' . '));

const pending = await loadPosts();
console.log(pending.length);