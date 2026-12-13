import { extractOpcode, parseInstruction } from './instruction'
import { formatInstruction } from '../formatter'
import { getDecoder } from '../decoder'
import { readInstructionFromFile, writeInstructionToFile } from '../file'

const formatOutput = (instruction: string, decodedInstruction: string) => {
  const formattedInstruction =
    `${instruction}\t` +
    '0x' +
    parseInt(instruction, 2).toString(16).padStart(8, '0') +
    `\t` +
    decodedInstruction
  console.log(formattedInstruction)
}

export const disassemble = async (filePath: string) => {
  let rPosition = 0
  let wPosition = 0
  while (true) {
    const instruction = await readInstructionFromFile(filePath, rPosition)
    if (!instruction || instruction.length < 32) break
    const parsedInstruction = parseInstruction(instruction.toString())
    const opcode = extractOpcode(parsedInstruction)
    const decoder = getDecoder(opcode)
    const decodedInstruction = formatInstruction(decoder(parsedInstruction)) + '\n'
    await writeInstructionToFile('out', decodedInstruction, wPosition)
    formatOutput(instruction.toString(), decodedInstruction)
    wPosition += decodedInstruction.length
    rPosition += 32
  }
}

console.log(disassemble('./bin/add.bin'))
