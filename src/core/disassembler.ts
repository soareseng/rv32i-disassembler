import { extractOpcode, parseInstruction } from './instruction'
import { formatInstruction } from '../formatter/formatters'
import { getDecoder } from '../decoder'

export const decodeInstruction = (instruction: string): string => {
  const parsedInstruction = parseInstruction(instruction)
  const opcode = extractOpcode(parsedInstruction)
  const decoder = getDecoder(opcode)
  return formatInstruction(decoder(parsedInstruction))
}

console.log(decodeInstruction('0x002081B3'))
