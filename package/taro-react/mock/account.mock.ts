import type { MockItem } from "./type";

const accountMock: MockItem = {
  "POST /api/auth/login": async (body: Record<string, any>) => {
    return {
      code: 200,
      message: "成功",
      data: {
        account: `user ${body.account}`,
        nickname: `探索者 ${body.account}`,
        token: `mock-token-${body.account}`,
      },
    };
  },
};

export default accountMock;
