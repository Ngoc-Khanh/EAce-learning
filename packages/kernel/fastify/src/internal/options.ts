export interface IMultipartOptions {
  limits?: {
    fileSize?: number
  }
}

export const DefaultMultipartOptions: IMultipartOptions = {}

export interface IQueryStringOptions {}

export const DefaultQueryStringOptions: IQueryStringOptions = {}

export interface IFastifyOptions {
  multipart?: true | IMultipartOptions
  queryString?: true | IQueryStringOptions
}
