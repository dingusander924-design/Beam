# Beam — 3D Engine Lab

Beam is an offline-first Android engine-building and testing simulator. The main workshop is a procedural 3D engine assembly built with Three.js and bundled into the app; no remote assets or CDN are required at runtime.

## Current simulator systems

- Modular engine architecture controls: piston, rotary, opposed-piston and radial families; inline, V, flat/boxer, W, VR, radial and custom-bank layouts; 1–32 cylinders/rotors; displacement, bore, stroke, bank angle and cycle controls.
- Rotating assembly and valvetrain tuning: compression, redline, cam profile, valve springs, rotating mass, internal strength, forged components and dry-sump option.
- Forced induction: up to eight turbochargers, selectable parallel/sequential/compound/staged arrangement, compressor size, boost, turbine A/R and spool response.
- Custom supercharger system: Roots, twin-screw, centrifugal, axial-flow, electric and custom positive-displacement types, with adjustable size, drive ratio, boost and efficiency. Supercharger and turbo combinations are supported in the model.
- Fuel, ignition, air/fuel, exhaust and cooling controls.
- Dyno sweep, live RPM/boost/temperature/oil/AFR/EGT/torque/power telemetry, power and boost graphs, JSON run export, stress and failure warnings.
- Secondary car workshop with vehicle type, drivetrain, transmission, gearing, mass, chassis, suspension, tires and brakes.
- Local build persistence, synthesized engine audio and touch-friendly landscape UI.

## Material and manufacturing system

The 3D workshop offers independent PBR finish selection for major engine components, including billet/cast aluminum, titanium, forged/cast iron, stainless steel, fiber-weave, copper, nickel, ceramic, rubber and paint finishes. CC0 ambientCG color, normal, roughness and metalness maps are downloaded during CI and packaged into the offline APK. The material presets also feed approximate density-based engine mass and relative strength factors into build estimates. This is a simplified model, not validated metallurgy, fatigue or thermal analysis.

## Simulation scope and accuracy

This is an engineering-oriented game simulation, not a validated engine-design package. Power, torque, airflow, boost interaction, thermal load, reliability and failure indicators are estimates based on simplified models. They are not suitable for real-world engine design, safety decisions or component selection. The 3D assembly is procedural visualization with animated piston/rod motion; it is not a finite-element or full gas-dynamics simulation. The catalog is broad and modular, but does not claim to represent literally every physically possible engine.

## Build Android APK

GitHub Actions builds a debug APK on pushes to `main` and manual workflow dispatch. The build bundles Three.js locally, then packages `www/` with Capacitor. The APK is uploaded as the `beam-engine-lab-debug-apk` workflow artifact.

Local commands:

```bash
npm install
npm run validate
npx cap add android
npm run android:sync
cd android && ./gradlew assembleDebug
```