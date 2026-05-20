/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    newAccount: {
      store: typeof routes['auth.new_account.store']
    }
    accessTokens: {
      store: typeof routes['auth.access_tokens.store']
    }
  }
  profile: {
    profile: {
      show: typeof routes['profile.profile.show']
    }
    accessTokens: {
      destroy: typeof routes['profile.access_tokens.destroy']
    }
  }
  books: {
    index: typeof routes['books.index']
    show: typeof routes['books.show']
    destroy: typeof routes['books.destroy']
    store: typeof routes['books.store']
    update: typeof routes['books.update']
  }
}
