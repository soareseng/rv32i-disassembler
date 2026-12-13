import { describe, expect, it } from 'vitest'
import { decodeRInstruction } from '../../decoder/decode_r'
import { InstructionType } from '../../core/instruction'

describe('decodeRInstruction', () => {
  it.each([
    {
      instruction: 0x33,
      expected: {
        mnemonic: 'add',
        rd: 0,
        rs1: 0,
        rs2: 0,
        funct3: 0,
        funct7: 0,
      },
    },
    {
      instruction: 0x40000033,
      expected: {
        mnemonic: 'sub',
        rd: 0,
        rs1: 0,
        rs2: 0,
        funct3: 0,
        funct7: 0b0100000,
      },
    },
    {
      instruction: 0x1033,
      expected: {
        mnemonic: 'sll',
        rd: 0,
        rs1: 0,
        rs2: 0,
        funct3: 1,
        funct7: 0,
      },
    },
    {
      instruction: 0x2033,
      expected: {
        mnemonic: 'slt',
        rd: 0,
        rs1: 0,
        rs2: 0,
        funct3: 2,
        funct7: 0,
      },
    },
    {
      instruction: 0x3033,
      expected: {
        mnemonic: 'sltu',
        rd: 0,
        rs1: 0,
        rs2: 0,
        funct3: 3,
        funct7: 0,
      },
    },
    {
      instruction: 0x4033,
      expected: {
        mnemonic: 'xor',
        rd: 0,
        rs1: 0,
        rs2: 0,
        funct3: 4,
        funct7: 0,
      },
    },
    {
      instruction: 0x5033,
      expected: {
        mnemonic: 'srl',
        rd: 0,
        rs1: 0,
        rs2: 0,
        funct3: 5,
        funct7: 0,
      },
    },
    {
      instruction: 0x40005033,
      expected: {
        mnemonic: 'sra',
        rd: 0,
        rs1: 0,
        rs2: 0,
        funct3: 5,
        funct7: 0b0100000,
      },
    },
    {
      instruction: 0x6033,
      expected: { mnemonic: 'or', rd: 0, rs1: 0, rs2: 0, funct3: 6, funct7: 0 },
    },
    {
      instruction: 0x7033,
      expected: {
        mnemonic: 'and',
        rd: 0,
        rs1: 0,
        rs2: 0,
        funct3: 7,
        funct7: 0,
      },
    },
  ])('decodes R-type instruction', ({ instruction, expected }) => {
    expect(decodeRInstruction(instruction)).toEqual({
      R: expected,
      instructionType: InstructionType.R,
    })
  })
})
