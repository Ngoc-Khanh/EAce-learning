import { Controller } from '@nestjs/common'
import { ApiTags } from '@nestjs/swagger'

@ApiTags('Samples')
@Controller('/api/eace-learning/samples')
export class SampleController {
  constructor() {}
}
