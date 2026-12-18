// ~/ts-lab/src/video.ts
// 동영상 길이 - 초를 숫자로 받기도 하고 '1:05'처럼 이미 바꾼 글자로 받기도 한다.
function durationLabel(duration: number | string) {
  if (typeof duration === 'string') {
    return duration;
  }  
  const minutes = Math.floor(duration / 60);
  const seconds = duration % 60;
  return seconds < 10 ? `${minutes}:0${seconds}` : `${minutes}:${seconds}`;
}

console.log(durationLabel(65));
console.log(durationLabel(754));
console.log(durationLabel('1:05'));