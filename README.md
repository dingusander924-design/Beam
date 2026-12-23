# Beam — 3D Engine Lab

Beam is currently focused exclusively on engine building, component tuning and engine testing. The car builder, vehicle dynamics, open-world scenarios and vehicle add-on features have been removed from the active project scope.

## Engine builder

- Engine architectures: reciprocating piston, rotary, opposed-piston and radial; inline, V, flat/boxer, W, VR, radial and custom-bank layouts; 1–32 cylinders/rotors; bore, stroke, displacement, bank angle and cycle controls.
- Rotating assembly: compression ratio, redline, cam profile, valve springs, rotating mass, internal strength, forged components and dry-sump configuration.
- Forced induction: up to eight turbochargers with parallel/sequential/compound/staged arrangement controls, compressor flow rating, boost, turbine A/R and spool response.
- Superchargers: Roots, twin-screw, centrifugal, axial-flow, electric and custom positive-displacement options, with adjustable size, drive ratio, boost and efficiency.
- Component materials: independent PBR finishes for block, head, liners, pistons, rods, crank, intake, exhaust, turbine and compressor housing.

## Engine tuning and testing

- Part-by-part tuning: cam duration/lift/lobe separation, valve dimensions and spring rate, injector flow and pressure, pump capacity, ignition advance, rev limit, oil pump/pressure, radiator/fan, intercooler, exhaust diameter/restriction, wastegate and boost controller.
- Equation-based calculations: geometric displacement from bore/stroke/cylinder count; ideal-gas manifold density; air mass flow from displacement, RPM and volumetric efficiency; fuel demand from AFR; injector and pump capacity; fuel-energy and BSFC-based brake power; torque from power and angular speed; valve curtain flow capacity; exhaust pressure drop and pumping loss; supercharger parasitic power; compressor heating/intercooler outlet temperature; and BMEP.
- Dyno testing evaluates each RPM operating point with the engine model rather than applying an arbitrary sinusoidal torque curve. Telemetry includes RPM, boost, coolant, oil pressure, AFR, EGT, torque and power.
- Tuning saves locally and can be exported. Dyno runs can be exported as JSON.

## Calculation accuracy and limits

Geometry-derived displacement and unit conversions are direct calculations from the entered dimensions. Airflow, fuel delivery, power, torque, temperature and pressure results are calculated from explicit engineering equations and the entered inputs.

They are not guaranteed to equal a real engine's output without measured inputs and calibration. Volumetric efficiency, combustion efficiency, BSFC, injector rating, compressor flow, exhaust geometry, heat rejection and other operating parameters must come from measured component data or validated maps. Where data is not entered, Beam uses documented baseline assumptions. The resulting power/torque is therefore a physics-based model prediction, not a physical dyno measurement. Imported measured dyno data and calibration against actual engine test results are the next accuracy upgrades.

Material strength and failure-risk indicators remain comparative heuristics; they are not finite-element stress, fatigue-life or certified safety calculations. The 3D assembly is a visualization, not a full CFD/FEA model.

## Android build

GitHub Actions builds a debug APK on pushes to `main` and manual workflow dispatch. Three.js and PBR textures are bundled for offline use. The APK is uploaded as the `beam-engine-lab-debug-apk` workflow artifact.

```bash
npm install
npm run validate
npx cap add android
npm run android:sync
cd android && ./gradlew assembleDebug
```
