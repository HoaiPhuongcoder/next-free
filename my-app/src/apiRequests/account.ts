import http from "@/lib/http";
import { AccountResType } from "@/schemaValidations/account.schema";

const accountApiRequest = {
  me: (sessionToken: string) =>
    http.get<AccountResType>("/account/me", {
      headers: {
        Cookie: `sessionToken=${sessionToken}`,
      },
    }),
  meClient: () => http.get<AccountResType>("account/me"),
};

export default accountApiRequest;
