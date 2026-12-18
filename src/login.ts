// ~/ts-lab/src/login.js
const PHONE = /^010-?\d{4}-?\d{4}$/;

const digitsOnly = (phone: string) => phone.replaceAll('-', '');

// 로그인 칸에 적은 값으로 찾을 조건 - 값의 모양을 보고 어느 컬럼에서 찾을지 고른다.
function loginWhere(loginId: string) {
  if (loginId.includes('@')) return { email: loginId };
  if (PHONE.test(loginId)) return { phone: digitsOnly(loginId) };
  return { username: loginId };   
}

console.log(loginWhere('sujin@example.com'));
console.log(loginWhere('010-1234-5678'));
console.log(loginWhere('jaehoon'));
// console.log(loginWhere(01012345678));