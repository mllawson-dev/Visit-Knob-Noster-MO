import test from 'node:test';
import assert from 'node:assert/strict';
import { localDate, parseObservation, parseForecast, conditionKind } from '../src/data/weather.js';
const observation = { properties: { temperature: { value: 10, unitCode: 'wmoUnit:degC' }, timestamp: '2026-12-01T04:55:00Z', textDescription: 'Clear' } };
const period = (overrides = {}) => ({ startTime: '2026-12-01T18:00:00-06:00', endTime: '2026-12-02T06:00:00-06:00', isDaytime: false, temperature: 37, temperatureUnit: 'F', shortForecast: 'Clear', ...overrides });
const now = Date.parse('2026-12-02T01:00:00Z');

test('converts observed Celsius and rejects missing temperatures instead of showing zero', () => {
  assert.equal(parseObservation(observation).temperature, 50);
  assert.throws(() => parseObservation({properties: {...observation.properties, temperature: {value: null, unitCode: 'wmoUnit:degC'}}}));
  assert.throws(() => parseObservation({properties: {...observation.properties, timestamp: 'invalid'}}));
});
test('groups overnight forecasts by Missouri date, leaving unavailable highs empty', () => {
  assert.equal(localDate(now), '2026-12-01');
  const days = parseForecast({properties:{periods:[period(), period({startTime:'2026-12-02T06:00:00-06:00',endTime:'2026-12-02T18:00:00-06:00',isDaytime:true,temperature:60})]}},now);
  assert.deepEqual(days.map(d=>[d.date,d.high,d.low]),[['2026-12-01',null,37],['2026-12-02',60,null]]);
});
test('rejects malformed or expired forecasts', () => {
  for (const p of [period({temperature:null}),period({endTime:'invalid'}),period({temperatureUnit:'unknown'})]) assert.throws(()=>parseForecast({properties:{periods:[p]}},now));
  assert.throws(()=>parseForecast({properties:{periods:[period()]}},Date.parse('2026-12-03T12:00:00Z')));
});
test('maps hazardous conditions before generic cloud descriptions', () => {
  assert.equal(conditionKind('Cloudy with thunderstorms'), 'storm');
  assert.equal(conditionKind('Freezing rain'), 'snow');
  assert.equal(conditionKind('Unknown'), 'cloud');
});
test('shares pending requests and caches successful responses', async (t) => {
  const service = await import('../src/data/weather.js?cache-test');
  const calls=[];
  t.mock.method(globalThis,'fetch',async url=>{
    calls.push(String(url));
    const json=String(url).includes('/points/')?{properties:{forecast:'https://api.weather.gov/gridpoints/EAX/78,35/forecast'}}:String(url).includes('/observations/')?observation:{properties:{periods:[period({startTime:new Date(Date.now()+3600000).toISOString(),endTime:new Date(Date.now()+7200000).toISOString()})]}};
    return {ok:true,json:async()=>json};
  });
  const [a,b]=await Promise.all([service.loadWeather(),service.loadWeather()]);
  assert.equal(a,b); assert.equal(calls.length,3);
  assert.equal(await service.loadWeather(),a); assert.equal(calls.length,3);
});
test('keeps observed temperature when forecast fails, rejecting unexpected origins before fetch', async(t)=>{
  const service=await import('../src/data/weather.js?partial-test');
  const calls=[];
  t.mock.method(globalThis,'fetch',async url=>{
    calls.push(String(url));
    return {ok:true,json:async()=>String(url).includes('/points/')?{properties:{forecast:'https://example.com/forecast'}}:observation};
  });
  const result=await service.loadWeather();
  assert.equal(result.current.temperature,50);assert.deepEqual(result.days,[]);
  assert.equal(calls.length,2);
});
test('rejects total outages so the widget can offer retry', async(t)=>{
  const service=await import('../src/data/weather.js?outage-test');
  t.mock.method(globalThis,'fetch',async()=>{throw new Error('Network down');});
  await assert.rejects(service.loadWeather(),/Weather unavailable/);
});
