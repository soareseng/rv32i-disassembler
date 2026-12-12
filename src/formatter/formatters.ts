import { Instruction } from '../core/instruction'

const formatRInstruction = (instruction: Instruction) => {
  const rInstruction = instruction.R
  if (!rInstruction)
    throw new Error(`[formatRInstruction] Invalid R-Type instruction: ${rInstruction}`)
  return `${rInstruction.mnemonic} x${rInstruction.rd}, x${rInstruction.rs1}, x${rInstruction.rs2}`
}

const instructionTypeToFormatterMap = {
  R: formatRInstruction,
} as const

export const formatInstruction = (instruction: Instruction): string => {
  const instructionType = instruction.instructionType
  const formatter =
    instructionTypeToFormatterMap[instructionType as keyof typeof instructionTypeToFormatterMap]

  if (!formatter) {
    throw new Error('[formatInstruction] Invalid instruction.')
  }

  return formatter(instruction)
}
