// ~/ts-lab/src/upload.ts
// 새 게시물을 올릴 때 보내는 값 - 위치는 적지 않아도 된다
type NewPost = {
  caption: string;
  location?: string;  
}

const sunset: NewPost = {
  caption: '퇴근길에 본 노을',
  location: '서울 한강공원',  
};
const cup: NewPost = { caption: '새로 산 컵' };

// 올리기 전에 보여 주는 한 줄 - 위치가 있으면 붙인다
function uploadLine(post: NewPost): string {
  if (post.location === undefined) return post.caption;
  return `${post.caption} . ${post.location}`;  
} 

console.log(uploadLine(sunset));
console.log(uploadLine(cup));

// 글쓰기 화면에서 받은 값으로 보낼 값을 만든다 - 위치 칸은 비워 둘 수 있다
function fromForm(caption: string, location?: string): NewPost {
  if (location === undefined) return { caption };
  return { caption, location };  
}

console.log(uploadLine(fromForm('주말 산책')));
console.log('location' in cup, 'location' in fromForm('주말 산책'));

