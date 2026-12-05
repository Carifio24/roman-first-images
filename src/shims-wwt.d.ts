/* eslint-disable @typescript-eslint/no-extraneous-class */
/* eslint-disable @typescript-eslint/naming-convention */

import "@wwtelescope/engine"; // we include top-level import so that it merges with existing engine declarations

/**
 * learn more about declaration files here
 * https://www.typescriptlang.org/docs/handbook/declaration-files/deep-dive.html#advanced-combinations
 *
 */

/**
 * The web-engine does not export everything that is actually available, so
 * we frequently need to extend some of the types. Whether you use an
 * interface, namespace, or class depends on what you want to extend.
 *
 * If the engine does not export it at all in it's .d.ts files, then
 * you can use a class declaration to add it to the module if it has been exported in the js side.
 *
 * For items exported from the engine, you can use
 *  - namespace - when you want to add static methods/properties (like Class.foo, Class.bar)
 *  - interface - when you want to add instance methods/properties (like obj.foot, obj.bar)
 */

declare module "@wwtelescope/engine" {
  // Typescript will merge this with the existing WWTControl interface
  // why not a namespace? Because we have an instance of WWTControl - specifically WWTControl.singleton)
  interface WWTControl {
    canvas: HTMLCanvasElement;
  }

  // Coordinates is exported, but without galactictoJ2000. Add it to the namespace.
  namespace Coordinates {
    /** galactictoJ2000(GalacticL2: degrees, GalacticB2: degrees): [ra: degrees, dec: degrees] */
    export function galactictoJ2000(GalacticL2: number, GalacticB2: number): [number, number];
    function parse(data: string): number;
    function parseRA(ra: string, degrees: boolean): number;
    function parseDec(dec: string): number;
    function raDecTo3dAu(ra: number, dec: number, au: number): Vector3d;
  }

  namespace Vector3d {
    function create(x: number, y: number, z: number): Vector3d;
  }

  interface Vector3d {
    subtract(v: Vector3d): void;
  }

  interface Matrix3d {
    _transformTo(input: Vector3d, output: Vector3d): void;
  }

  interface RenderContext {
    WVP: Matrix3d;
    makeFrustum(): void;
    set_projection(mat: Matrix3d): void;
    set_view(mat: Matrix3d): void;
    set_world(mat: Matrix3d): void;
    set_worldBase(mat: Matrix3d): void;
    get_projection(): Matrix3d;
    get_view(): Matrix3d;
    get_world(): Matrix3d;
    get_worldBase(): Matrix3d;
    executeWithTransforms(
      transforms: {
        world?: Matrix3d,
        view?: Matrix3d,
        projection?: Matrix3d,
      },
      callable: CallableFunction,
    );
  }

  class SimpleLineList {
    pure2D: boolean;
    viewTransform: Matrix3d;
    set_depthBuffered(buffered: boolean): void;
    addLine(pt1: Vector3d, pt2: Vector3d): void;
    drawLines(context: RenderContext, opacity: number, color: Color): void;
    clear(): void;
  }

  class Dates {
    constructor(start: number, end: number);
  }

  class TriangleList {
    pure2D: boolean | undefined;
    depthBuffered: boolean;
    addTriangle(v1: Vector3d, v2: Vector3d, v3: Vector3d, color: Color, date: Dates): void;
    addSubdividedTriangles(v1: Vector3d, v2: Vector3d, v3: Vector3d, color: Color, date: Dates, subdivisions: number): void;
    draw(renderContext: RenderContext, opacity: number, cull: boolean): void;
    clear(): void;
  }

  class Text3d {
    constructor(center: Vector3d, up: Vector3d, text: string, fontsize: number, scale: number);
  }

  class Text3dBatch {
    constructor(height: number);
    add(text: Text3d): void;
    draw(renderContext: RenderContext, opacity: number, color: Color): void;
    prepareBatch(): void;
  }

  class Texture {
    texture2d: unknown;
  }

  interface PositionColoredTextured {
    position: Vector3d;
    tu: number;
    tv: number;
    color: Color;
  }

  class Sprite2d {
    // Not sure if this is actualyl what it
    vertexBuffer: WebGLBuffer;

    create(points: WebGLBuffer);
    update(points: WebGLBuffer);
    draw(renderContext: RenderContext, points: PositionColoredTextured[], count: number, texture: Texture, triangleStrips: boolean, opacity: number): void;
  }

  class Planets {
    static _planetTextures: Texture[];
    static _planetScales: number[];
    static _planetPoints: PositionColoredTextured[];
    static _planetSprite: Sprite2d;
  }

  class Tile {
    static deepestLevel: number;

    level: number;
    dataset: Imageset;
    topLeft: Vector3d;
    _topLeftScreen: Vector3d;
    topRight: Vector3d;
    _topRightScreen: Vector3d;
    bottomLeft: Vector3d;
    _bottomLeftScreen: Vector3d;
    bottomRight: Vector3d;
    _bottomRightScreen: Vector3d;
  }

}
