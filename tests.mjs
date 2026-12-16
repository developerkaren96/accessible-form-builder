import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from './.test-build/core.js';
test('validates required and email fields',()=>{const f=[{id:'e',label:'Email',type:'email',required:true}];assert.ok(core.validate(f,{e:''}).e);assert.ok(core.validate(f,{e:'invalid'}).e);assert.deepEqual(core.validate(f,{e:'a@example.com'}),{});});
test('creates independent field definitions',()=>assert.equal(core.createField(3,'text').id,'field-3'));
