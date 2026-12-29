import {describe,it,expect} from 'vitest'
import {blank,demo,migrate,metrics,parseLab,readiness,safeCell,validateRows} from '../../src/core/model'
describe('lab coding',()=>{
 it.each([['B13-S015','S','015'],['B2-P1001','P1','001'],['B2-P2009','P2','009'],['B2-1001','1','001']])('parses %s', (code,floor,number)=>expect(parseLab(code)).toEqual({building:code.split('-')[0],floor,number}))
 it('allows configured floors',()=>expect(parseLab('B1-MZ001',['MZ']).floor).toBe('MZ'))
 it.each(['B13-S15','B13-X001','B13-S0001','<script>',''])('rejects %s',s=>expect(()=>parseLab(s)).toThrow())
})
describe('readiness evidence',()=>{
 const r={...blank('devices'),code:'TEST',installed:'19.1126',network:'Pass',checked:'2026-12-29T00:00:00Z'}
 it('does not infer inspected from installation',()=>expect(readiness({...r,checked:''}).state).toBe('Not Checked'))
 it('requires known data',()=>expect(readiness({...r,network:'Unknown'}).state).toBe('Unknown'))
 it('matches evidence',()=>expect(readiness(r).state).toBe('Ready'))
 it('rejects version mismatch',()=>expect(readiness({...r,installed:'18'}).state).toBe('Needs Attention'))
 it('enforces optional DHCP',()=>expect(readiness({...r,dhcp:'Disabled'},true).state).toBe('Needs Attention'))
 it('preserves absent denominator',()=>expect(metrics([]).coverage).toBeNull())
 it('computes counts from data',()=>{const m=metrics(demo().rows);expect(m.total).toBe(72);expect(m.ready+m.attention+m.unknown+m.notChecked).toBe(m.total)})
})
describe('storage and import validation',()=>{
 it('valid demo restores',()=>expect(migrate(demo()).rows.length).toBeGreaterThan(72))
 it('rejects unsupported version',()=>expect(()=>migrate({...demo(),version:2})).toThrow())
 it('rejects duplicate IDs and codes',()=>{const d=demo();expect(()=>validateRows([...d.rows,d.rows[0]])).toThrow()})
 it('rejects orphan child',()=>expect(()=>validateRows([{...blank('devices'),code:'ORPHAN',parent:'missing'}])).toThrow())
 it('rejects over-completion',()=>expect(()=>validateRows([{...blank('operations'),code:'OP',expected:2,completed:3}])).toThrow())
 it.each(['=HYPERLINK("x")','+SUM(A1)','-1','@x','  =1'])('neutralizes CSV formula %s',v=>expect(safeCell(v)).toBe("'"+v))
 it('preserves regular codes',()=>expect(safeCell('B13-S015')).toBe('B13-S015'))
})
