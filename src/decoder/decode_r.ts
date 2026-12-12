import { Instruction, InstructionType } from '../core/instruction'

export interface RInstruction {
  mnemonic: string
  rd: number
  funct3: number
  rs1: number
  rs2: number
  funct7: number
}

const functToMnemonicMapper = {
  0x0: (funct7: number) =>
    [0x0, 0x20].includes(funct7)
      ? funct7 === 0x0
        ? 'add'
        : 'sub'
      : (() => {
          throw new Error(`[functToMnemonicMapper] Invalid funct7. Got ${funct7}`)
        })(),
  0x1: 'sll',
  0x2: 'slt',
  0x3: 'sltu',
  0x4: 'xor',
  0x5: (funct7: number) =>
    [0x0, 0x20].includes(funct7)
      ? funct7 === 0x0
        ? 'srl'
        : 'sra'
      : (() => {
          throw new Error(`[functToMnemonicMapper] Invalid funct7. Got ${funct7}`)
        })(),
  0x6: 'or',
  0x7: 'and',
}

const funcsToMnemonic = (funct3: number, funct7: number): string => {
  const mnemonic = functToMnemonicMapper[funct3 as keyof typeof functToMnemonicMapper]
  if (!mnemonic) throw new Error(`Unknown funct3: ${funct3}`)
  return typeof mnemonic === 'function' ? mnemonic(funct7) : mnemonic
}

export const decodeRInstruction = (instruction: number): Instruction => {
  const rd = (instruction >>> 7) & 0x1f
  const funct3 = (instruction >>> 12) & 0x07
  const rs1 = (instruction >>> 15) & 0x1f
  const rs2 = (instruction >>> 20) & 0x1f
  const funct7 = (instruction >>> 25) & 0x7f
  return {
    R: {
      mnemonic: funcsToMnemonic(funct3, funct7),
      rd,
      funct3,
      rs1,
      rs2,
      funct7,
    },
    instructionType: InstructionType.R,
  }
}
