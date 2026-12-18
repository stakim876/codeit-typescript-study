// ~/ts-lab/src/load.ts
// 브라우저에 저장해 둔 게시물 - 끝의 } 가 빠진 채 저장됐다.
const saved = '{"id":2,"caption":"주말 산책"';

try {
   const data: unknown = JSON.parse(saved);
   console.log(data); 
} catch (error) {
   if (error instanceof Error) {
     console.log(`저장해 둔 게시물을 읽지 못했어요 . ${error.message}`);   
   } else {
     console.log('저장해 둔 게시물을 읽지 못했어요');
   }
}
