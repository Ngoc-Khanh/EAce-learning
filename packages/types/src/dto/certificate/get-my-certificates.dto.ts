export interface IGetMyCertificatesResponseDto {
  certificates: {
    globalId: string
    code: string
    issuedAt: Date
    course: {
      globalId: string
      title: string
      slug: string
    }
  }[]
}
