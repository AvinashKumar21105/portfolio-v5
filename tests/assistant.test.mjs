import test from 'node:test';
import assert from 'node:assert/strict';
import {answerQuestion as ask} from '../src/assistant.js';
const examples=[
 ['Compare CNC and predictive maintenance',r=>r.sources.some(x=>x.project==='cnc')&&r.sources.some(x=>x.project==='maintenance')],
 ['What is his upcoming role?',r=>r.text.includes('Tata Technologies')&&r.text.includes('incoming')],
 ['IT resume',r=>r.sources[0].file==='resume-it.pdf'],
 ['Core resume',r=>r.sources[0].file==='resume-core.pdf'],
 ['What are his certifications?',r=>r.text.includes('CSWA')],
 ['What did he do at Heubach?',r=>r.text.includes('filter-press')],
 ['What is his CGPA?',r=>r.text.includes('8.86')],
 ['Explain his back movement project',r=>r.sources[0].project==='back'&&r.text.includes('ongoing')],
 ['Who is his favorite celebrity?',r=>r.text.includes('private')],
 ['Does he know Java?',r=>r.text.includes('Java')],
 ['List all projects',r=>r.sources.length===14],
 ['What are his education and experience?',r=>r.text.includes('VIT Chennai')&&r.text.includes('Heubach')],
 ['unknown zebramoon',r=>r.text.includes('couldn’t confidently')],
];
for(const [q,check] of examples)test(q,()=>assert.ok(check(ask(q))));
test('contextual follow-up',()=>{const r=ask('Explain CNC tool wear');assert.equal(r.context,'cnc');const follow=ask('What are the results?',r.context);assert.equal(follow.context,'cnc');assert.ok(follow.text.includes('Wear estimation'));});
