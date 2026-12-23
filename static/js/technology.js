// Add color to CAD Designs
const viewers = document.querySelectorAll('.cad-model');

// Have a different color for each piece - matching with title
viewers.forEach((viewer) => {
    viewer.addEventListener('load', () => {
        const materials = viewer.model?.materials ?? [];
        for (const mat of materials) {
            mat.pbrMetallicRoughness.setBaseColorFactor([0.46, 0.48, 0.32, 1.0]);
            mat.pbrMetallicRoughness.setMetallicFactor(0.1);
            mat.pbrMetallicRoughness.setRoughnessFactor(0.65);
            mat.setEmissiveFactor([0.03, 0.035, 0.015]);
        }
    });
});