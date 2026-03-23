import Keycloak from 'next-auth/providers/keycloak'

export default () =>
  Keycloak({
    clientId: process.env.KEYCLOAK_ID!,
    clientSecret: process.env.KEYCLOAK_SECRET!,
    issuer: process.env.KEYCLOAK_ISSUER!,
  })
