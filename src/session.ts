// ~/ts-lab/src/session.ts
// 로그인 하나 - 쿠키에는 비밀값이 가고, 서버는 그 비밀값의 해시만 들고 있다
class LoginSession {
  readonly id: number;
  readonly userId: number;
  #secretHash: string;
  protected createdAt: string;
  
  constructor(
    id: number,
    userId: number,
    secretHash: string,
    createdAt: string,
  ) {
    this.id = id;
    this.userId = userId;
    this.#secretHash = secretHash;
    this.createdAt = createdAt;
  }

  // 쿠키로 받은 비밀값의 해시가 맞는지
  matches(hash: string) {
    return this.#secretHash === hash;
  }
}

// 관리자의 로그인 - 언제 로그인했는지를 함께 보여 준다
class AdminSession extends LoginSession {
  label() {
    return `관리자 ${this.userId} · ${this.createdAt}`;
  }  
}

const session = new LoginSession(
  12,
  1,
  '5e884898da',  
  '2026-11-28T09:00:00.000Z',
);
console.log(session.matches('5e884898da'));

const admin = new AdminSession(13, 2, 'a665a45920', '2026-11-28T09:30:00.000Z');
console.log(admin.label());

console.log(session);
console.log(JSON.stringify(session));
// console.log(session['#secretHash']);
// console.log(session.#secretHash);