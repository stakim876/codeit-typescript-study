// ~/ts-lab/src/page.ts
interface Post {
  id: number;
  caption: string;
  likeCount: number;  
}

interface Notice {
  id: number;
  username: string;
  postId: number;  
}

// 목록 API 가 돌려주는 한 페이지 - 게시물 목록과 알림 목록
interface Page<T> {
  items: T[];
  hasNext: boolean;
  nextCursor: string | null;   
}




const postPage: Page<Post> = {
  items: [
    { id: 3, caption: '새로 산 컵', likeCount: 52 },
    { id: 1, caption: '퇴근길에 본 노을', likeCount: 1240 },
  ],
  hasNext: true,
  nextCursor: 'eyJpZCI6MX0',  
};

const noticePage: Page<Notice> = {
  items: [{ id: 21, username: 'minji', postId: 3 }],
  hasNext: false,
  nextCursor: null,
};

console.log(
  `게시물 ${postPage.items.length}개 . 다음 커서 ${postPage.nextCursor}`,  
);
console.log(
  `알림 ${noticePage.items.length}개 . 다음 커서 ${noticePage.nextCursor}`,  
);


// 한 페이지의 맨 앞 - 비어 있으면 undefined
function firstOf<T>(page: Page<T>): T | undefined {
  return page.items[0];  
}

console.log(firstOf(postPage)?.caption);
console.log(firstOf(noticePage)?.username);

// 새 주소의 응답 본문 - 성공하면 data 에 값을 담는다
interface ApiResponse<T> {
  data: T;  
}

const body: ApiResponse<Page<Post>> = { data: postPage };

console.log(firstOf(body.data)?.likeCount);