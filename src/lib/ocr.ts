import Tesseract from 'tesseract.js'

export async function extractTextFromImage(imageBuffer: Buffer): Promise<string> {
  try {
    const result = await Tesseract.recognize(imageBuffer, 'eng+chi_sim', {
      logger: (m) => console.log('OCR Progress:', m),
    })
    return result.data.text
  } catch (error) {
    console.error('OCR Error:', error)
    throw new Error('Failed to extract text from image')
  }
}
