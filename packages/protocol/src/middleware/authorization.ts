import { HttpApiMiddleware } from "effect/unstable/httpapi"
import { UnauthorizedError } from "../errors"

export class Authorization extends HttpApiMiddleware.Service<Authorization>()("@gia-cli/HttpApiAuthorization", {
  error: UnauthorizedError,
}) {}
