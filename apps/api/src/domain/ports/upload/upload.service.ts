export enum UploadResourceTypes {
  IMAGE = 'image',
  VIDEO = 'video',
}

export interface IUploadResult {
  url: string
  publicId: string
  resourceType: string
  format: string
  width?: number
  height?: number
  duration?: number // video duration in seconds
  bytes: number
}

export interface IUploadService {
  upload(
    fileBuffer: Buffer,
    options: {
      folder: string
      resourceType: UploadResourceTypes
      fileName?: string
    }
  ): Promise<IUploadResult>

  delete(publicId: string, resourceType?: UploadResourceTypes): Promise<void>
}

export const IUploadService = Symbol('IUploadService')
