import { decodeRInstruction } from '../decoder/decode_r'

const opcodeToDecoder = {
  0x33: decodeRInstruction,
} as const

export const getDecoder = (opcode: number) => {
  const decoder = opcodeToDecoder[opcode as keyof typeof opcodeToDecoder]

  if (!decoder) {
    throw new Error('Unsupported instruction')
  }

  return decoder
}
