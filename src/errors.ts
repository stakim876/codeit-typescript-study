// ~/ts-lab/src/errors.ts
// 에러 코드마다 사람이 읽을 문장 - 수업 서버의 errors.js 에서 셋만 가져왔다
const MESSAGES = {
  VALIDATION_FAILED: '보낸 내용이 규칙에 안 맞아요',
  LOGIN_REQUIRED: '로그인이 필요해요',
  POST_NOT_FOUND: '그런 게시물은 없어요',
  USER_NOT_FOUND: '그런 사용자는 없어요', // p4-07: 사용자 없음 메시지 추가
};

// p4-07: 코드를 하나씩 적지 않고 MESSAGES 의 키를 에러 코드로 쓴다
// 에러 코드 - MESSAGES 의 키
type ErrorCode = keyof typeof MESSAGES;

export class HttpError extends Error {
  status: number;
  code: ErrorCode;
  
  constructor(status: number, code: ErrorCode) {
    super(MESSAGES[code]);
    this.status = status;
    this.code = code;
  }

  // 응답 본문의 error 에 담을 값
  toBody() {
    return { code: this.code, message: this.message };
  }
}

export class NotFoundError extends HttpError {
  constructor(code: ErrorCode) {
    super(404, code);
  }  
}

// 검사를 통과하지 못한 필드의 이름을 details 에 담는다
export class BadRequestError extends HttpError {
  details: string[];
  
  constructor(code: ErrorCode, details: string[]) {
    super(400, code);
    this.details = details;
  }

  // 검사에 걸린 필드까지 함께 담는다
  override toBody() {
    return { ...super.toBody(), details: this.details }; 
  }
}

// 에러 미들웨어가 하는 일 - 어떤 에러든 상태 코드와 응답 본문으로 바꾼다
function toResponse(error: unknown) {
  if (error instanceof HttpError) {
    return { status: error.status, body: { error: error.toBody() } };
  }   
  return { 
    status: 500, 
    body: { 
      error: { code: 'INTERNAL_ERROR', message: '서버에서 문제가 생겼어요' },
    }, 
  };
}

const responses = [
  toResponse(new NotFoundError('POST_NOT_FOUND')),
  toResponse(
    new BadRequestError('VALIDATION_FAILED', ['caption', 'imageUrls'])
  ),
  toResponse(new Error('데이터베이스 연결이 끊겼어요')),  
];
for (const response of responses) {
  console.log(response.status, JSON.stringify(response.body)); 
}

// p4-07: 추가한 USER_NOT_FOUND 도 404 로 내려간다
const noUser = new NotFoundError('USER_NOT_FOUND');
console.log(noUser.status, noUser.code, noUser.message);
