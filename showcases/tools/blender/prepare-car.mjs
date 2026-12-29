// Prepares models/CarConcept.glb for the web: swaps every texture that carried third-party marks, drops variants, shrinks, compresses.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { dedup, prune, weld, simplifyPrimitive, reorder, quantize, textureCompress } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp'; import fs from 'node:fs';
const [,, src, tex, out] = process.argv;
await MeshoptDecoder.ready; await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(src); const root = doc.getRoot();
const mat = n => root.listMaterials().find(m => m.getName() === n);
const put = (t, f) => t.setImage(new Uint8Array(fs.readFileSync(`${tex}/${f}`))).setMimeType('image/png');
put(mat('License').getBaseColorTexture(), 'v_plate.png'); put(mat('Tireside').getBaseColorTexture(), 'v_tyre.png'); put(mat('Tireside').getNormalTexture(), 'v_tyre_n.png'); put(mat('Dashboard').getEmissiveTexture(), 'v_dash.png');
for (const e of root.listExtensionsUsed()) if (['KHR_materials_variants', 'KHR_materials_transmission', 'KHR_materials_iridescence', 'KHR_materials_clearcoat', 'KHR_materials_emissive_strength'].includes(e.extensionName)) e.dispose();
mat('Glass').setAlphaMode('BLEND').setBaseColorFactor([.05, .06, .07, .4]);
// parts with far more triangles than they need at this size
let before = 0, after = 0; await doc.transform(weld());
for (const n of root.listNodes()) { const m = n.getMesh(); if (!m) continue; for (const p of m.listPrimitives()) { const c = p.getIndices().getCount() / 3; before += c; const nm = n.getName(); const r = /Wipers$/.test(nm) ? .1 : /BrakePad/.test(nm) ? .35 : /SeatsFrame/.test(nm) ? .45 : /Rim$/.test(nm) && p.getMaterial().getName() === 'Rim1' ? .7 : 1; if (r < 1) simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio: r, error: .004 }); after += p.getIndices().getCount() / 3; } }
await doc.transform(dedup(), prune({ keepAttributes: false, keepLeaves: true }), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], quality: 82 }), reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }));
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
root.getAsset().copyright = '"Car Concept" (c) 2022, 2024 Darmstadt Graphics Group GmbH, CC BY 4.0, model and textures by Eric Chadwick. Modified for this demonstration: marks removed, textures replaced, materials and paint changed.';
await io.write(out, doc);
console.log('triangles', before, '->', after, 'bytes', fs.statSync(out).size, root.listTextures().map(t => `${t.getSize()} ${t.getImage().length}`).join(' | '));
const n0 = root.listScenes()[0].listChildren().map(n => [n.getName(), n.getTranslation(), n.getRotation(), n.getScale()]); console.log(JSON.stringify(n0));
