import vine from '@vinejs/vine'
export const createBookValidator = vine.create({
  titulo: vine.string(),
  autor: vine.string().optional(),
  genero: vine.string().optional(),
  anoPublicacao: vine.string(),
  statusLeitura: vine.string(),
})

export const updateBookValidator = vine.create({
  titulo: vine.string().optional(),
  autor: vine.string().optional(),
  genero: vine.string().optional(),
  anoPublicacao: vine.string().optional(),
  statusLeitura: vine.string().optional(),
})
