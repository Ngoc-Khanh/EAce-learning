export interface IVerifyCertificateResponseDto {
  valid: boolean
  certificate: {
    code: string
    issuedAt: Date
    student: {
      firstName: string
      lastName: string
    }
    course: {
      title: string
      slug: string
    }
  } | null
}
