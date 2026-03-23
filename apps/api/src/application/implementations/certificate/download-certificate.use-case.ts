import { Inject, Injectable } from '@nestjs/common'
import { join } from 'path'
import {
  IDownloadCertificateCommand,
  IDownloadCertificateResult,
  IDownloadCertificateUseCase,
} from 'src/application/contracts/certificate'
import { IConfig } from 'src/domain/ports/config'
import { CertificateNotFoundException } from 'src/domain/exceptions'
import { ICertificateRepository } from 'src/domain/ports/repositories'
import PDFDocument = require('pdfkit')

@Injectable()
export class DownloadCertificateUseCase implements IDownloadCertificateUseCase {
  public constructor(
    @Inject(ICertificateRepository)
    private readonly certificateRepository: ICertificateRepository,
    @Inject(IConfig)
    private readonly config: IConfig
  ) {}

  public async handle(
    command: IDownloadCertificateCommand
  ): Promise<IDownloadCertificateResult> {
    const certificate = await this.certificateRepository.findOne({
      where: { code: command.code },
      relations: ['user', 'course'],
    })
    if (!certificate) throw new CertificateNotFoundException(command.code)

    const studentName = `${certificate.user.firstName} ${certificate.user.lastName}`
    const courseTitle = certificate.course.title
    const issuedDate = new Date(certificate.issuedAt).toLocaleDateString(
      'vi-VN',
      { year: 'numeric', month: 'long', day: 'numeric' }
    )
    const code = certificate.code

    const verifyUrl = `${this.config.app.frontendUrl}/apps/certificates/verify?code=${code}`

    const pdfBuffer = await this.generatePdf(
      studentName,
      courseTitle,
      issuedDate,
      code,
      verifyUrl
    )

    return {
      pdfBuffer,
      fileName: `certificate-${code}.pdf`,
    }
  }

  private generatePdf(
    studentName: string,
    courseTitle: string,
    issuedDate: string,
    code: string,
    verifyUrl: string
  ): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const doc = new PDFDocument({
        size: 'A4',
        layout: 'landscape',
        margins: { top: 50, bottom: 50, left: 60, right: 60 },
      })

      const chunks: Buffer[] = []
      doc.on('data', (chunk: Buffer) => chunks.push(chunk))
      doc.on('end', () => resolve(Buffer.concat(chunks)))
      doc.on('error', reject)

      // Register fonts that support Vietnamese
      const fontsDir = join(__dirname, '..', '..', '..', 'assets', 'fonts')
      doc.registerFont('Roboto', join(fontsDir, 'Roboto-Regular.ttf'))
      doc.registerFont('Roboto-Bold', join(fontsDir, 'Roboto-Bold.ttf'))

      const width = doc.page.width
      const height = doc.page.height

      // ── Background border ──
      doc
        .roundedRect(30, 30, width - 60, height - 60, 12)
        .lineWidth(2)
        .strokeColor('#2563eb')
        .stroke()

      // Inner border
      doc
        .roundedRect(40, 40, width - 80, height - 80, 8)
        .lineWidth(0.5)
        .strokeColor('#93c5fd')
        .stroke()

      // ── Header ──
      doc
        .fontSize(14)
        .fillColor('#6b7280')
        .font('Roboto')
        .text('EACE LEARNING PLATFORM', 0, 70, {
          align: 'center',
          width,
        })

      doc
        .fontSize(36)
        .fillColor('#1e3a5f')
        .font('Roboto-Bold')
        .text('CERTIFICATE', 0, 100, {
          align: 'center',
          width,
        })

      doc
        .fontSize(16)
        .fillColor('#6b7280')
        .font('Roboto')
        .text('OF COMPLETION', 0, 145, {
          align: 'center',
          width,
        })

      // ── Decorative line ──
      const lineY = 180
      const lineMargin = 200
      doc
        .moveTo(lineMargin, lineY)
        .lineTo(width - lineMargin, lineY)
        .lineWidth(1)
        .strokeColor('#2563eb')
        .stroke()

      // ── "This is to certify that" ──
      doc
        .fontSize(13)
        .fillColor('#6b7280')
        .font('Roboto')
        .text('This is to certify that', 0, 200, {
          align: 'center',
          width,
        })

      // ── Student name ──
      doc
        .fontSize(30)
        .fillColor('#1e3a5f')
        .font('Roboto-Bold')
        .text(studentName, 0, 230, {
          align: 'center',
          width,
        })

      // ── Underline under name ──
      const nameWidth = doc.widthOfString(studentName)
      const nameX = (width - nameWidth) / 2
      doc
        .moveTo(nameX, 268)
        .lineTo(nameX + nameWidth, 268)
        .lineWidth(0.5)
        .strokeColor('#93c5fd')
        .stroke()

      // ── "has successfully completed the course" ──
      doc
        .fontSize(13)
        .fillColor('#6b7280')
        .font('Roboto')
        .text('has successfully completed the course', 0, 285, {
          align: 'center',
          width,
        })

      // ── Course title ──
      doc
        .fontSize(22)
        .fillColor('#2563eb')
        .font('Roboto-Bold')
        .text(courseTitle, 80, 315, {
          align: 'center',
          width: width - 160,
        })

      // ── Footer section ──
      const footerY = 410

      // Date
      doc
        .fontSize(11)
        .fillColor('#6b7280')
        .font('Roboto')
        .text('Date of Issue', 120, footerY, { align: 'left' })
      doc
        .fontSize(13)
        .fillColor('#1e3a5f')
        .font('Roboto-Bold')
        .text(issuedDate, 120, footerY + 18, { align: 'left' })

      // Certificate code
      doc
        .fontSize(11)
        .fillColor('#6b7280')
        .font('Roboto')
        .text('Certificate Code', width - 300, footerY, {
          align: 'right',
          width: 180,
        })
      doc
        .fontSize(13)
        .fillColor('#1e3a5f')
        .font('Roboto-Bold')
        .text(code, width - 300, footerY + 18, {
          align: 'right',
          width: 180,
        })

      // ── Bottom decorative line ──
      doc
        .moveTo(lineMargin, footerY + 55)
        .lineTo(width - lineMargin, footerY + 55)
        .lineWidth(1)
        .strokeColor('#2563eb')
        .stroke()

      // ── Verify URL ──
      doc
        .fontSize(9)
        .fillColor('#9ca3af')
        .font('Roboto')
        .text(
          `Verify this certificate at: ${verifyUrl}`,
          0,
          footerY + 70,
          { align: 'center', width }
        )

      doc.end()
    })
  }
}
