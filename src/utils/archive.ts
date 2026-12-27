import {config} from '../data/config'
import {students as allStudents} from '../data/students'
import {memories as allMemories} from '../data/memories'
import {events as allEvents} from '../data/events'
import {letters as allLetters} from '../data/letters'
import {timeline as allTimeline} from '../data/timeline'
export {config,allStudents,allMemories,allEvents}
const visible=<T extends {demo:boolean}>(a:T[])=>a.filter(x=>config.demoMode||!x.demo)
export const students=visible(allStudents),memories=visible(allMemories),events=visible(allEvents),letters=visible(allLetters),timeline=visible(allTimeline)
export type Memory=typeof allMemories[number]
export type Student=typeof allStudents[number]
export const asset=(p:string)=>import.meta.env.BASE_URL+p.replace(/^\/+/,''), art=(n:number)=>asset('assets/placeholders/scene-'+((n%9+9)%9)+'.svg')
export const date=(d:string)=>new Date(d+'T12:00:00').toLocaleDateString('vi-VN'),days=()=>Math.max(0,Math.floor((Math.min(Date.now(),Date.parse(config.end))-Date.parse(config.start))/86400000)+1)
export const go=(p:string)=>{location.hash='/'+p}
export const pick=<T,>(a:T[])=>a[Math.floor(Math.random()*a.length)]
export const download=(name:string,blob:Blob)=>{const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
export const norm=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d')
export function read<T>(key:string,initial:T):T{try{return JSON.parse(localStorage.getItem('rewind.'+key)||'null')??initial}catch{return initial}}
export function save(key:string,value:unknown){try{localStorage.setItem('rewind.'+key,JSON.stringify(value))}catch{}}
export function full(el:HTMLElement|null){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else el?.requestFullscreen?.().catch(()=>{})}
