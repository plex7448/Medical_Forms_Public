(function(root){
'use strict';
const DAY=86400000;
function validDate(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s||''))return false;const d=new Date(s+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===s;}
function addDays(s,n){if(!validDate(s))throw new Error('Некорректная дата');return new Date(Date.parse(s+'T00:00:00Z')+n*DAY).toISOString().slice(0,10);}
function days(s,n){return Array.from({length:n},(_,i)=>addDays(s,i));}
function validate(r){if(!r.name.trim())return 'Введите название препарата.';if(!validDate(r.start))return 'Выберите дату назначения.';if(r.end&&!validDate(r.end))return 'Проверьте дату отмены.';if(r.end&&r.end<=r.start)return 'Дата отмены должна быть позже даты назначения.';if(r.times.length!==Number(r.frequency)||r.times.some(t=>!/^([01]\d|2[0-3]):[0-5]\d$/.test(t)))return 'Укажите время каждого приёма.';if(new Set(r.times).size!==r.times.length)return 'Время приёмов не должно повторяться.';return '';}
function forDay(r,d){if(validate(r)||!validDate(d)||d<r.start||(r.end&&d>=r.end))return [];return [...r.times].sort();}
const api={validDate,addDays,days,validate,forDay};root.Schedule=api;if(typeof module!=='undefined')module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
