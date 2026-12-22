(function(root){
'use strict';
const DAY=86400000;
function validDate(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s||''))return false;const d=new Date(s+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===s;}
function formatDate(s){return validDate(s)?s.slice(8)+'.'+s.slice(5,7)+'.'+s.slice(0,4):'';}
function formatLocalTimestamp(s){
 if(!s)return '';
 const d=new Date(s),pad=n=>String(n).padStart(2,'0');
 if(!Number.isFinite(d.getTime()))return '';
 return `${pad(d.getDate())}.${pad(d.getMonth()+1)}.${String(d.getFullYear()).padStart(4,'0')} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function addDays(s,n){if(!validDate(s))throw new Error('Некорректная дата');return new Date(Date.parse(s+'T00:00:00Z')+n*DAY).toISOString().slice(0,10);}
function days(s,n){return Array.from({length:n},(_,i)=>addDays(s,i));}
const isBlank=r=>r.kind==='blank';
function validate(r){if(isBlank(r))return '';if(!r.name.trim())return 'Введите название препарата.';if(!validDate(r.start))return 'Выберите дату назначения.';if(r.end&&!validDate(r.end))return 'Проверьте дату отмены.';if(r.end&&r.end<=r.start)return 'Дата отмены должна быть позже даты назначения.';if(r.times.length!==Number(r.frequency)||r.times.some(t=>!/^([01]\d|2[0-3]):[0-5]\d$/.test(t)))return 'Укажите время каждого приёма.';if(new Set(r.times).size!==r.times.length)return 'Время приёмов не должно повторяться.';return '';}
function forDay(r,d){if(isBlank(r)||validate(r)||!validDate(d)||d<r.start||(r.end&&d>=r.end))return [];return [...r.times].sort();}
const api={validDate,formatDate,formatLocalTimestamp,addDays,days,isBlank,validate,forDay};root.Schedule=api;if(typeof module!=='undefined')module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
