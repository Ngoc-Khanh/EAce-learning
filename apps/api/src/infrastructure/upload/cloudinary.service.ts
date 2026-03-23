import { Inject, Injectable } from '@nestjs/common'
import { v2 as cloudinary, UploadApiOptions } from 'cloudinary'
import { IConfig } from 'src/domain/ports/config'
import {
  IUploadResult,
  IUploadService,
  UploadResourceTypes,
} from 'src/domain/ports/upload'

@Injectable()
export class CloudinaryService implements IUploadService {
  public constructor(
    @Inject(IConfig)
    private readonly config: IConfig
  ) {
    const uri = new URL(this.config.cloudinary.default)
    cloudinary.config({
      cloud_name: uri.host,
      api_key: uri.username,
      api_secret: uri.password,
    })
  }

  public async upload(
    fileBuffer: Buffer,
    options: {
      folder: string
      resourceType: UploadResourceTypes
      fileName?: string
    }
  ): Promise<IUploadResult> {
    return new Promise((resolve, reject) => {
      const uploadOptions: UploadApiOptions = {
        folder: `eace-learning/${options.folder}`,
        resource_type: options.resourceType,
      }

      if (options.fileName) uploadOptions.public_id = options.fileName

      // ¬ideo-specific: generate thumbnails, limit size
      if (options.resourceType === UploadResourceTypes.VIDEO) {
        uploadOptions.eager = [
          { width: 1280, height: 720, crop: 'limit', format: 'mp4' },
        ]
        uploadOptions.eager_async = true
      }

      const uploadStream = cloudinary.uploader.upload_stream(
        uploadOptions,
        (error, result) => {
          if (error) return reject(error)
          if (!result) return reject(new Error('Upload failed'))

          resolve({
            url: result.secure_url,
            publicId: result.public_id,
            resourceType: result.resource_type,
            format: result.format,
            width: result.width,
            height: result.height,
            duration: result.duration,
            bytes: result.bytes,
          })
        }
      )

      uploadStream.end(fileBuffer)
    })
  }

  public async delete(
    publicId: string,
    resourceType: UploadResourceTypes = UploadResourceTypes.IMAGE
  ): Promise<void> {
    await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
    })
  }
}
