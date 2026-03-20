import { config } from '../config/env'

const siteBase = config.sitePath

export const sitePaths = {
  home: siteBase,
  help: `${siteBase}/help`,
  rental: `${siteBase}/rental`,
  rentalReserve: `${siteBase}/rental/reserve`,
  authLogin: `${siteBase}/auth/login`,
  authRegister: `${siteBase}/auth/register`,
  loginRedirectParam(redirectTo: string) {
    return `${siteBase}/auth/login?redirect=${encodeURIComponent(redirectTo)}`
  },
} as const

