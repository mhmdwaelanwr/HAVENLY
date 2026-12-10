import test from 'node:test';
import assert from 'node:assert/strict';
import {createThemeStore} from '../src/hooks/themeStore.mjs';
test('all subscribers see the same toggled theme',()=>{const root={dataset:{theme:'light'}};const store=createThemeStore(root,()=>({setItem(){}}),()=>false);const seen=[];const off=store.subscribe(()=>seen.push(store.getSnapshot()));store.subscribe(()=>seen.push(store.getSnapshot()));store.toggle();assert.deepEqual(seen,['dark','dark']);assert.equal(root.dataset.theme,'dark');off();});
test('blocked storage does not prevent toggling',()=>{const root={dataset:{}};const store=createThemeStore(root,()=>{throw Error('blocked')},()=>true);assert.equal(store.getSnapshot(),'dark');store.toggle();assert.equal(root.dataset.theme,'light');});
