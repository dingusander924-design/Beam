import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const html=await fs.readFile(new URL('../www/index.html',import.meta.url),'utf8');
const js=await fs.readFile(new URL('../src/main.js',import.meta.url),'utf8');
const config=JSON.parse(await fs.readFile(new URL('../capacitor.config.json',import.meta.url),'utf8'));
const pkg=JSON.parse(await fs.readFile(new URL('../package.json',import.meta.url),'utf8'));
assert.equal(config.appId,'com.custom.v16beam');assert.equal(config.webDir,'www');
assert.ok(pkg.dependencies['@capacitor/core']);assert.ok(pkg.dependencies['@capacitor/android']);assert.ok(pkg.dependencies.three);assert.ok(pkg.devDependencies.esbuild);
assert.match(html,/<canvas id="scene"/);assert.match(html,/ENGINE BUILDER/);assert.match(html,/DYNO LAB/);assert.doesNotMatch(html,/CAR BUILDER|carSection|SIM \/ MODS|vehicle dynamics|WORLD, SCENARIOS/);assert.match(html,/id="turboCount"/);assert.match(html,/id="scSize"/);assert.match(html,/id="cylinders"/);
for(const id of ['matBlock','matHead','matLiner','matPiston','matRod','matCrank','matIntake','matExhaust','matTurbo','matTurboComp','matSC'])assert.ok(html.includes('id="'+id+'"'),'Missing component material selector: '+id);
assert.ok(js.includes('const materialDefs='));assert.ok(js.includes('function getMaterial('));assert.ok(js.includes('materialPhysics'));assert.ok(js.includes('const materialDelta='));assert.ok(js.includes('geometricDisplacementM3'));assert.ok(js.includes('manifoldDensity'));assert.ok(js.includes('fuelCapacityRatio'));assert.ok(js.includes('bMEPPa'));assert.ok(js.includes('const wheel=new THREE.Group()'));
assert.match(js,/from 'three'/);assert.match(js,/OrbitControls/);assert.match(js,/function model\(/);assert.match(js,/function rebuildEngine\(/);assert.match(js,/function drawGraphs\(/);assert.match(js,/localStorage/);assert.match(js,/createOscillator/);
assert.match(html,/<script type=\"module\" src=\"\.\/app\.js\"><\/script>/,'The local bundled app entrypoint must be loaded.');
assert.doesNotMatch(html,/<script[^>]+src=\"https?:/i,'No remote scripts may be loaded.');
assert.doesNotMatch(html,/<link[^>]+href=\"https?:/i,'No remote stylesheets may be loaded.');
console.log('Beam validation passed: engine-only builder, engine tuner, physical calculation inputs, dyno telemetry and local saves.');
if(!html.includes('id="tunerSection"'))throw new Error('Engine tuner panel missing');
for(const id of ['camDuration','injectorFlow','oilPressureTarget','wastegate','boostControl','ambientPressure','bsfc','ve','mechEff','combEff','bmeRead','valveAreaRead'])if(!html.includes('id="'+id+'"'))throw new Error('Missing expansion control '+id);

