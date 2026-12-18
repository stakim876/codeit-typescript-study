// ~/ts-lab/src/profile.ts
const username: string = 'jaehoon';
let followerCount: number = 1240;
let isPrivate: boolean = false;

followerCount = followerCount + 1;

console.log(`${username} . 팔로워 ${followerCount}명 . 비공개 ${isPrivate}`);

// let postCount = 42;

// let bio: string;
// console.log(bio);

// 소개 글이 없는 사람도 있다.
function bioLine(bio: string | null) {
  
  // return bio.length;
  return `소개 . ${bio ?? '아직 소개 글이 없어요'}`;  
}

console.log(bioLine('노을 사진을 모아요'));
console.log(bioLine(null));
// console.log(bioLine(undefined));

// 소개 글의 글자 수 - 소개 글이 없으면 0
function bioLength(bio: string | null) {
  if (bio === null) {
    return 0;
  }  
  return bio.length;
}

console.log(bioLength('노을 사진을 모아요'));
console.log(bioLength(null));