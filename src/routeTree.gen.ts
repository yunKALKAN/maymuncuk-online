/* eslint-disable */

// @ts-nocheck

import { Route as rootRouteImport } from './routes/__root'
import { Route as IndexRouteImport } from './routes/index'
import { Route as IsletmeRouteImport } from './routes/isletme'
import { Route as LoginRouteImport } from './routes/login'
import { Route as MarkaRouteImport } from './routes/marka'
import { Route as MuazzamRouteImport } from './routes/muazzam'
import { Route as PanelRouteImport } from './routes/panel'
import { Route as ApiAuthSplatRouteImport } from './routes/api/auth/$'
import { Route as ApiMiosHandoffRouteImport } from './routes/api/mios/handoff'

const IndexRoute = IndexRouteImport.update({ id: '/', path: '/', getParentRoute: () => rootRouteImport } as any)
const IsletmeRoute = IsletmeRouteImport.update({ id: '/isletme', path: '/isletme', getParentRoute: () => rootRouteImport } as any)
const LoginRoute = LoginRouteImport.update({ id: '/login', path: '/login', getParentRoute: () => rootRouteImport } as any)
const MarkaRoute = MarkaRouteImport.update({ id: '/marka', path: '/marka', getParentRoute: () => rootRouteImport } as any)
const MuazzamRoute = MuazzamRouteImport.update({ id: '/muazzam', path: '/muazzam', getParentRoute: () => rootRouteImport } as any)
const PanelRoute = PanelRouteImport.update({ id: '/panel', path: '/panel', getParentRoute: () => rootRouteImport } as any)
const ApiAuthSplatRoute = ApiAuthSplatRouteImport.update({ id: '/api/auth/$', path: '/api/auth/$', getParentRoute: () => rootRouteImport } as any)
const ApiMiosHandoffRoute = ApiMiosHandoffRouteImport.update({ id: '/api/mios/handoff', path: '/api/mios/handoff', getParentRoute: () => rootRouteImport } as any)

export interface FileRoutesByFullPath {
  '/': typeof IndexRoute
  '/isletme': typeof IsletmeRoute
  '/login': typeof LoginRoute
  '/marka': typeof MarkaRoute
  '/muazzam': typeof MuazzamRoute
  '/panel': typeof PanelRoute
  '/api/auth/$': typeof ApiAuthSplatRoute
  '/api/mios/handoff': typeof ApiMiosHandoffRoute
}
export interface FileRoutesByTo {
  '/': typeof IndexRoute
  '/isletme': typeof IsletmeRoute
  '/login': typeof LoginRoute
  '/marka': typeof MarkaRoute
  '/muazzam': typeof MuazzamRoute
  '/panel': typeof PanelRoute
  '/api/auth/$': typeof ApiAuthSplatRoute
  '/api/mios/handoff': typeof ApiMiosHandoffRoute
}
export interface FileRoutesById {
  __root__: typeof rootRouteImport
  '/': typeof IndexRoute
  '/isletme': typeof IsletmeRoute
  '/login': typeof LoginRoute
  '/marka': typeof MarkaRoute
  '/muazzam': typeof MuazzamRoute
  '/panel': typeof PanelRoute
  '/api/auth/$': typeof ApiAuthSplatRoute
  '/api/mios/handoff': typeof ApiMiosHandoffRoute
}
export interface FileRouteTypes {
  fileRoutesByFullPath: FileRoutesByFullPath
  fullPaths: '/' | '/isletme' | '/login' | '/marka' | '/muazzam' | '/panel' | '/api/auth/$' | '/api/mios/handoff'
  fileRoutesByTo: FileRoutesByTo
  to: '/' | '/isletme' | '/login' | '/marka' | '/muazzam' | '/panel' | '/api/auth/$' | '/api/mios/handoff'
  id: '__root__' | '/' | '/isletme' | '/login' | '/marka' | '/muazzam' | '/panel' | '/api/auth/$' | '/api/mios/handoff'
  fileRoutesById: FileRoutesById
}
export interface RootRouteChildren {
  IndexRoute: typeof IndexRoute
  IsletmeRoute: typeof IsletmeRoute
  LoginRoute: typeof LoginRoute
  MarkaRoute: typeof MarkaRoute
  MuazzamRoute: typeof MuazzamRoute
  PanelRoute: typeof PanelRoute
  ApiAuthSplatRoute: typeof ApiAuthSplatRoute
  ApiMiosHandoffRoute: typeof ApiMiosHandoffRoute
}

declare module '@tanstack/react-router' {
  interface FileRoutesByPath {
    '/muazzam': {
      id: '/muazzam'
      path: '/muazzam'
      fullPath: '/muazzam'
      preLoaderRoute: typeof MuazzamRouteImport
      parentRoute: typeof rootRouteImport
    }
  }
}

const rootRouteChildren: RootRouteChildren = {
  IndexRoute,
  IsletmeRoute,
  LoginRoute,
  MarkaRoute,
  MuazzamRoute,
  PanelRoute,
  ApiAuthSplatRoute,
  ApiMiosHandoffRoute,
}
export const routeTree = rootRouteImport._addFileChildren(rootRouteChildren)._addFileTypes<FileRouteTypes>()

import type { getRouter } from './router.tsx'
import type { createStart } from '@tanstack/react-start'
declare module '@tanstack/react-start' {
  interface Register {
    ssr: true
    router: Awaited<ReturnType<typeof getRouter>>
  }
}
