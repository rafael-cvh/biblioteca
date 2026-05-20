/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { controllers } from '#generated/controllers'
import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

router.get('/', () => {
  return { hello: 'world' }
})

router.group(() => {
  router
    .group(() => {
      router.post('signup', [controllers.NewAccount, 'store'])
      router.post('login', [controllers.AccessTokens, 'store'])
    })
    .prefix('auth')
    .as('auth')

  router
    .group(() => {
      router.get('profile', [controllers.Profile, 'show'])
      router.post('logout', [controllers.AccessTokens, 'destroy'])
    })
    .prefix('account')
    .as('profile')
    .use(middleware.auth())
})

router
  .group(() => {
    router.get('/books', [controllers.Books, 'index'])
    router.get('/books/:id', [controllers.Books, 'show'])
    router.delete('/books/:id', [controllers.Books, 'destroy'])
    router.post('/books/', [controllers.Books, 'store'])
    router.post('/books/:id', [controllers.Books, 'update'])
  })
  .use(middleware.auth())
