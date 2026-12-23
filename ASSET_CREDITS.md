# Third-party assets

Beam packages PBR material maps from ambientCG in the Android build. The selected assets are distributed under Creative Commons CC0 1.0, which permits redistribution and commercial use without attribution:

- Metal 050 A (aluminum): https://ambientcg.com/view?id=Metal050A
- Metal 009 (steel): https://ambientcg.com/view?id=Metal009
- Rubber 001 (rubber): https://ambientcg.com/view?id=Rubber001
- Paint 001 (painted surfaces): https://ambientcg.com/view?id=Paint001
- Metal 012 (metal finish): https://ambientcg.com/view?id=Metal012

The build downloads the 1K JPG PBR archives and packages their available color, normal, roughness, and metalness maps locally under `www/assets/pbr/`. The app does not fetch these textures at runtime and remains usable offline.

Source: https://ambientcg.com/ — CC0 license: https://docs.ambientcg.com/license/
