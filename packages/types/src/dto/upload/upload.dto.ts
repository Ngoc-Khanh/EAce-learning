export interface IUploadResponseDto {
  url: string
  publicId: string
  resourceType: string
  format: string
  width?: number
  height?: number
  duration?: number
  bytes: number
}
