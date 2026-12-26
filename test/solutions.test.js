import test from 'node:test';
import assert from 'node:assert/strict';
import * as s from '../src/solutions.js';
const cases=[
['reverse Unicode',()=>s.reverseText('a😀b'),'b😀a'],
['normalized palindrome',()=>s.palindrome('Never odd or even'),true],
['frequency counts',()=>[...s.frequencies(['a','a','b'])],[['a',2],['b',1]]],
['first unique',()=>s.firstUnique('aabbc'),'c'],
['chunks',()=>s.chunk([1,2,3],2),[[1,2],[3]]],
['unique',()=>s.unique([1,1,2]),[1,2]],
['rotate left',()=>s.rotate([1,2,3],-1),[2,3,1]],
['rotate zero',()=>s.rotate([1,2,3],0),[1,2,3]],
['binary search',()=>s.binarySearch([1,3,5],5),2],
['two sum duplicate',()=>s.twoSum([3,3],6),[0,1]],
['merge sorted',()=>s.mergeSorted([1,4],[2,3]),[1,2,3,4]],
['brackets fail',()=>s.balancedBrackets('([)]'),false],
['factorial',()=>s.factorial(5),120n],
['fibonacci',()=>s.fibonacci(10),55n],
['negative subarray',()=>s.maxSubarray([-4,-2,-9]),-2],
['flatten',()=>s.flatten([1,[2,[3]]]),[1,2,3]],
['group',()=>[...s.groupBy(['aa','a','bb'],x=>x.length)],[[2,['aa','bb']],[1,['a']]]],
['intersection',()=>s.intersect([1,1,2],[2,1]),[1,2]],
['distinct substring',()=>s.longestDistinct('abba'),2],
['gcd',()=>s.gcd(-24,18),6],
['merge ranges',()=>s.mergeIntervals([[4,8],[1,5],[9,10]]),[[1,8],[9,10]]],
['bfs cycle',()=>s.bfs(new Map([['a',['b']],['b',['a']]]),'a'),['a','b']],
['topological sort',()=>s.topologicalSort(new Map([['a',['b']],['b',['c']]])),['a','b','c']]
];
for(const [name,run,expected] of cases)test(name,()=>assert.deepEqual(run(),expected));
test('reject invalid chunk sizes',()=>assert.throws(()=>s.chunk([],0),RangeError));
test('detect dependencies cycle',()=>assert.throws(()=>s.topologicalSort(new Map([['a',['a']]])),/cycle/));
test('LRU eviction',()=>{const cache=new s.LRU(2);cache.set('a',1);cache.set('b',2);cache.get('a');cache.set('c',3);assert.equal(cache.get('b'),undefined);assert.equal(cache.get('a'),1)});
test('concurrency cap and ordering',async()=>{let active=0,peak=0;const out=await s.mapLimit([1,2,3,4],2,async v=>{active++;peak=Math.max(peak,active);await new Promise(r=>setTimeout(r,5));active--;return v*2});assert.equal(peak,2);assert.deepEqual(out,[2,4,6,8])});
test('debounce latest',async()=>{const values=[];const f=s.debounce(v=>values.push(v),5);f(1);f(2);await new Promise(r=>setTimeout(r,25));assert.deepEqual(values,[2]);f(3);f.cancel()});
