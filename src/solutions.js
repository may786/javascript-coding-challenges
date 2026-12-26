// Pure functions: inputs are not mutated.
export const reverseText = text => Array.from(text).reverse().join('');
export const palindrome = text => {const s=text.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');return s===reverseText(s)};
export const frequencies = values => {const counts=new Map();for(const value of values)counts.set(value,(counts.get(value)||0)+1);return counts};
export function firstUnique(text){const counts=frequencies(Array.from(text));return Array.from(text).find(c=>counts.get(c)===1)??null}
export function chunk(values,size){if(!Number.isSafeInteger(size)||size<1)throw new RangeError('size');return Array.from({length:Math.ceil(values.length/size)},(_,i)=>values.slice(i*size,(i+1)*size))}
export const unique = values => [...new Set(values)];
export function rotate(values,k){if(!Number.isSafeInteger(k))throw new RangeError('k');if(!values.length)return [];const n=((k%values.length)+values.length)%values.length;return [...values.slice(-n||values.length),...values.slice(0,values.length-n)]}
export function binarySearch(values,target){let l=0,r=values.length-1;while(l<=r){const m=l+Math.floor((r-l)/2);if(values[m]===target)return m;if(values[m]<target)l=m+1;else r=m-1}return -1}
export function twoSum(values,target){const seen=new Map();for(let i=0;i<values.length;i++){const need=target-values[i];if(seen.has(need))return [seen.get(need),i];seen.set(values[i],i)}return null}
export function mergeSorted(a,b){let i=0,j=0;const out=[];while(i<a.length&&j<b.length)out.push(a[i]<=b[j]?a[i++]:b[j++]);return out.concat(a.slice(i),b.slice(j))}
export function balancedBrackets(s){const pairs={')':'(',']':'[','}':'{'};const stack=[];for(const c of s){if('([{'.includes(c))stack.push(c);else if(Object.hasOwn(pairs,c)&&stack.pop()!==pairs[c])return false}return !stack.length}
export function factorial(n){if(!Number.isSafeInteger(n)||n<0||n>1000)throw new RangeError('n');let result=1n;for(let i=2n;i<=BigInt(n);i++)result*=i;return result}
export function fibonacci(n){if(!Number.isSafeInteger(n)||n<0||n>10000)throw new RangeError('n');let a=0n,b=1n;for(let i=0;i<n;i++)[a,b]=[b,a+b];return a}
export function maxSubarray(values){if(!values.length)return null;let best=values[0],run=best;for(const v of values.slice(1)){run=Math.max(v,run+v);best=Math.max(best,run)}return best}
export function flatten(values){const out=[];const stack=[...values].reverse();while(stack.length){const v=stack.pop();if(Array.isArray(v)){for(let i=v.length-1;i>=0;i--)stack.push(v[i])}else out.push(v)}return out}
export function groupBy(rows,key){const map=new Map();for(const row of rows){const k=key(row);if(!map.has(k))map.set(k,[]);map.get(k).push(row)}return map}
export function intersect(a,b){const set=new Set(b);return unique(a.filter(v=>set.has(v)))}
export function longestDistinct(s){const chars=Array.from(s),last=new Map();let start=0,best=0;for(let i=0;i<chars.length;i++){start=Math.max(start,(last.get(chars[i])??-1)+1);last.set(chars[i],i);best=Math.max(best,i-start+1)}return best}
export function gcd(a,b){if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b))throw new TypeError('integers');a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
export function mergeIntervals(intervals){const sorted=intervals.map(([a,b])=>{if(a>b)throw new RangeError('interval');return [a,b]}).sort((a,b)=>a[0]-b[0]);const out=[];for(const x of sorted){const last=out.at(-1);if(last&&x[0]<=last[1])last[1]=Math.max(last[1],x[1]);else out.push(x)}return out}
export function bfs(graph,start){const queue=[start],seen=new Set(queue);for(let i=0;i<queue.length;i++){for(const v of graph.get(queue[i])??[]){if(!seen.has(v)){seen.add(v);queue.push(v)}}}return queue}
export function topologicalSort(graph){const degrees=new Map();for(const [u,vs] of graph){if(!degrees.has(u))degrees.set(u,0);for(const v of vs)degrees.set(v,(degrees.get(v)??0)+1)}const q=[...degrees].filter(([,d])=>!d).map(([u])=>u);for(let i=0;i<q.length;i++){for(const v of graph.get(q[i])??[]){degrees.set(v,degrees.get(v)-1);if(!degrees.get(v))q.push(v)}}if(q.length!==degrees.size)throw new Error('cycle');return q}
export class LRU{constructor(capacity){if(!Number.isSafeInteger(capacity)||capacity<1)throw new RangeError('capacity');this.capacity=capacity;this.entries=new Map()}get(key){if(!this.entries.has(key))return undefined;const val=this.entries.get(key);this.set(key,val);return val}set(key,val){this.entries.delete(key);this.entries.set(key,val);if(this.entries.size>this.capacity)this.entries.delete(this.entries.keys().next().value)}}
export async function mapLimit(items,limit,fn){if(!Number.isSafeInteger(limit)||limit<1)throw new RangeError('limit');let next=0;const out=new Array(items.length);await Promise.all(Array.from({length:Math.min(limit,items.length)},async()=>{while(next<items.length){const i=next++;out[i]=await fn(items[i],i)}}));return out}
export function debounce(fn,delay){let timer;const wrapped=(...args)=>{clearTimeout(timer);timer=setTimeout(()=>fn(...args),delay)};wrapped.cancel=()=>clearTimeout(timer);return wrapped}
