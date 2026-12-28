import { apiClient, type ApiClient } from "./client.ts"
import { createResourceService } from "./resource.ts"
import type { User, UserPatch, UserWrite } from "./types.ts"

export function createUsersService(client: ApiClient) {
  return createResourceService<User, UserWrite, UserWrite, UserPatch>(client, "/api/v1/users")
}

export const usersService = createUsersService(apiClient)
