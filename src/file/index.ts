import { open } from 'node:fs/promises'

const INSTRUCTION_LENGTH = 32

export const readInstructionFromFile = async (
  filePath: string,
  offset: number,
): Promise<Buffer> => {
  const fileHandle = await open(filePath, 'r')
  try {
    const buffer = Buffer.alloc(INSTRUCTION_LENGTH)
    const { bytesRead } = await fileHandle.read(buffer, 0, INSTRUCTION_LENGTH, offset)
    return buffer.subarray(0, bytesRead)
  } finally {
    await fileHandle.close()
  }
}

export const writeInstructionToFile = async (
  fileName: string = 'out.s',
  content: string,
  position: number,
) => {
  const fileHandle = await open(`./out/${fileName}.s`, 'r+')
  try {
    await fileHandle.write(content, position, 'utf-8')
  } finally {
    await fileHandle.close()
  }
}
